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

## 3. GitHub Pages 호스팅 (완료 ✅)
- 사이트 주소: **https://chris2262.github.io/family-dashboard/**
- 저장소: https://github.com/chris2262/family-dashboard (공개)
- Pages 설정: **Source = `gh-pages` 브랜치 / (root)**, Build and deployment = Deploy from a branch (legacy), HTTPS 적용됨

> ⚠️ 사이트는 `gh-pages` 브랜치에서 배포됩니다. `main`만 고치면 사이트에는 반영되지 않으니,
> 파일을 수정한 뒤에는 `main`과 `gh-pages` 두 브랜치에 모두 올려 주세요. (아래 명령)
>
> ```
> git add . && git commit -m "내용 수정" && git push origin main
> git push origin main:gh-pages
> ```
>
> 또는 저장소 **Settings → Pages**에서 Source를 `main` /(root)으로 바꾸면 `main`만 올려도 됩니다.

## 4. 아이들 기기에 추가하기
- 아이들 폰·태블릿 브라우저에서 위 주소를 연 뒤 **홈 화면에 추가**하면 앱처럼 쓸 수 있어요.
