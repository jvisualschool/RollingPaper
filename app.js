document.addEventListener('DOMContentLoaded', () => {
    const paperGrid = document.getElementById('paperGrid');
    const colorPicker = document.getElementById('colorPicker');
    const emojiPicker = document.getElementById('emojiPicker');
    const submitBtn = document.getElementById('submitBtn');

    // Modal Elements
    const modalRoot = document.getElementById('modalRoot');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');
    const modalEmoji = document.getElementById('modalEmoji');
    const modalBody = document.getElementById('modalBody');
    const modalAuthor = document.getElementById('modalAuthor');
    const modalClose = document.getElementById('modalClose');

    // Config
    const colors = [
        '#ffffff', '#fee2e2', '#e0f2fe', '#dcfce7', '#fef9c3', '#f3e8ff', '#ffedd5'
    ];
    let selectedColor = colors[0];

    const emojis = ['💌', '✨', '🌸', '🌈', '🎉', '🍀', '💡', '🧸', '🍯', '🌙'];
    let selectedEmoji = emojis[0];

    // Initialize Emoji Picker
    emojis.forEach((emoji, index) => {
        const div = document.createElement('div');
        div.className = `emoji-option ${index === 0 ? 'active' : ''}`;
        div.innerText = emoji;
        div.onclick = () => {
            document.querySelectorAll('.emoji-option').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            selectedEmoji = emoji;
        };
        emojiPicker.appendChild(div);
    });

    // Initialize Color Picker
    colors.forEach((color, index) => {
        const div = document.createElement('div');
        div.className = `color-option ${index === 0 ? 'active' : ''}`;
        div.style.backgroundColor = color;
        div.onclick = () => {
            document.querySelectorAll('.color-option').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            selectedColor = color;
        };
        colorPicker.appendChild(div);
    });

    // Load Messages
    let allMessages = []; // Track loaded messages for fast re-rendering
    async function loadMessages() {
        try {
            const response = await fetch('api.php');
            allMessages = await response.json();
            renderGrid();
        } catch (error) {
            console.error('Failed to load messages:', error);
        }
    }

    function renderGrid() {
        paperGrid.innerHTML = '';
        allMessages.forEach(msg => {
            const card = createCard(msg);
            paperGrid.appendChild(card);
        });
    }

    function createCard(msg) {
        const card = document.createElement('div');
        card.className = 'paper-card';
        card.style.backgroundColor = msg.color;

        const currentMode = localStorage.getItem('rp-view-mode') || 'compact';
        let displayContent = msg.content;

        if (currentMode === 'compact') {
            const maxLength = 20;
            const firstLine = msg.content.split('\n')[0];
            if (firstLine.length > maxLength) {
                displayContent = firstLine.substring(0, maxLength) + '...';
            } else if (msg.content.length > firstLine.length || msg.content.includes('\n')) {
                displayContent = firstLine + '...';
            } else {
                displayContent = firstLine;
            }
        }

        card.innerHTML = `
            <div class="card-emoji">${msg.emoji || '💌'}</div>
            <div class="content-preview">${displayContent}</div>
            <div class="author">${msg.nickname}</div>
        `;

        card.onclick = () => {
            if (document.body.classList.contains('view-mode-compact')) {
                openModal(msg);
            }
        };

        return card;
    }

    function openModal(msg) {
        modalEmoji.innerText = msg.emoji || '💌';
        modalBody.innerText = msg.content;
        modalAuthor.innerText = msg.nickname;
        modalContent.style.backgroundColor = msg.color;

        modalRoot.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scroll
    }

    function closeModal() {
        modalRoot.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    modalClose.onclick = closeModal;
    modalOverlay.onclick = closeModal;

    // Splash Modal Logic
    const splashRoot = document.getElementById('splashRoot');
    const splashOpen = document.getElementById('splashOpen');
    const splashClose = document.getElementById('splashClose');

    if (splashOpen) {
        splashOpen.onclick = () => {
            splashRoot.classList.remove('fade-out');
            splashRoot.classList.add('active');
        };
    }

    if (splashClose) {
        splashClose.onclick = () => {
            splashRoot.classList.add('fade-out');
            setTimeout(() => {
                splashRoot.classList.remove('active');
            }, 500);
        };
    }

    // Submit Action
    submitBtn.onclick = async () => {
        const nickname = document.getElementById('nickname').value;
        const content = document.getElementById('content').value;

        if (!nickname || !content) {
            alert('닉네임과 내용을 모두 입력해주세요!');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.innerText = '보내는 중...';

        try {
            const response = await fetch('api.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nickname, content, emoji: selectedEmoji, color: selectedColor })
            });

            if (response.ok) {
                document.getElementById('nickname').value = '';
                document.getElementById('content').value = '';
                await loadMessages();
                window.scrollTo({ top: document.querySelector('.paper-grid').offsetTop - 100, behavior: 'smooth' });
            }
        } catch (error) {
            alert('메시지 전송에 실패했습니다.');
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerText = '메시지 남기기';
        }
    };

    loadMessages();

    // Theme Logic
    window.setTheme = (theme) => {
        document.body.classList.remove('theme-ocean', 'theme-city');
        if (theme !== 'default') {
            document.body.classList.add(`theme-${theme}`);
        }

        // Update buttons
        document.querySelectorAll('.theme-selector button').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`btn-${theme}`).classList.add('active');

        localStorage.setItem('rp-theme', theme);
    };

    // Apply saved theme
    const savedTheme = localStorage.getItem('rp-theme') || 'default';
    setTheme(savedTheme);

    // View Mode Logic
    window.setViewMode = (mode) => {
        document.body.classList.remove('view-mode-compact', 'view-mode-full');
        document.body.classList.add(`view-mode-${mode}`);

        // Update buttons
        document.querySelectorAll('.view-toggle button').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`btn-${mode}`).classList.add('active');

        localStorage.setItem('rp-view-mode', mode);

        // Re-render grid to apply actual text truncation
        renderGrid();
    };

    // Apply saved view mode
    const savedViewMode = localStorage.getItem('rp-view-mode') || 'compact';
    setViewMode(savedViewMode);

    // Modified click handler logic in createCard (internal function update needed)
    window.handleCardClick = (msg) => {
        const currentMode = localStorage.getItem('rp-view-mode') || 'compact';
        if (currentMode === 'compact') {
            openModal(msg);
        }
    };
});
