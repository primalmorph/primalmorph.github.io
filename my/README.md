# /my/ — 프라이멀모프 내 개체함

- 라이브: <https://primalmorph.github.io/my/>
- 소스: `my/src/app.js` → `my/dist/app.min.js` (`python3 my/build.py` 로 빌드)
- 서버: 프라이멀모프 Apps Script 웹앱(`conellion@gmail.com` 소유)의 `My.gs`
- 설정: `my/config.js` 의 `API`(웹앱 /exec) · `GOOGLE_CLIENT_ID`(OAuth 웹 클라이언트)
- 승인제: `My.gs` 의 `MY.ADMIN_EMAILS` 에 있는 계정만 최초 로그인 시 자동 승인. 나머지는 `pending` → 크루 포털에서 승인.
- 데이터: `프라이멀모프 내 개체함 (/my/)` 스프레드시트(첫 호출 시 자동 생성, `MY_SPREADSHEET_ID` 속성에 기록)
