# 💌 ROLLING PAPER 2026

방문자들이 자유롭게 메시지를 남길 수 있는 **프리미엄 롤링페이퍼 웹 애플리케이션**입니다.  
글래스모피즘(Glassmorphism)과 3D 복셀 아트를 활용하여 현대적이고 따뜻한 사용자 경험을 제공합니다.

![Rolling Paper Screenshot](splash.png)

## 🚀 주요 기능

### 1. 다채로운 메시징 시스템
- **이모지 선택**: 10가지의 귀여운 이모지 중 하나를 골라 메시지에 생동감을 더할 수 있습니다.
- **컬러 피커**: 파스텔 톤의 다양한 카드 색상을 선택하여 개성 있는 롤링페이퍼를 작성합니다.

### 2. 스마트 뷰 모드 (View Mode)
- **모아보기 (Compact View)**: 카드를 작게 배치하여 많은 메시지를 한눈에 확인합니다. 텍스트는 자동으로 첫 줄(최대 20자)만 추출하여 보여주며, 클릭 시 상세 모달이 뜹니다.
- **펼쳐보기 (Full View)**: 카드 폭을 넓히고 폰트를 키워 모든 메시지를 시원하게 바로 읽을 수 있는 모드입니다.

### 3. 커스텀 UI 테마
- 사용자의 취향에 따라 **기본(Purple/Dark), 바다(Blue), 도시(Slate)** 테마로 실시간 전환이 가능하며, 설정은 브라우저에 자동 저장됩니다.

### 4. 스플래시 모달 (Splash Modal)
- 상단의 📝 아이콘을 클릭하면 개발자 정보, 기술 스택, 그리고 Blender3D로 제작된 귀여운 스플래시 이미지를 확인할 수 있습니다.

---

## 🛠 기술 스택 (Tech Stack)

### Frontend
- **Language**: Vanilla JavaScript (ES6+)
- **Styling**: Vanilla CSS (Custom Properties, Flex/Grid, Glassmorphism)
- **Design Concepts**: Isometric 3D Voxel Art, Smooth Transitions, Dynamic Text Truncation

### Backend
- **Language**: PHP (PDO prepared statements for SQL security)
- **Database**: MySQL (MariaDB)
- **Architecture**: RESTful API (JSON based communication)

### Deployment
- **Environment**: AWS (LAMP Stack)
- **Deployment Strategy**: SSH/SCP for direct server management

---

## 📂 프로젝트 구조

```text
/RPAPER
├── index.php     # 메인 HTML 구조 및 모달 컨테이너
├── style.css     # 테마 시스템, 애니메이션, 글래스모피즘 스타일
├── app.js        # 프론트엔드 비즈니스 로직, API 통신, DOM 제어
├── api.php       # 메시지 CRUD를 담당하는 Backend API
├── db.php        # MySQL DB 연결 설정 (PDO)
├── schema.sql    # 데이터베이스 테이블 스키마
├── splash.png    # 스플래시용 3D 복셀 이미지
└── README.md     # 프로젝트 문서
```

---

## 👨‍💻 Developer
- **JINHO JUNG**
- **Version**: 1.0 (2026-02-11)
- **Release Note**: 첫 번째 안정화 버전 배포 및 스플래시 모달 추가 완료
