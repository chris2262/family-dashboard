# 가족 대시보드 배포 & Firebase 연결 가이드

## 1. Firebase 무료 실시간 DB 만들기 (약 3분)
1. [Firebase 콘솔](https://console.firebase.google.com/)에 구글 계정으로 로그인하고 **프로젝트 추가** 클릭
2. 왼쪽 메뉴 **빌드 → Realtime Database → 데이터베이스 만들기** (위치는 싱가포르 또는 미국, 시작 모드는 일단 테스트 모드 → 이후 규칙 설정 권장)
3. 왼쪽 상단 **프로젝트 개요 옆 톱니바퀴 → 프로젝트 설정 → 내 앱 → 웹(`</>`) 아이콘** 클릭해 앱 등록
4. 화면에 나오는 `firebaseConfig` 객체 값을 `family-dashboard/config.js`의 `firebaseConfig`에 그대로 복사해 넣기

> 보안 팁: Realtime Database **규칙(Rules)** 탭에서 `familyDashboard` 경로만 읽고 쓸 수 있게 제한할 수 있어요.

## 2. 학교 급식 코드 고정 (선택)
- `config.js`에 학교 코드를 넣지 않아도 대시보드 화면에서 학교명을 검색해 선택할 수 있어요.
- 아이들 학교명을 피콜로에게 알려 주시면 제가 `config.js`에 미리 박아 드릴게요.

## 3. GitHub Pages로 무료 호스팅하기
1. GitHub에 새 저장소(예: `family-dashboard`)를 만들고 `family-dashboard/` 안의 파일(`index.html`, `config.js`)을 업로드
   - 피클 앱에서 GitHub를 연결해 주시면 제가 바로 저장소에 올려 드릴 수 있어요.
2. 저장소 **Settings → Pages → Build and deployment**에서 `main` 브랜치(`/root`) 선택 후 저장
3. 몇 분 뒤 나오는 `https://<아이디>.github.io/family-dashboard/` 주소를 아이들 폰/태블릿 홈 화면에 추가하면 끝!
