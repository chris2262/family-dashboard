// 가족 대시보드 설정 파일
// 1. 학교 정보: 아이들 학교명을 알려주시면 제가 정확한 교육청/학교 코드를 채워 드릴게요.
//    (비워두면 화면에서 서울 지역 학교를 검색해 바로 고를 수도 있어요)
window.FAMILY_CONFIG = {
  familyTitle: "태형님네 가족 대시보드",
  children: [
    { id: "yeonsu", name: "연수", emoji: "🐣" },
    { id: "sijin", name: "시진", emoji: "🐥" }
  ],
  school: {
    // 예: 서울특별시교육청 "B10", 학교코드는 학교 확정 후 입력
    officeCode: "B10",
    schoolCode: "",
    schoolName: "",
    neisApiKey: "" // 없어도 소량 조회 가능, 무료 키 발급 시 일일 한도 증가
  },
  // 2. Firebase 설정: Firebase 콘솔 > 프로젝트 설정 > 웹 앱 추가에서 복사해 붙여넣으세요.
  //    비워두면 이 기기(브라우저)에만 임시 저장되는 연습 모드로 동작합니다.
  firebaseConfig: {
    apiKey: "",
    authDomain: "",
    databaseURL: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  }
};
