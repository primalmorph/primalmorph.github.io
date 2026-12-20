/* ==========================================================================
   /my/ 설정 — 여기 한 곳만 고치면 됩니다.
   --------------------------------------------------------------------------
   1) GOOGLE_CLIENT_ID : Google Cloud Console > API 및 서비스 > 사용자 인증 정보
      > OAuth 클라이언트 ID(웹 애플리케이션) 발급 후 아래에 붙여넣기.
      승인된 JavaScript 출처: https://primalmorph.github.io
      (로컬 테스트용 http://localhost:8000 를 함께 넣어도 됩니다.)
   2) API : 프라이멀모프 Apps Script 웹앱 /exec 주소 (기존 크루 포털과 같은 주소)
   ========================================================================== */
window.GD_MY_CONFIG = {
  API: 'https://script.google.com/macros/s/AKfycbzTIwCxRQpxZORcSBhrNkrQX_8u4W_xTGBNr_7hJsM_XD8M_klWfAvabLShRJh8XXdo/exec',
  GOOGLE_CLIENT_ID: '175226560731-7spv21e5kr8nnbals2k4c67haip9vfak.apps.googleusercontent.com',
  SITE: 'https://primalmorph.github.io'
};
