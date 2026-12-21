/* ==========================================================================
   PRIMAL MORPH · THE SEMINARIUM — KO / EN language switch
   --------------------------------------------------------------------------
   · Every page loads this file at the top of <body>.
   · Text nodes, form placeholders, titles and aria labels are translated in
     place from the dictionaries below; the original text is remembered per
     node so switching back and forth never loses the source.
   · Dynamic content (JS-rendered cards, toasts, modals) is picked up by a
     MutationObserver, so the chosen language applies everywhere.
   · Choice persists in localStorage (pm_lang) and can be forced with
     ?lang=ko / ?lang=en. First visit follows the browser language.
   · The KO / EN pill is injected into each page header (or fixed top-right).
   ========================================================================== */
(function () {
  'use strict';

  var D = {"ko": {"Valid-color retention": "유효 발색 유지율", "Estimated from a photo without a scale, converted using the average SVL for its size class. Scores are out of 20 (1 decimal). Valid-color retention = (deep ink + chili) / (deep ink + chili + oil·fade). Three spot classes: deep ink (black) = dark and even inside / chili (red·red-brown ink) = counted separately with high weight / oil·fade = grey, olive or softly spread (no score weight).": "기준자 없는 사진을 체급 평균 SVL로 환산한 추정치입니다. 평점은 20점 만점(소수점 1자리) · 유효 발색 유지율 = (딥잉크+칠리스팟)/(딥잉크+칠리스팟+오일·흐림). 3종 스팟 구분: 딥잉크(블랙) = 내부가 짙고 균일 / 칠리스팟(레드·적갈색 잉크) = 별도로 구분해 집계 / 오일·흐림 = 회색·올리브·연하게 번짐(가점 없음).", "Spot analysis & breeder note": "스팟 정밀 분석 & 브리더 노트", "pt": "점", "Breeder note": "브리더 노트", "Current": "커런트", "Potential": "포텐셜", "Ink retention": "잉크 유지율", "Body coverage": "체표 피복률", "Total spots": "총 스팟", "3mm+ total": "3mm↑ 합계", "Ink": "잉크", "Oil·fade": "오일·흐림", "Distribution": "분포", "Paleline": "페일라인", "BREEDER'S NOTE": "브리더 노트", "Estimated from a photo without a scale, converted using the average SVL for its size class. Deep ink = dark and even inside / oil·fade = grey, olive, brown or softly spread, or red spots.": "기준자 없는 사진을 체급 평균 SVL로 환산한 추정치입니다. 진한 잉크 = 내부가 짙고 균일 / 오일·흐림 = 회색·올리브·갈색·연하게 번짐 또는 레드스팟.", "Photo right after hatching — reference only; spot identification is limited.": "해칭 직후 사진으로 식별이 제한된 참고용 수치입니다.", "Available": "분양가능", "Reserved": "예약진행", "Sold": "분양완료", "Archived": "운영종료", "NFS": "비분양", "Hold": "보류", "TBD": "미정", "Unset": "미설정", "AVAILABLE": "분양", "PENDING": "예약", "SOLD": "완료", "HEAVEN": "종료", "HOLD": "보류", "♂ Male": "♂ 수컷", "♀ Female": "♀ 암컷", "Male ♂": "수컷 ♂", "Female ♀": "암컷 ♀", "male": "수컷", "female": "암컷", "Unchecked": "미확인", "Good": "상", "Mid": "중", "Low": "하", "Lead": "대표", "crew": "크루", "Superfood": "슈퍼푸드", "Cricket": "귀뚜라미", "Mealworm": "밀웜", "Dubia": "듀비아", "Other": "기타", "Fair": "보통", "Refused": "거식", "Complete": "완전", "Partial": "부분", "Incomplete": "부전", "In progress": "진행 중", "Full body": "전신", "Natural": "자연", "Assisted": "인공", "Fertile": "정상", "Slug": "중지란", "Mold": "곰팡이", "Yes": "했음", "No": "안 함", "Feeding": "급여", "Weight": "체중", "Shed": "탈피", "Mating": "메이팅", "Laying": "산란", "Hatching": "해칭", "Note": "메모", "Boarding": "위탁", "Vivarium class": "비바리움 클래스", "Academy": "아카데미", "Care": "케어", "Adoption": "입양", "Health": "건강", "Consult": "상담", "Waiting": "대기", "Done": "완료", "Husbandry": "허스번드리", "Settings": "설정", "Timeline": "타임라인", "Calendar": "번식 캘린더", "Care record": "사육 기록", "Account": "계정", "Profile": "프로필", "Preview": "미리보기", "Generate": "생성", "Change": "변화", "Links": "링크", "Private": "비공개", "Linked": "연결됨", "Shared": "공유 중", "Share": "공유", "Specimens": "개체", "Records": "기록", "Breeding": "브리딩", "Memo": "메모", "Setting": "설정", "Hatch due": "해칭 예정", "Hatch overdue": "해칭 지연", "Laying window": "산란 예정창", "Laying window passed": "산란 예정창 지남", "Awaiting laying": "산란 대기", "Open records": "기록 열기", "Archive": "아카이브", "Collection": "내 개체함", "Crew": "크루", "Home": "홈", "Crew Portal": "크루 포털", "My Collection": "내 개체함", "Specimen Archive": "개체 아카이브", "Husbandry log": "사육 기록", "Record · lineage": "기록 · 혈통", "Approved crew": "승인된 크루", "Index": "목차", "Open": "열기", "Privacy": "개인정보처리방침", "Call": "전화", "Specimen": "개체", "Specimen QR": "개체 QR", "Call 010-8103-6240": "010-8103-6240 전화", "Feedle Store": "피들 스토어", "Feedle": "피들", "Instagram": "인스타그램", "The seminarium": "세미나리움", "PRIMALMORPH SEMINARIUM": "PRIMALMORPH SEMINARIUM", "PRIMALMORPH SEMINARIUM ·": "PRIMALMORPH SEMINARIUM ·", "Primalmorph · Seminarium": "Primalmorph · 세미나리움", "Primal Morph · The seminarium": "Primal Morph · 세미나리움", "Primalmorph Seminarium · Primalmorph breeding": "프라이멀모프 세미나리움 · 프라이멀모프 브리딩", "Primalmorph home": "프라이멀모프 홈", "Primalmorph official": "프라이멀모프 공식", "All app links": "전체 앱 링크", "Install guide →": "설치 안내 →", "Link copied": "링크 복사됨", "Copied": "복사됨", "Copy": "복사", "Copy link": "링크 복사", "Copied!": "복사됨", "Loading…": "불러오는 중…", "Save": "저장", "Close": "닫기", "Cancel": "취소", "Search": "검색", "Refresh": "새로고침", "More": "더 보기", "All": "전체", "Optional": "선택", "Required": "필수 항목", "* Required": "* 필수 항목", "Name": "이름", "Phone": "연락처", "Email": "이메일", "Date": "날짜", "Time": "시간", "Message": "문의 내용", "Response": "반응", "Type": "유형", "Status": "상태", "Size": "크기", "Sex": "성별", "Morph": "모프", "Color": "컬러", "Sire": "부개체", "Dam": "모개체", "Hatched": "해칭일", "Save record": "기록 저장", "Save PNG": "PNG 저장", "🖨️ Print": "🖨️ 인쇄", "QR Label": "QR 라벨", "Weight (g)": "체중 (g)", "W (mm)": "가로 (mm)", "H (mm)": "세로 (mm)", "Nemonic 203dpi": "네모닉 감열 203dpi", "Adult": "성체", "Sub-adult": "아성체", "Sub-adult · Baby": "아성체 · 베이비", "Juvenile": "유체", "Hatchling": "해칭 아성체", "Baby": "베이비", "Female": "암컷", "Male": "수컷", "Unsexed": "미구분", "Any": "무관", "Super Dalmatian": "슈퍼달마시안", "Axanthic · Lilly White": "아잔틱 · 릴리화이트", "Tricolor · Other": "트라이 · 기타", "Lineage": "혈통", "Photo": "사진", "Record": "기록", "Care Log": "사육 수첩", "Specimen profile": "개체 프로필", "Specimen not found": "개체를 찾을 수 없습니다", "Register specimen": "개체 등록", "Register": "등록", "Register another": "다른 개체 등록", "Guardian": "보호자", "In this browser": "이 브라우저에 보관됨", "Resized automatically.": "자동으로 크기를 조정합니다.", "Choose a photo": "사진 선택", "Saved to the Primalmorph customer sheet and remembered in this browser. The QR opens on any device.": "프라이멀모프 고객 시트에 저장되고 이 브라우저에 기억됩니다. QR은 어떤 기기에서도 열립니다.", "Specimen ID for the care log and label": "사육 수첩과 라벨에 쓰는 개체 ID", "Open Care Log →": "사육 수첩 열기 →", "Print QR Label →": "QR 라벨 인쇄 →", "Register & create QR →": "등록하고 QR 만들기 →", "Any specimen, any origin.": "어떤 개체든, 어디에서 왔든.", "A care log and QR label, ready at once.": "사육 수첩과 QR 라벨이 바로 준비됩니다.", "VESTIGE · My Collection": "VESTIGE · 내 개체함", "VESTIGE · Care Log": "VESTIGE · 사육 수첩", "Primalmorph · Individual Profile": "Primalmorph · 개체 프로필", "Nemonic · Label": "네모닉 · 라벨", "Print or save as PNG.": "인쇄하거나 PNG로 저장하세요.", "Saves to the sheet": "시트에 바로 저장됩니다", "Recent": "최근 기록", "Today": "오늘", "TREND": "추이", "LOG": "기록", "NEW": "신규", "SIZE": "규격", "PICK": "선택", "PREVIEW": "미리보기", "MY": "MY", "food · amount · response": "먹이 · 양 · 반응", "state": "상태", "Sire · Dam": "부개체 · 모개체", "Value (₩)": "판매가치 (₩)", "Note (internal)": "메모 (내부 전용)", "Primalmorph crew": "프라이멀모프 크루", "🔒 Crew sign in": "🔒 크루 로그인", "Crew portal →": "크루 포털 →", "🦎 My Collection": "🦎 내 개체함", "+ Add specimen": "+ 개체 추가", "Manage in My Collection": "내 개체함에서 관리하기", "Care log · mating · clutch · labels · crew share": "사육 기록 · 메이팅 · 산란 · 라벨 · 크루 공유", "Feeding, weight, shed, mating, clutch, and hatch D-day": "급여·체중·탈피부터 메이팅·산란·해칭 D-day까지", "Health · boarding →": "건강 상담 · 호텔링 →", "Open →": "열기 →", "Check the code on the label. If the label is old, contact the Seminarium for the current code.": "라벨의 개체 코드를 확인해 주세요. 라벨이 오래되었다면 세미나리움으로 문의해 주시면 최신 코드를 안내해 드립니다.", "Sign in": "로그인", "PIN": "PIN", "4 digits": "숫자 4자리", "PRIMAL MORPH · THE SEMINARIUM": "PRIMAL MORPH · THE SEMINARIUM", "Forthcoming | PRIMALMORPH": "준비 중 | PRIMALMORPH", "Consult | PRIMAL MORPH · THE SEMINARIUM": "상담 | PRIMAL MORPH · THE SEMINARIUM", "Crew | PRIMALMORPH SEMINARIUM": "크루 | PRIMALMORPH SEMINARIUM", "Clients | PRIMALMORPH Crew": "고객 | PRIMALMORPH Crew", "Install Crew | PRIMALMORPH": "크루 설치 | PRIMALMORPH", "Sex Scanner | PRIMALMORPH Crew": "성별 스캐너 | PRIMALMORPH Crew", "Specimen Profile | PRIMALMORPH SEMINARIUM": "개체 프로필 | PRIMALMORPH SEMINARIUM", "Register Specimen | PRIMALMORPH SEMINARIUM": "개체 등록 | PRIMALMORPH SEMINARIUM", "App Links · PRIMALMORPH": "앱 링크 · PRIMALMORPH", "My Collection | PRIMALMORPH SEMINARIUM": "내 개체함 | PRIMALMORPH SEMINARIUM", "Install My Collection | PRIMALMORPH": "내 개체함 설치 | PRIMALMORPH", "Crew portal | PRIMALMORPH": "크루 포털 | PRIMALMORPH", "Selected specimens | PRIMALMORPH SEMINARIUM": "추천 개체 | PRIMALMORPH SEMINARIUM", "Pickup booking | PRIMALMORPH": "방문 수령 예약 | PRIMALMORPH", "01 · Consult": "01 · 상담", "02 · Archive": "02 · 아카이브", "03 · Collection": "03 · 내 개체함", "04 · Crew": "04 · 크루", "Consult.": "상담.", "Primal Morph emblem — fern wreath, gecko foot, spore": "프라이멀모프 엠블럼 — 고사리 화환, 게코 발, 포자", "App Links": "앱 링크", "App Links · The seminarium": "앱 링크 · 세미나리움", "01 · Android": "01 · Android", "02 · iPhone": "02 · iPhone", "Android · APK": "Android · APK", "iPhone · Web": "iPhone · 웹", "Download & install": "다운로드 및 설치", "Open & add to home": "열고 홈 화면에 추가", "Client": "고객", "· My Collection": "· 내 개체함", "· Seminarium": "· 세미나리움", "APK": "APK", "Web": "웹", "PC": "PC", "Home screen": "홈 화면", "About 70 KB": "약 70 KB", "About 106 KB": "약 106 KB", "v1.0.1": "v1.0.1", "v1.1.2": "v1.1.2", "Download Collection APK": "내 개체함 APK 다운로드", "Download Crew APK": "크루 APK 다운로드", "Collection Web": "내 개체함 웹", "Crew Portal Web": "크루 포털 웹", "Open Collection": "내 개체함 열기", "Open Crew Portal": "크루 포털 열기", "Feeding, weight, shed, clutch. Google sign-in; the collection opens after crew approval.": "급여·체중·탈피·산란. Google 로그인 후, 크루 승인이 끝나면 내 개체함이 열립니다.", "Name and PIN. Approved crew only.": "이름과 PIN. 승인된 크루만 이용할 수 있습니다.", "No install. Open in Safari, then Share → Add to Home Screen.": "설치 없이 Safari에서 열고 공유 → 홈 화면에 추가를 선택하세요.", "Specimens, husbandry, labels. Nemonic direct printing works in the app only.": "개체·허스번드리·라벨. 네모닉 직접 출력은 앱에서만 됩니다.", "The seminarium · consult, archive, store": "세미나리움 · 상담, 아카이브, 스토어", "iPhone cannot open .apk files — use the web address and add it to the home screen. If install fails, send a screenshot to 010-8103-6240.": "iPhone에서는 .apk 파일을 열 수 없습니다 — 웹 주소를 열고 홈 화면에 추가하세요. 설치가 안 되면 화면을 캡처해 010-8103-6240으로 보내 주세요.", "My Collection for clients, Crew for approved staff. Android installs from the APK; on iPhone open the web address in Safari and add it to the home screen.": "고객은 <b>내 개체함</b>, 승인된 직원은 <b>크루</b>입니다. Android는 APK로 설치하고, iPhone은 Safari에서 웹 주소를 열어 홈 화면에 추가하세요.", "LOCKED": "준비 중", "Forthcoming": "준비 중", "Forthcoming.": "준비 중.", "Lineage feature · forthcoming": "혈통 기능 · 준비 중", "Store · forthcoming": "스토어 · 준비 중", "Specimens and enquiries: see Consult. Urgent: call.": "개체와 문의는 상담에서 확인하세요. 급한 문의는 전화로 부탁드립니다.", "The related-lineage breeder feature is in preparation. Super Dalmatian genealogy opens soon.": "<b>혈통 연계 브리더 기능</b>을 준비하고 있습니다. 슈퍼달마시안 계보가 곧 열립니다.", "The store is in preparation. Vivariums, supplies, classes, and boarding open soon.": "<b>스토어</b>를 준비하고 있습니다. 비바리움, 용품, 클래스, 호텔링이 곧 열립니다.", "The crew portal has moved.": "크루 포털이 이동했습니다.", "Redirecting.": "이동 중입니다.", "MY COLLECTION · INSTALL": "내 개체함 · 설치", "My Collection, on your phone": "내 개체함, 폰에서", "Feeding, weight, shed, clutch. Choose your device.": "급여·체중·탈피·산란. 기기를 선택하세요.", "📱 APK": "📱 APK", "🌐 Web": "🌐 웹", "Download the APK, install, open from the home screen.": "APK를 다운로드해 설치하고 홈 화면에서 여세요.", "📥 Download Android APK": "📥 Android APK 다운로드", "primalmorph-my.apk · about 100 KB": "primalmorph-my.apk · 약 100 KB", "Open the file. If prompted, allow installs from this browser.": "파일을 여세요. 물어보면 이 브라우저에서의 설치를 허용해 주세요.", "Install anyway": "그래도 설치", "The app is built in-house.": "자체 제작 앱입니다.", "sign in with Google": "Google로 로그인", "Open it and sign in with Google.": "앱을 열고 <b>Google로 로그인</b>하세요.", "No install screen? Open primalmorph-my.apk from Files → Downloads.": "설치 화면이 안 뜨나요? Files → Downloads에서 <b>primalmorph-my.apk</b>를 여세요.", "primalmorph-my.apk": "primalmorph-my.apk", "No install. Open the web app and add it to the home screen.": "설치 없이 웹 앱을 열고 홈 화면에 추가하세요.", "🌐 Open the web app": "🌐 웹 앱 열기", "Open in Safari. (In-app browsers cannot add to the home screen.)": "<b>Safari</b>에서 여세요. (인앱 브라우저에서는 홈 화면에 추가할 수 없습니다.)", "Safari": "Safari", "Add to Home Screen": "홈 화면에 추가", "Tap Share.": "<b>공유</b>를 탭하세요.", "Choose Add to Home Screen.": "<b>홈 화면에 추가</b>를 선택하세요.", "💡 Google sign-in required. First access opens after crew approval.": "💡 <b>Google 로그인</b>이 필요합니다. 첫 이용은 <b>크루 승인</b> 후 열립니다.", "Google sign-in required. First access opens after crew approval.": "<b>Google 로그인</b>이 필요합니다. 첫 이용은 <b>크루 승인</b> 후 열립니다.", "If install fails": "설치가 안 될 때", "Check the notes below. Send a screenshot if it still fails.": "아래 안내를 확인하세요. 그래도 안 되면 화면을 캡처해 보내 주세요.", "· iPhone cannot open .apk — use the web app in step 2.": "· iPhone은 .apk를 열 수 없습니다 — 2단계의 웹 앱을 이용하세요.", "\"Cannot open file\" usually means a partial download. Download again.": "\"파일을 열 수 없음\"은 대개 다운로드가 덜 된 것입니다. 다시 다운로드하세요.", "· Blocked on office or school Wi-Fi? Try mobile data.": "· 회사나 학교 Wi-Fi에서 막혔나요? 모바일 데이터로 시도해 보세요.", "· Cannot sign in after install? The crew can check your approval.": "· 설치 후 로그인이 안 되나요? 크루가 승인 상태를 확인해 드립니다.", "· Daily 10:00–21:00": "· 매일 10:00–21:00", "Provided for Primalmorph clients to keep specimen and care records. The installer is available only on this page.": "프라이멀모프 고객이 개체와 사육 기록을 보관하도록 제공합니다. 설치 파일은 이 페이지에서만 받을 수 있습니다.", "Crew · Install": "크루 · 설치", "Crew app, on your phone": "크루 앱, 폰에서", "Specimens, husbandry, labels. Nemonic printing works in the Android app only.": "개체·허스번드리·라벨. 네모닉 출력은 Android 앱에서만 됩니다.", "primalmorph-crew.apk v1.1.1 · about 106 KB": "primalmorph-crew.apk v1.1.1 · 약 106 KB", "Sign in with your name and PIN. Approved crew only.": "<b>이름과 PIN</b>으로 로그인하세요. 승인된 크루만 이용할 수 있습니다.", "name and PIN": "이름과 PIN", "Allow Bluetooth when printing labels — Nemonic direct print appears in the app only.": "라벨을 인쇄할 때 Bluetooth를 허용하세요 — <b>네모닉 직접 출력</b>은 앱에서만 나타납니다.", "Nemonic direct print": "네모닉 직접 출력", "appears in the app only.": "은 앱에서만 나타납니다.", "No install screen? Open primalmorph-crew.apk from Files → Downloads.": "설치 화면이 안 뜨나요? Files → Downloads에서 <b>primalmorph-crew.apk</b>를 여세요.", "primalmorph-crew.apk": "primalmorph-crew.apk", "No install. Open the crew portal and add it to the home screen. Label printing stays in the app.": "설치 없이 크루 포털을 열고 홈 화면에 추가하세요. 라벨 인쇄는 앱에서만 됩니다.", "Crew accounts are registered and approved in staff rights. Ask the director if your PIN is lost.": "크루 계정은 <b>직원권한 명단</b>에서 등록·승인합니다. PIN을 잊었다면 대표님께 문의하세요.", "staff rights": "직원권한 명단", "· iPhone cannot open .apk — use the web portal in step 2.": "· iPhone은 .apk를 열 수 없습니다 — 2단계의 웹 포털을 이용하세요.", "· “Cannot open file” usually means a partial download. Download again.": "· “파일을 열 수 없음”은 대개 다운로드가 덜 된 것입니다. 다시 다운로드하세요.", "· No label coming out? Check Nemonic power and Bluetooth, then reopen the app.": "· 라벨이 나오지 않나요? 네모닉 전원과 Bluetooth를 확인한 뒤 앱을 다시 여세요.", "Provided for approved Primalmorph crew. The installer is available only on this page.": "승인된 프라이멀모프 크루에게 제공합니다. 설치 파일은 이 페이지에서만 받을 수 있습니다.", "01 · Acquisition": "01 · 분양 상담", "02 · Collaboration": "02 · 협업 제안", "Seminarium · Consult": "세미나리움 · 상담", "Inquiry": "문의", "Choose one.": "하나를 선택해 주세요.", "Enter your name.": "성함을 입력해 주세요.", "Your name": "성함", "Enter a reachable number.": "연락 가능한 번호를 입력해 주세요.", "Check the email address.": "이메일 주소를 확인해 주세요.", "Preferences": "개체 추천을 위한 조건", "Experience": "사육 경험", "First": "입문", "Experienced": "키워 본 적 있음", "Budget": "예산", "Under ₩100k": "10만 원 이하", "₩100–300k": "10~30만 원", "₩300–700k": "30~70만 원", "₩700k+": "70만 원 이상", "Decide later": "상담 후 결정", "Your question or preferred date.": "궁금한 점이나 희망 날짜를 적어 주세요.", "Enter a message.": "내용을 입력해 주세요.", "Consent is required.": "동의가 필요합니다.", "Send inquiry": "문의 보내기", "We reply in order.": "확인한 순서대로 답변드립니다.", "Name, phone, and message are used only for this inquiry.": "성함·연락처·문의 내용은 이 상담에만 사용됩니다.", "Inquiry received.": "문의가 접수되었습니다.", "We will reply in order.": "확인한 순서대로 답변드립니다.", "Write again": "다시 작성", "Need a copy?": "사본이 필요하신가요?", "Original form ↗": "원본 폼 ↗", "Primalmorph · Pick": "Primalmorph · 추천", "Selected for": "골라 드린 개체", "you": "고객님", "Chosen by the Seminarium.": "세미나리움이 고른 개체입니다.", "Tap to select. One is enough.": "눌러서 선택하세요. 한 마리면 충분합니다.", "Choose": "선택", "Select one.": "하나를 선택해 주세요.", "Take this specimen": "이 개체로 결정", "Choose a payment method": "결제 방법을 선택해 주세요", "Recommend another": "다른 개체 추천", "Tell us what you are looking for": "찾는 조건을 알려 주세요", "Payment method": "결제 방법", "Visit · transfer · or Feedle checkout.": "방문 · 계좌이체 · 피들 결제 중 선택하세요.", "Pay on visit": "방문 결제", "We will call to arrange a time": "전화로 시간을 안내합니다", "Bank transfer": "계좌이체", "Account details, with cash receipt": "계좌 안내 · 현금영수증 발행", "Pay with Feedle": "피들 결제", "We will send a Feedle link by email": "이메일로 피들 링크를 보내드립니다", "Already listed on Feedle.": "이미 피들에 등록된 개체입니다.", "Open Feedle checkout": "피들 결제 열기", "Cash receipt number": "현금영수증 번호", "Phone or receipt card": "전화번호 또는 영수증 카드", "Defaults to your phone": "비우면 연락처 번호", "Left blank, your phone number is used.": "비우면 연락처 번호로 발행됩니다.", "Note (Optional)": "메모 (선택)", "Confirm your details.": "연락처를 확인해 주세요.", "The Seminarium will review it. Urgent?": "세미나리움이 확인한 뒤 연락드립니다. 급한 문의는", "Response sent.": "응답이 전송되었습니다.", "We will be in touch.": "곧 연락드리겠습니다.", "Choose again": "다시 선택", "Feedle checkout": "피들 결제", "Primalmorph · Pickup": "Primalmorph · 방문 수령", "booking": "예약", "Choose a date and time.": "날짜와 시간을 선택해 주세요.", "Contract": "계약", "Period": "위탁 기간", "Pickup": "수령", "Seminarium": "세미나리움", "Pickup hours": "수령 가능 시간", "· Daily 10:00–21:00 (30 min)": "· 매일 10:00–21:00 (30분 단위)", "💳 Payment is arranged with the crew.": "💳 결제는 크루와 안내드립니다.", "Pickup method": "수령 방법", "Collect in person or by pick-drop.": "세미나리움 방문 또는 픽드롭으로 받으세요.", "Visit": "방문", "Daily 10:00–21:00 · at the Seminarium": "매일 10:00–21:00 · 세미나리움에서", "Pick-drop (extra fee)": "픽드롭 (별도 비용)", "We will call to arrange": "전화로 일정을 안내합니다", "Pick-drop carries an extra fee. We will call to arrange.": "픽드롭은 별도 비용이 있습니다. 일정은 전화로 안내해 드립니다.", "Delivery address": "배송지 주소", "Pick-drop · extra fee · we will call to arrange.": "픽드롭 · 별도 비용 · 전화로 일정 안내", "📅 Date & time": "📅 날짜 및 시간", "📅 Delivery": "📅 배송", "Choose a date and time. Past the boarding end date, the contract extends automatically.": "날짜와 시간을 선택해 주세요. 위탁 종료일을 넘기면 계약이 자동으로 연장됩니다.", "Choose a delivery date and time. Pick-drop carries an extra fee; we will call to arrange.": "배송 날짜와 시간을 선택해 주세요. 픽드롭은 별도 비용이 있으며 전화로 일정을 안내해 드립니다.", "Send booking": "예약 보내기", "We will confirm the time. Payment is arranged with the crew.": "시간을 확인해 연락드립니다. 결제는 크루와 안내드립니다.", "Booking sent.": "예약이 접수되었습니다.", "We will confirm the time.": "시간을 확인해 연락드립니다.", "Pick-drop requested. An extra fee applies; we will call to arrange.": "픽드롭을 신청했습니다. 별도 비용이 있으며 전화로 일정을 안내해 드립니다.", "Street and detail": "도로명 주소와 상세 주소", "Arriving around 6 pm / parking": "오후 6시쯤 도착 / 주차", "Inquiry form target": "문의 폼 제출 대상", "Channels": "채널", "High": "상", "Normal": "보통", "Below": "하", "Enquire": "문의", "One specimen. Proceed when ready.": "한 마리만 추천합니다. 준비되면 진행해 주세요.", "Specimen photo": "개체 사진", "What should we look for?": "어떤 개체를 찾고 계신가요?", "Weekend afternoon / vivarium setup": "주말 오후 / 비바리움 세팅", "Adult male / under ₩500k / Dalmatian": "성체 수컷 / 50만 원 이하 / 달마시안", "Next week / your question": "다음 주 / 질문할 내용", "Choose an option.": "항목을 선택해 주세요.", "Select a specimen first.": "개체를 먼저 선택해 주세요.", "Choose a payment method.": "결제 방법을 선택해 주세요.", "Check the cash receipt number.": "현금영수증 번호를 확인해 주세요.", "Enter an email for the Feedle link.": "피들 링크를 받을 이메일을 입력해 주세요.", "Tell us what to look for.": "찾는 조건을 알려 주세요.", "Sending…": "보내는 중…", "Send": "보내기", "Could not send. Try again.": "전송하지 못했습니다. 다시 시도해 주세요.", "Could not reach the server.": "서버에 연결하지 못했습니다.", "Could not save.": "저장하지 못했습니다.", "Approved · Feedle": "승인 완료 · 피들 결제", "Finish at the Feedle checkout below. The Seminarium has been notified.": "아래 피들 결제에서 마무리해 주세요. 세미나리움에 전달되었습니다.", "We will list it on Feedle and email the link.": "피들에 등록한 뒤 링크를 이메일로 보내드립니다.", "Approved · Transfer": "승인 완료 · 계좌이체", "Approved · Visit": "승인 완료 · 방문 결제", "We will call to arrange a date and time. Pay at the Seminarium.": "전화로 날짜와 시간을 정해 드립니다. 세미나리움에서 결제해 주세요.", "We will choose again": "다른 개체를 다시 골라 드리겠습니다", "We will recommend from your notes.": "남겨 주신 내용으로 다시 추천해 드립니다.", "Held": "보류되었습니다", "Nothing was decided. Contact us whenever you are ready.": "결정된 사항은 없습니다. 준비되실 때 언제든 연락해 주세요.", "Enter the delivery address.": "배송지 주소를 입력해 주세요.", "Choose a date.": "날짜를 선택해 주세요.", "Choose a time.": "시간을 선택해 주세요.", "Check the date.": "날짜를 확인해 주세요.", "Choose today or later.": "오늘이나 그 이후를 선택해 주세요.", "Auto": "자동", "example@email.com": "example@email.com", "Primalmorph Crew": "프라이멀모프 크루", "Seminarium · specimens · husbandry · consult · contracts · reports": "세미나리움 · 개체 · 허스번드리 · 상담 · 계약 · 신고", "Digits": "숫자", "Crew name": "크루 이름", "Web app URL (set once)": "웹앱 주소 (관리자 1회 설정)", "Save URL": "주소 저장", "Approved crew only.": "승인된 크루만 들어올 수 있습니다.", "Lost your PIN? Ask the lead.": "PIN이 기억나지 않으면 대표님께 문의하세요.", "Web app settings": "웹앱 주소 설정", "PRIMALMORPH CREW": "PRIMALMORPH CREW", "Sign out": "로그아웃", "Sign out?": "로그아웃할까요?", "Add to home screen": "홈 화면에 추가", "Open the crew portal as an app.": "크루 포털을 앱으로 열 수 있습니다.", "Choose ‘Add to Home Screen’.": "‘홈 화면에 추가’를 선택하세요.", "Install": "설치", "Dismiss": "닫기", "Good day": "안녕하세요", "Workdesk": "업무 메뉴", "Needs attention": "확인이 필요한 것", "Specimen list": "개체관리리스트", "Status and notes save to the sheet.": "상태·메모를 고치면 시트에 바로 저장됩니다.", "2027 hatch": "2027 해칭", "Name · number · morph · parent": "이름 · 번호 · 모프 · 부모", "Clear search": "검색 지우기", "Clutch, hatch, incubation": "산란·해칭 입력과 인큐베이팅", "Incubating": "인큐베이팅 중", "Hatch at 25℃ ·": "해칭 기준 25℃ ·", "60 ± 5 days": "60 ± 5일", ". Warn after 70, overdue after 90.": ". 70일이 넘으면 경고, 90일이 넘으면 계류로 봅니다.", "2026 season": "2026시즌 산란표", "Laid": "산란일", "Eggs": "개수", "Clutch": "차수", "Auto if blank": "비우면 자동", "Egg": "알 상태", "1 slug included": "무정란 1개 포함", "Save laying": "산란표에 저장", "Hatch": "해칭 등록", "One weak": "약한 개체 1", "Laying record": "산란 기록 연결", "None": "연결 안 함", "Add to 2027 hatch": "2027 해칭에 등록", "2027 hatch ·": "2027 해칭 ·", "Coaching CRM": "코칭 CRM · 위탁", "Consult and boarding notes": "상담·위탁 현황 확인과 새 메모 등록", "The lead moves form enquiries here. Crew: leave call and visit notes directly.": "상담 문의 폼으로 들어온 건은 대표가 확인해 여기에 옮겨 적습니다. 크루는 통화·방문 응대 내용을 바로 남겨 주세요.", "New note": "새 메모", "State": "상태", "Boarding consult, feeding well": "위탁 상담, 급여 양호", "Next contact": "다음 연락일", "Contracts": "매매계약서", "Client form and prefill link": "고객용 계약 폼과 사전입력 링크", "Order": "순서", "Send the link to the client.": "고객에게 링크를 보냅니다.", "On submission, the lead makes the PDF, stores it in Drive, and emails a copy.": "응답이 오면 대표가 PDF를 만들어 드라이브에 저장하고 사본을 메일로 보냅니다.", "7-day health guarantee and wildlife-report consent are in the form.": "7일 건강 보증과 양도·양수 신고 동의가 폼에 포함되어 있습니다.", "Prefill link": "사전입력 링크", "Specimen (number / morph / sex)": "개체 (번호 / 모프 / 성별)", "Price (₩)": "가격 (₩)", "Create link": "링크 만들기", "Contract · transfer form": "계약 · 양도양수 폼", "Client form (13 items)": "고객용 폼 (13문항)", "Specimen sheet": "개체관리 시트", "Wildlife report": "양도·양수 신고", "Sold specimens without a report": "신고 안 된 분양완료 개체", "Wildlife transfer report": "야생동물 양도·양수 신고", "— filed under the Primalmorph business account.": "— 프라이멀모프 사업자 계정으로 접수합니다.", "Lead confirms": "대표 확인", "first.": "후 진행하세요.", "ID, password, and phone 2-step verification required.": "아이디·비밀번호·휴대폰 2단계 인증이 필요합니다.", "WIMS procedure": "WIMS 접수 절차", "Transfer type, species (": "양도 유형, 종 (", "), count, purpose.": "), 개체 수, 목적.", "Counterparty name, phone, address — use the contract form.": "상대방 이름·연락처·주소 — 계약 폼의 내용을 그대로 씁니다.", "Needed": "필요", "Sold · no record": "분양완료 · 신고 없음", "Reports": "신고 이력", "Report": "신고", "Buyer": "구매자", "Designated wildlife": "지정관리 야생동물", "Note (receipt no.)": "메모 (접수번호)", "Receipt 4052026...": "접수번호 4052026...", "A recorded specimen leaves the queue.": "기록을 남기면 대기 목록에서 빠집니다.", "Breeder report": "브리더 리포트", "Lineage and market notes": "혈통·시장 동향 메모", "Market notes (2026-12-04)": "시장 동향 (2026-12-04)", "High-end Super Dalmatians rarely appear on public listings; they trade privately.": "하이엔드 슈퍼달마시안은 공개 매물에 거의 나오지 않고 비공개로 거래됩니다.", "Reference only. Confirm quotes with the lead.": "참고용입니다. 견적은 대표와 확인하세요.", "Lineage · market": "혈통 · 시장", "Kuma · Sambaeksi lineage": "쿠마 · 삼백이 혈통", "Genealogy · 2026-12": "계보 · 2026-12", "Altitude · Kusama notes": "Altitude · 쿠사마 메모", "Imported specimen history": "수입 개체 이력", "Pure pale · Sparty research": "순수 페일 · 스파티 리서치", "Instagram dig": "인스타그램 탐색", "Instagram lineage dig": "인스타그램 혈통 탐색", "Overseas breeders": "해외 브리더", "Files live in the company Drive. No access? Ask the lead.": "파일은 회사 드라이브에 있습니다. 접근이 안 되면 대표에게 요청하세요.", "Resources": "자료실", "Consult, sheet, reports": "상담·시트·신고", "Client consult page": "고객 상담 페이지", "Inquiry form (original)": "문의 폼 (원본)", "Google Form": "Google Form", "Wildlife report (WIMS)": "양도·양수 신고 (WIMS)", "Ministry of Environment": "환경부", "Instagram @primalmorph_official": "인스타그램 @primalmorph_official", "Official account": "공식 계정", "🏷️ QR Label": "🏷️ QR 라벨", "Nemonic thermal labels": "네모닉 감열 라벨", "0 selected": "0개 선택", "1. Size": "1. 규격", "Apply size": "크기 적용", "2. Specimens": "2. 개체", "Name · morph · parent": "이름 · 모프 · 부모", "Selected": "선택됨", "Select all": "전체 선택", "Clear": "비우기", "3. Preview": "3. 미리보기", "One label per specimen. Set copies in the list. Thermal, high contrast.": "개체당 라벨 1장입니다. 매수는 목록에서 정하세요. 감열·고대비.", "🏷️ Labels": "🏷️ 라벨", "Work and admin": "업무 및 관리", "Audit log": "작업 기록", "Who changed what": "누가 무엇을 바꿨는지", "Crew admin": "크루 관리", "Approved crew only": "승인된 크루만", "Add · edit": "추가 · 수정", "Blank = shared": "비우면 공용", "Role": "역할", "Approved": "승인", "Suspended": "정지", "Part-time · joined 2026-12": "아르바이트 · 2026-12 합류", "Pore check": "천공확인", "Sex by photo · spur · bulge": "사진·스퍼·돌출로 성별 확인", "Feeding well / spot on right eye": "급여 양호 / 오른쪽 눈 반점", "🏷️ Label": "🏷️ 라벨", "🦎 List on Feedle": "🦎 피들에 매물등록하기", "CITES": "CITES", "red": "레드", "SD": "SD", "Zeus": "Zeus", "Cuma": "Cuma", "ATHUR": "ATHUR", "DAL23-0001": "DAL23-0001", "DAL23-0010": "DAL23-0010", "DAL23-0010 / SD / female": "DAL23-0010 / SD / female", "DAL26-046": "DAL26-046", "010-0000-0000": "010-0000-0000", "https://script.google.com/macros/s/…/exec": "https://script.google.com/macros/s/…/exec", "QR Labels": "QR 라벨", "Nemonic label print": "네모닉 라벨 출력", "Specimen List": "개체관리리스트", "Status and notes": "상태·메모 관리", "Consult and boarding": "상담·위탁 관리", "Form and prefill link": "계약 폼·사전입력 링크", "Wildlife Report": "양도·양수 신고", "Lineage and market": "혈통·시장 동향", "Sex Scanner": "성별 스캐너", "Crested gecko pore check": "크레스티드게코 천공확인", "Client Collections": "고객 개체함", "Shared specimens and care": "공유 개체·사육 기록", "Extra": "기타", "Consult, sheet, WIMS": "상담·시트·WIMS", "Audit Log": "작업 기록", "Crew Admin": "크루 관리", "Approve and suspend": "승인·정지 관리", "API address is not set.": "API 주소가 설정되어 있지 않습니다.", "Request failed.": "요청에 실패했습니다.", "No server response. Try again.": "서버 응답이 없습니다. 다시 시도해 주세요.", "PIN must be digits.": "PIN은 숫자만 입력해 주세요.", "Checking…": "확인 중…", "Open CRM": "진행 중 상담", "Reports due": "신고 필요", "None due": "없음", "Check the next contact date": "다음 연락일을 확인하세요", "Sold specimens with no report": "신고 안 된 분양완료 개체", "Could not load": "불러오지 못했습니다", "No specimens": "개체가 없습니다", "Change the search or filter.": "검색어나 필터를 바꿔 보세요.", "(Untitled)": "(이름 없음)", "Info": "정보", "Spots": "반점", "Group": "그룹", "Born": "해칭일", "Grade": "등급", "Origin": "원산지", "No portal edits yet.": "포털에서 수정된 적이 없습니다.", "No changes": "변경 사항이 없습니다.", "Saving…": "저장 중…", "Saved to the sheet": "시트에 저장되었습니다", "egg unrecorded": "알 상태 미기록", "Check": "확인", "Nothing incubating.": "인큐베이팅 중인 산란이 없습니다.", "Dam, sire, and date are required": "모개체·부개체·산란일은 필수입니다.", "Date, sire, and dam are required": "해칭일·부개체·모개체는 필수입니다.", "Adding…": "등록 중…", "No CRM notes": "상담 메모가 없습니다", "Add the first one.": "첫 메모를 남겨 보세요.", "Client and note are required": "고객과 메모는 필수입니다.", "Enter a specimen or price": "개체나 가격을 입력해 주세요.", "Copy blocked. Long-press to copy": "복사가 막혔습니다. 길게 눌러 복사하세요.", "File report": "신고 접수", "No reports due.": "신고할 개체가 없습니다.", "Record each filed report.": "접수한 신고를 하나씩 기록하세요.", "No reports": "신고 이력이 없습니다.", "No entries": "기록이 없습니다", "The first edit lands here.": "첫 수정부터 여기에 남습니다.", "Suspend": "정지", "Approve": "승인", "Enter a name": "이름을 입력해 주세요.", "Use https://script.google.com/macros/s/…/exec": "https://script.google.com/macros/s/…/exec 형식을 사용하세요.", "Web app URL saved": "웹앱 주소가 저장되었습니다", "Web app URL is not set. Open “Web app settings”.": "웹앱 주소가 설정되지 않았습니다. ‘웹앱 주소 설정’을 열어 주세요.", "Tap below to add the Primalmorph Crew icon.": "아래를 눌러 프라이멀모프 크루 아이콘을 추가하세요.", "Choose ‘Add to Home Screen’ in the browser menu.": "브라우저 메뉴에서 ‘홈 화면에 추가’를 선택하세요.", "Safari Share → Add to Home Screen.": "Safari 공유 → 홈 화면에 추가.", "Chrome ⋮ → Install app or Add to Home Screen.": "Chrome ⋮ → 앱 설치 또는 홈 화면에 추가.", "specimens": "마리", "Next": "다음", "Clients": "고객", "Client approval · collections": "회원 승인 · 개체함", "Approve clients and view shared specimens and care records.": "고객을 승인하고 공유된 개체와 사육 기록을 확인합니다.", "📱 App install email": "📱 앱 설치 메일", "Send before the client signs in": "고객이 로그인하기 전에 보내세요", "📱 Send install email": "📱 설치 메일 보내기", "Client name (optional)": "고객 이름 (선택)", "Approval": "승인", "Client specimens": "고객 개체", "Pending": "대기", "Blocked": "차단", "Specimen · morph · guardian": "개체 · 모프 · 보호자", "Crew sign-in required": "크루 로그인이 필요합니다", "Sign in from the crew portal.": "크루 포털에서 로그인하세요.", "No name": "이름 없음", "No email": "이메일 없음", "No phone": "연락처 없음", "Block": "차단", "📱 Install email": "📱 설치 메일", "Enter an email.": "이메일을 입력해 주세요.", "Sent recently. Try again shortly.": "방금 보냈습니다. 잠시 후 다시 시도해 주세요.", "No clients yet": "아직 고객이 없습니다", "Pending — none": "대기 — 없음", "Approved — none": "승인 — 없음", "Blocked — none": "차단 — 없음", "Clients appear when they sign in to": "고객이 다음에 로그인하면 여기에 나타납니다:", "No shared specimens": "공유된 개체가 없습니다", "They appear when a client shares a specimen or links a Primalmorph code.": "고객이 개체를 공유하거나 프라이멀모프 코드를 연결하면 여기에 나타납니다.", "this client": "이 고객", "Block this client?": "이 고객을 차단할까요?", "↻ Refresh": "↻ 새로고침", "clients · pending": "고객 · 대기 중", "· approved": "· 승인", "· blocked": "· 차단", "Could not read the server response.": "서버 응답을 읽지 못했습니다.", "Contact": "연락처", "PAPA": "부", "MAMA": "모", "Selected photo": "선택한 사진", "Specimen views": "개체 화면", "Cream / DAL26-777": "크림 / DAL26-777", "Kuma": "쿠마", "Baeksuk": "백숙", "Red": "레드", "Since last winter / spot on left eye": "지난 겨울 이후 / 왼쪽 눈 반점", "Selected photo ": "선택한 사진", "Photo unavailable": "사진을 불러올 수 없습니다", "Ask the Seminarium to see the specimen.": "개체 사진은 세미나리움에 문의해 주세요.", "Photo pending": "사진 준비 중", "Ask the Seminarium": "현재 사진은 세미나리움에", "for a current photo.": "문의해 주세요.", "Not recorded": "기록 없음", "Code": "코드", "No.": "번호", "Lineage not recorded. Ask the Seminarium.": "혈통이 기록되어 있지 않습니다. 세미나리움에 문의해 주세요.", "Take this specimen →": "이 개체로 결정 →", "Price and payment on enquiry.": "가격과 결제는 문의 시 안내드립니다.", "Enquire on a similar line →": "비슷한 혈통 문의하기 →", "Call the Seminarium": "세미나리움에 전화", "Not currently available. Enquire for a similar line.": "현재 분양하지 않습니다. 비슷한 혈통은 문의해 주세요.", "My Collection · Registered": "내 개체함 · 등록 개체", "My specimen": "내 개체", "Registered": "등록일", "Parents are optional. The Seminarium can complete the lineage later.": "부모 정보는 선택입니다. 나중에 세미나리움에서 혈통을 채워 드릴 수 있습니다.", "📍 MY COLLECTION": "📍 내 개체함", "Health · boarding": "건강 상담 · 호텔링", "Registered by you. Care records are stored in the Primalmorph sheet.": "직접 등록한 개체입니다. 사육 기록은 프라이멀모프 시트에 저장됩니다.", "🔓 Crew mode": "🔓 크루 모드", "Crew mode": "크루 모드", "Crew sign in": "크루 로그인", "· edit here.": "· 여기서 수정할 수 있습니다.", "Primalmorph crew only. Name and PIN.": "프라이멀모프 크루 전용입니다. 이름과 PIN을 입력하세요.", "PIN must be numeric.": "PIN은 숫자만 입력해 주세요.", "Could not sign in.": "로그인하지 못했습니다.", "Could not load the specimen.": "개체를 불러오지 못했습니다.", "Specimen not found in the sheet. Search in the crew portal.": "시트에서 개체를 찾지 못했습니다. 크루 포털에서 검색해 보세요.", "Could not load specimen data.": "개체 데이터를 불러오지 못했습니다.", "No changes.": "변경 사항이 없습니다.", "No specimen code in the QR link. Scan the label again or contact the Seminarium.": "QR 링크에 개체 코드가 없습니다. 라벨을 다시 스캔하거나 세미나리움에 문의해 주세요.", "Server address is not set. Contact the Seminarium.": "서버 주소가 설정되어 있지 않습니다. 세미나리움에 문의해 주세요.", "Specimen not found.": "개체를 찾을 수 없습니다.", "No specimens yet.": "아직 개체가 없습니다.", "Register the first one above.": "위에서 첫 개체를 등록해 보세요.", "Could not read the photo. Try another.": "사진을 읽지 못했습니다. 다른 사진을 선택해 주세요.", "Enter a name.": "이름을 입력해 주세요.", "Registering…": "등록 중…", "Registering and creating the QR…": "등록하고 QR을 만드는 중…", "Could not register.": "등록하지 못했습니다.", "Photo not saved yet. Send it to the Seminarium to add it.": "사진은 아직 저장되지 않았습니다. 세미나리움에 보내 주시면 추가해 드립니다.", "Vestige · My Collection": "Vestige · 내 개체함", "Feeding · weight · shed · clutch": "급여 · 체중 · 탈피 · 산란", "Continue with Google": "Google로 계속하기", "A Primalmorph code fills the record.": "프라이멀모프 개체 코드를 넣으면 기본 정보가 채워집니다.", "Private by default. Crew sharing is opt-in.": "기본은 비공개, 크루 공유는 직접 켤 때만 열립니다.", "Register a specimen": "개체 등록", "Membership · Approval": "멤버십 · 승인 대기", "Awaiting approval": "승인 대기 중", "Access opens after": "열리려면", "crew approval": "크루 승인", ". Leave your details.": "이 필요합니다. 아래 정보를 남겨 주세요.", "Request": "신청 정보", "Baeksuk, purchased / crew reference": "백숙, 분양받음 / 크루 안내", "Check approval": "승인 확인", "Approved by the crew? Tap": "승인되었나요?", "Membership · Restricted": "멤버십 · 이용 제한", "Access restricted": "이용이 제한되었습니다", "Access is paused. Contact the crew. Your specimens and records are kept.": "이용이 잠시 제한되었습니다. 크루에 문의해 주세요. 개체와 기록은 그대로 보관됩니다.", "Google sign-in is not connected.": "Google 로그인 연결 전입니다.", "＋ Link Primalmorph specimen": "＋ 프라이멀모프 개체 담기", "＋ New specimen": "＋ 새 개체 등록", "Link a Primalmorph": "프라이멀모프", "specimen code": "개체 코드", "or register your own.": "로 담거나, 직접 키우는 개체는 새로 등록해 주세요.", "← Specimens": "← 내 개체", "after mating; hatch": "일 후, 산란 후", "21–45 days": "21~45일", "60 days": "60일", "after laying (55–75 at 25℃). Records stay private unless crew sharing is on.": " (25℃ 기준 55~75일)에 해칭 예정입니다. 기록은 크루 공유를 켜지 않는 한 나만 볼 수 있습니다.", "A Primalmorph QR opens the specimen profile. A private specimen opens your collection — only you can see it.": "프라이멀모프 QR은 개체 프로필을 엽니다. 비공개 개체의 QR은 내 개체함을 열며, 나만 볼 수 있습니다.", "Used for crew contact": "크루 연락용", "How records are kept": "기록 보관 방식", "Collection · records are stored with your account.": "내 개체함 · 기록은 내 계정에 보관됩니다.", "Collection · records are stored with your account. Specimen QR · Consult": "내 개체함 · 기록은 내 계정에 보관됩니다. 개체 QR · 상담", "Collection views": "개체함 화면", "PRIMALMORPH home": "프라이멀모프 홈", "Unnamed": "이름 없음", "Add details": "정보 추가", "Crew share": "크루 공유", "No records": "기록 없음", "Records →": "기록 →", "Share with crew": "크루와 공유", "The crew can see this specimen and its records.": "크루가 이 개체와 기록을 볼 수 있습니다.", "Private. The crew cannot see this specimen.": "비공개입니다. 크루는 이 개체를 볼 수 없습니다.", "No records yet.": "아직 기록이 없습니다.", "Start with today's feed.": "오늘의 급여부터 기록해 보세요.", "Food": "먹이", "Amount": "양", "2 insects / 5 g": "곤충 2마리 / 5 g", "Coverage": "범위", "Partner": "상대 개체", "ALW24-0003 / Baeksuk": "ALW24-0003 / 백숙", "Method": "방식", "Incubator": "인큐베이터", "Active": "진행 중", "Preview only": "미리보기 전용", "Saved.": "저장되었습니다.", "Record saved": "기록이 저장되었습니다", "Link Primalmorph specimen": "프라이멀모프 개체 담기", "Specimen code": "개체 코드", "Add to collection": "내 개체함에 담기", "New specimen": "새 개체 등록", "Edit specimen": "개체 수정", "Edit": "수정", "Specimen registered": "개체가 등록되었습니다", "Saved": "저장되었습니다", "Enter a specimen code.": "개체 코드를 입력해 주세요.", "Enter the": "QR이나 라벨의", "from the QR or label. Morph, sex, hatch date, and parents fill in.": "를 입력하세요. 모프·성별·해칭일·부모가 자동으로 채워집니다.", "Preview guest": "미리보기 손님", "Preview · not a real account": "미리보기 · 실제 계정이 아닙니다", "Preview mode": "미리보기 모드", "Preview · not saved": "미리보기 · 저장되지 않음", "Preview · nothing is saved": "미리보기 · 저장되지 않습니다", "My account": "내 계정", "Saved. The crew will review it.": "저장되었습니다. 크루가 확인합니다.", "Request saved": "신청 정보가 저장되었습니다", "Still pending. Ask the crew.": "아직 승인 대기 중입니다. 크루에 문의해 주세요.", "Access is restricted. Contact the crew.": "이용이 제한되어 있습니다. 크루에 문의해 주세요.", "Signed out": "로그아웃되었습니다", "Server address is not set.": "서버 주소가 설정되지 않았습니다.", "Google sign-in is not connected. The layout can be previewed. To enable sign-in, add an OAuth client ID to config.js.": "Google 로그인 연결 전입니다. 화면 구조는 미리보기로 확인할 수 있고, 로그인을 열려면 config.js에 OAuth 클라이언트 ID를 넣어 주세요.", "Sign-in appears after": "로그인은", "is set.": "설정 후 나타납니다.", "Could not load the Google script. Check the network.": "Google 스크립트를 불러오지 못했습니다. 네트워크를 확인해 주세요.", "Shared with crew": "크루와 공유 중", "Sharing off": "공유 해제", "Parents": "부모", "specimens ·": "개체 ·", "records": "개의 기록", "Yesterday": "어제", "Condition signals": "컨디션 신호", "More records sharpen the read. If concerned, send the record with an enquiry.": "기록이 쌓일수록 판독이 정확해집니다. 걱정되면 기록을 함께 상담에 보내 주세요.", "Two weight records draw the trend.": "체중 기록이 2개 이상이면 추이를 그립니다.", "No records yet": "아직 기록이 없습니다", "Start with today's feeding, weight, or shed. Records go to the Primalmorph sheet.": "오늘의 급여·체중·탈피부터 기록해 보세요. 기록은 프라이멀모프 시트에 저장됩니다.", "Could not load records.": "기록을 불러오지 못했습니다.", "Add a feeding, weight, shed, or note.": "급여·체중·탈피·메모 중 하나는 입력해 주세요.", "Saved to the Primalmorph sheet": "프라이멀모프 시트에 저장되었습니다", "Feeds · 7d": "급여 · 7일", "Last shed": "마지막 탈피", "Since last": "지난 기록 대비", "From 2 records": "기록 2개부터", "Feeding records": "급여 기록", "Weight trend": "체중 추이", "Incomplete shed": "탈피 부전", "3 inch": "3인치", "Large · 76×76mm": "라지 · 76×76mm", "1 inch": "1인치", "Small · 76×25mm": "스몰 · 76×25mm", "Custom": "사용자 지정", "W × H in mm": "가로 × 세로 (mm)", "W × H": "가로 × 세로", "Copies": "매수", "Could not load specimens.": "개체를 불러오지 못했습니다.", "Select a specimen to see the label.": "개체를 선택하면 라벨이 보입니다.", "Select a specimen first": "개체를 먼저 선택해 주세요", "Making PNG…": "PNG 만드는 중…", "PNG conversion failed": "PNG 변환 실패", "Direct Nemonic print is available in the crew app only": "네모닉 직접 출력은 크루 앱에서만 가능합니다", "🖨️ Preparing…": "🖨️ 준비 중…", "🖨️ Nemonic print": "🖨️ 네모닉 출력", "📱 Open in the crew app for Nemonic": "📱 네모닉 출력은 크루 앱에서", "Open this screen in the Primalmorph crew app and print to Nemonic": "프라이멀모프 크루 앱에서 이 화면을 열어 네모닉으로 출력하세요", "Nemonic 3in": "네모닉 3인치", "Large · default": "라지 · 기본", "Nemonic 1in": "네모닉 1인치", "Nemonic 2in": "네모닉 2인치", "Nemonic 4in": "네모닉 4인치", "Name tag": "이름표", "A4 sheet": "A4 시트", "24 up": "24칸", "W × H mm": "가로 × 세로 mm", "Nemonic cannot print A4 · choose 3in or 1in": "네모닉은 A4를 인쇄할 수 없습니다 · 3인치나 1인치를 선택하세요", "Nemonic printer": "네모닉 프린터", "Searching…": "검색 중…", "Search again": "다시 검색", "No printer found · check the power and search again": "프린터를 찾지 못했습니다 · 전원을 확인하고 다시 검색하세요", "Label printer": "라벨 프린터", "Connection failed": "연결 실패", "Could not connect": "연결하지 못했습니다", "Connection timed out · check the printer power": "연결 시간 초과 · 프린터 전원을 확인하세요", "Could not search for printers": "프린터를 검색하지 못했습니다", "Searching for printers…": "프린터를 검색하는 중…", "Allow Bluetooth permission": "Bluetooth 권한을 허용하세요", "Permission granted · tap search again": "권한 허용됨 · 다시 검색을 누르세요", "Permission granted": "권한 허용됨", "Allow Nearby devices in app settings": "앱 설정에서 근처 기기 접근을 허용하세요", "Nemonic is not available in this app": "이 앱에서는 네모닉을 사용할 수 없습니다", "Bluetooth permission required · app settings": "Bluetooth 권한이 필요합니다 · 앱 설정", "Label conversion failed": "라벨 변환 실패", "Print request failed": "인쇄 요청 실패", "No printer response · check power and label": "프린터 응답 없음 · 전원과 라벨을 확인하세요", "No labels to print": "인쇄할 라벨이 없습니다", "Power on the printer and choose MIP-001L below.": "프린터 전원을 켜고 아래에서 MIP-001L을 선택하세요.", "CRESTED GECKO · PORES": "크레스티드게코 · 천공", "Pinch to zoom on the preanal area. Faint? Try": "천공 부위를 두 손가락으로 확대하세요. 흐리면", "Mono · Sharpen": "모노 · 샤픈", "In good light, centre the": "밝은 곳에서", "belly, just above the vent": "배·항문 바로 위", ". Or upload a photo or short video.": "를 가운데에 맞추세요. 사진이나 짧은 영상을 올려도 됩니다.", "Auto capture": "자동 촬영", "Manual capture": "수동 촬영", "Photo · video": "사진 · 영상", "Another photo": "다른 사진", "Adjust": "조정", "Mono": "모노", "Invert": "반전", "Sharpen": "샤픈", "Reset": "초기화", "Tap each preanal pore. Then set": "천공을 하나씩 탭하세요. 그다음", "spur · bulge": "스퍼 · 돌출", "below.": "을 설정하세요.", "Pores": "천공", "Spur": "스퍼", "Cloacal spurs · thick in males": "항문 스퍼 · 수컷이 두꺼움", "Thick": "두꺼움", "Male-leaning": "수컷 쪽", "Small": "작음", "Female-leaning": "암컷 쪽", "Unseen": "안 보임", "Obscured": "가려짐", "Bulge": "돌출", "Hemipenile bulge": "반음경 돌출", "Present": "있음", "Flat": "평평", "Underweight": "저체중", "Result": "판독 결과", "Add": "입력", "weight and hatch date": "체중과 해칭일", "for an automatic read. Select a": "을 넣으면 자동으로 판독합니다.", "specimen": "개체", "to save.": "를 선택해 저장하세요.", "(Estimate only)": "(참고용 추정)", "Auto read": "자동 판독", "Use this": "이 값 사용", "Unclassified": "미구분", "Recheck later": "나중에 재확인", "Female (est.)": "암컷 (추정)", "No pores · mature": "천공 없음 · 성체", "Pores seen": "천공 보임", "No pores": "천공 없음", "Spur thick": "스퍼 두꺼움", "Spur small": "스퍼 작음", "Spur unseen": "스퍼 안 보임", "Bulge present": "돌출 있음", "Bulge flat": "돌출 평평", "Bulge unseen": "돌출 안 보임", "Unrecorded": "미기록", "Pore and spur reading is an estimate; it varies with age and specimen.": "천공·스퍼 판독은 추정이며 나이와 개체에 따라 달라집니다.", "Select a specimen": "개체 선택", "Save to sheet": "시트에 저장", "Saves sex and note to the specimen sheet, with an audit entry.": "성별과 메모를 개체 시트에 저장하고 기록을 남깁니다.", "Recent reads": "최근 판독", "Brightness": "밝기", "Contrast": "대비", "Gamma": "감마", "Mode": "모드", "↔ Flip X": "↔ 좌우 반전", "↕ Flip Y": "↕ 상하 반전", "Reset adjust": "조정 초기화", "Gamma and sharpen apply once to the source; brightness and contrast are live.": "감마와 샤픈은 원본에 한 번 적용되고, 밝기와 대비는 실시간입니다.", "Select specimen": "개체 선택", "Belly up · vent centred": "배를 위로 · 항문 가운데", "Centre": "가운데", "Opening camera…": "카메라 여는 중…", "Front / rear": "전/후면", "🎯 Refocus": "🎯 초점 다시", "Best frame": "베스트 프레임", "Find the sharpest frame": "가장 선명한 프레임 찾기", "Reading video…": "영상 읽는 중…", "Use this frame": "이 프레임 사용", "Focusing…": "초점 맞추는 중…", "Capturing…": "촬영 중…", "Front camera · tap for rear": "전면 카메라 · 탭하면 후면", "Rear camera · tap for front": "후면 카메라 · 탭하면 전면", "Switching to front…": "전면으로 전환 중…", "Switching to rear…": "후면으로 전환 중…", "This device cannot switch cameras": "이 기기에서는 카메라를 바꿀 수 없습니다", "Front camera": "전면 카메라", "Rear camera": "후면 카메라", "Could not open the camera · using the default": "카메라를 열지 못해 기본 카메라를 사용합니다", "Live camera unavailable · using the default": "실시간 카메라를 쓸 수 없어 기본 카메라를 사용합니다", "Could not capture": "촬영하지 못했습니다", "This video cannot be read. Try another file.": "이 영상을 읽을 수 없습니다. 다른 파일을 선택해 주세요.", "Unknown duration · use the slider": "길이를 알 수 없음 · 슬라이더를 움직이세요", "Finding the best frame…": "베스트 프레임 찾는 중…", "Still reading the video": "영상을 아직 읽는 중입니다", "Could not capture a frame": "프레임을 잡지 못했습니다", "Auto on · captures when sharp and still": "자동 켜짐 · 선명하고 멈추면 촬영", "Auto off · use the shutter": "자동 꺼짐 · 셔터를 누르세요", "Tap focus unavailable · centre the specimen": "탭 초점을 쓸 수 없습니다 · 개체를 가운데에 맞추세요", "Cannot change the flash": "플래시를 바꿀 수 없습니다", "Loading photo…": "사진 불러오는 중…", "Could not open the photo. Try another.": "사진을 열지 못했습니다. 다른 사진을 선택해 주세요.", "Hide marks": "표시 숨기기", "Show marks": "표시 보기", "Tap again to clear all marks": "한 번 더 탭하면 표시가 모두 지워집니다", "Adjust reset": "조정 초기화", "No pores but a bulge · mixed signals. Check the pores again": "천공은 없는데 돌출이 있습니다 · 신호가 엇갈립니다. 천공을 다시 확인하세요", "No pores but thick spurs · check the pores again": "천공은 없는데 스퍼가 두껍습니다 · 천공을 다시 확인하세요", "Refreshing from the sheet… (~5s)": "시트에서 새로 불러오는 중… (약 5초)", "Sheet live": "시트 실시간", "Select a specimen and a result": "개체와 판독 결과를 선택하세요", "Select a result": "판독 결과를 선택하세요", "Saving to the sheet…": "시트에 저장하는 중…", "marked": "개 표시", "Use": "사용", "PRIMAL MORPH — The seminarium": "PRIMAL MORPH — 세미나리움", "Feedle Store ↗": "피들 스토어 ↗", "Instagram @primalmorphreptile ↗": "인스타그램 @primalmorphreptile ↗", "Instagram @primalmorphreptile": "인스타그램 @primalmorphreptile", "· Instagram": "· 인스타그램", "Select": "선택", "분양상담 · Acquisition": "분양상담", "협업제안 · Collaboration": "협업제안", "Urgent?": "급한 문의는", "🔍 Pore check": "🔍 천공확인", "Internal — never shown to clients": "내부용 — 고객에게 표시되지 않음", "Amount (3 insects / 2 g)": "양 (곤충 3마리 / 2 g)", "First feed on hand": "손으로 첫 급여", "Open My Collection": "내 개체함 열기", "· \"Cannot open file\" usually means a partial download. Download again.": "· \"파일을 열 수 없음\"은 대개 다운로드가 덜 된 것입니다. 다시 다운로드하세요.", "TIMELINE": "타임라인", "BREEDING": "번식", "PROFILE": "프로필", "PRIVACY": "개인정보", "ACCOUNT": "계정", "Already listed on Feedle": "이미 피들에 등록된 개체입니다", "Breeder Report": "브리더 리포트", "Could not read the server response. (": "서버 응답을 읽지 못했습니다. (", "Sign in from the crew portal again.": "크루 포털에서 다시 로그인하세요.", "Sign in from the crew portal to load specimens.": "개체를 불러오려면 크루 포털에서 로그인하세요.", "Sign in from the crew portal to find a specimen and save the sex.": "개체를 찾아 성별을 저장하려면 크루 포털에서 로그인하세요.", "Copy failed — press and hold the address": "복사하지 못했습니다 — 주소를 길게 눌러 복사하세요", "Open in the Primalmorph crew app and print to Nemonic": "프라이멀모프 크루 앱에서 열어 네모닉으로 출력하세요", "Inside the laying window.": "산란 예정창 안입니다.", "Due date passed. Check incubator temperature and humidity.": "예정일이 지났습니다. 인큐베이터 온도와 습도를 확인하세요.", "Born at home": "집에서 해칭", "Digging a laying spot": "산란할 자리 파는 중", "Lilly White Axanthic": "릴리화이트 아잔틱", "Pre-noted": "메모", "INFO": "정보", "✏️ Edit": "✏️ 수정", "high": "높음", "normal": "보통", "below": "낮음", "Specimen →": "개체 →", "Code · morph · parent": "코드 · 모프 · 부모", "Note (8 pairs clear, 2 faint)": "메모 (선명한 천공 8쌍, 흐린 것 2쌍)", "Capture": "촬영", "Flash": "플래시", "Front camera · switch to rear": "전면 카메라 · 후면으로 전환", "Next frame": "다음 프레임", "Previous frame": "이전 프레임", "Position": "위치", "Undo last mark": "마지막 표시 되돌리기", "Zoom in": "확대", "Zoom out": "축소", "Zoom": "확대/축소", "Clear marks": "표시 지우기", "＋ Register specimen": "＋ 개체 등록", "Choose how you are adding this specimen to your collection.": "어떤 개체로 등록할지 먼저 선택해 주세요.", "Adopted from Primalmorph": "프라이멀모프에서 분양받은 개체", "Enter the specimen code from the QR or label. Morph, sex, hatch date, parents and photo load automatically.": "QR이나 라벨의 개체 코드를 넣으면 모프·성별·해칭일·부모·사진이 자동으로 불러와집니다.", "New specimen (enter manually)": "새 개체 (직접 등록)", "A specimen from elsewhere. Enter name, morph, sex, hatch date, adoption date and photo yourself.": "다른 곳에서 데려온 개체. 이름·종/모프·성별·해칭일·입양일·사진을 직접 입력합니다.", "Sign in with Google to save to your collection.": "내 개체함에 담으려면 Google로 로그인해 주세요.", "Sign in with Google to save to your collection. Your details are kept while you sign in.": "내 개체함에 담으려면 Google로 로그인해 주세요. 입력한 내용은 로그인하는 동안 그대로 유지됩니다.", "Sign in with Google": "Google로 로그인", "← Choose again": "← 다시 선택", "Enter the specimen code on the label or QR. Example: PM-HONGSAM · 홍삼이 · 7": "라벨이나 QR의 개체 코드를 입력하세요. 예: PM-HONGSAM · 홍삼이 · 7", "Look up specimen": "개체 조회", "Looking up…": "조회 중…", "Specimen not found. Check the code.": "개체를 찾을 수 없습니다. 코드를 확인해 주세요.", "Loaded from the Primalmorph specimen list. You can edit it later.": "프라이멀모프 개체관리리스트에서 불러온 기본 정보입니다. 나중에 수정할 수 있습니다.", "Add to my collection": "내 개체함에 담기", "Already in your collection.": "이미 내 개체함에 있는 개체입니다.", "Register your own specimen. Private by default; share with crew when needed.": "직접 키우는 개체를 등록합니다. 기본은 비공개이며, 필요할 때만 크루와 공유하세요.", "Species / Morph": "종 / 모프", "Adopted": "입양일", "Crested gecko · Super Dalmatian": "크레스티드게코 · 슈퍼달마시안", "Born at home · from a breeder": "집에서 해칭 · 브리더에게서 입양", "Feeding Schedule": "피딩일정", "Feeding Method": "피딩방법", "Staple Diet": "주먹이", "Diet / Brand": "사료명", "Supplements": "영양제", "2–3× a week": "주 2~3회", "Every other day": "격일", "3–4× a week": "주 3~4회", "Once a week": "주 1회", "Free-feed": "자율급여", "Tweezers": "핀셋", "Hand-feeding": "핸드피딩", "Free-feed · Tweezers": "자율급여 · 핀셋", "Crickets": "귀뚜라미", "Superfood · Crickets": "슈퍼푸드 · 귀뚜라미", "Mealworms": "밀웜", "Pangea Insect": "판게아 인섹트", "Repashy": "레파시", "Pangea Fig & Insects": "판게아 피그&인섹트", "Calcium + D3 weekly": "칼슘+D3 주 1회", "Calcium + D3 twice a week": "칼슘+D3 주 2회", "Repashy Calcium Plus": "레파시 칼슘플러스", "Not needed": "없음", "Pangea Insect · Repashy": "판게아 인섹트 · 레파시", "Calcium + D3 once a week": "칼슘+D3 주 1회", "Breeder care note will be added as the default.": "프라이멀모프 브리더 케어노트가 기본값으로 함께 저장됩니다.", "No care note yet. Tap Edit to add feeding schedule, method, staple diet, brand and supplements.": "등록된 케어노트가 없습니다. ✏️ 편집에서 피딩일정·피딩방법·주먹이·사료명·영양제를 입력하세요.", "No care notes yet.": "등록된 케어노트가 없습니다.", "Open a specimen and tap Edit to add a care note.": "개체를 열고 ✏️ 편집에서 케어노트를 입력하세요.", "Care note": "케어노트", "Estimated value": "개체 예상 가치", "Internal only": "내부 전용", "Quick sale": "급매가", "Retail": "소비자가", "High-end ask": "하이엔드호가", "High-end individuals only": "하이엔드급 한정", "Fast-turn / trade-in floor": "빠른 회전·매입 기준", "Standard breeder price": "일반 적정 분양가", "Current ask": "현 책정가", "BASIS": "산정 근거", "Internal estimate only — never shown on public /available/ or /g/ pages.": "※ 내부 브리딩·판매 참고용 추정 밴드 — 고객 공개 페이지(/available/·/g/)에 노출하지 않습니다.", "e.g. 45": "예: 45", "Enter weight as a number (0–3000 g)": "체중은 0보다 크고 3000g 이하의 숫자로 입력해 주세요."}, "en": {"분양상담 · 협업제안": "Sale consult · Collaboration", "개인정보처리방침 · 프라이멀모프 내 개체함": "Privacy Policy · Primalmorph My Collection", "프라이멀모프 내 개체함 개인정보처리방침": "Primalmorph My Collection Privacy Policy", "시행일: 2026년 12월 7일 · 운영: 프라이멀모프 (프라이멀모프 세미나리움)": "Effective 7 December 2026 · Operated by Primalmorph (Primalmorph Seminarium)", "프라이멀모프(이하 \"회사\")는 「프라이멀모프 내 개체함(/my/)」 서비스 이용자의 개인정보를 보호하며, 관련 법령을 준수합니다.": "Primalmorph (the \"Company\") protects the personal information of users of Primalmorph My Collection (/my/) and complies with applicable laws.", "1. 수집하는 개인정보 항목": "1. Personal information collected", "Google 로그인 정보": "Google sign-in information", ": Google 계정 고유 식별자(sub), 이메일 주소, 이름(프로필 표시명)": ": Google account ID (sub), email address, name (profile display name)", "이용자 입력 정보": "Information you enter", ": 성명, 연락처(전화번호), 메모, 등록 개체 정보 및 사육·번식 기록": ": name, phone number, notes, registered specimen details, and husbandry and breeding records", "2. 개인정보 이용 목적": "2. How personal information is used", "회원 식별 및 이용 승인 관리(승인제 운영)": "Member identification and approval management (approval-based access)", "보유 개체 관리, 사육·번식 기록(허스번드리) 저장 및 조회": "Managing your specimens and storing and viewing husbandry and breeding records", "프라이멀모프 연동 개체 및 고객이 직접 공유를 허용한 개체에 한한 상담·호텔링·케어 지원": "Consulting, boarding, and care support limited to linked Primalmorph specimens and specimens you have chosen to share", "3. 비공유 개인 개체의 보호": "3. Protection of private specimens you have not shared", "이용자가 직접 등록하고 크루 공유를 허용하지 않은 개인 개체 및 사육 기록은 본인 계정에서만 열람·관리되며, 프라이멀모프 크루 조회 화면에는 노출되지 않습니다.": "Private specimens you registered yourself without crew sharing, and their husbandry records, can only be viewed and managed in your own account and never appear on the Primalmorph crew view.", "4. 보유 및 파기": "4. Retention and deletion", "개인정보는 서비스 이용 기간 동안 보관하며, 이용자가 삭제 또는 탈퇴를 요청할 경우 지체 없이 파기합니다.": "Personal information is kept while the service is in use and is deleted without delay when you request deletion or withdrawal.", "5. 문의처": "5. Contact", "개인정보 열람·정정·삭제 요청 및 문의:": "Requests to view, correct, or delete personal information, and other enquiries:", "← 프라이멀모프 내 개체함으로 돌아가기": "← Back to Primalmorph My Collection", "분양상담": "Acquisition", "협업제안": "Collaboration", "분양상담 · Acquisition": "Acquisition", "협업제안 · Collaboration": "Collaboration", "상담 안내 및 일정 조율을 위한 성함·연락처·문의 내용 수집·이용에 동의합니다.": "I agree to the collection and use of my name, phone number, and inquiry for consultation and scheduling.", "방문 수령 일정 확정을 위한 성함·연락처·문의 내용 수집·이용에 동의합니다.": "I agree to the collection and use of my name, phone number, and inquiry to arrange a pickup visit.", "상담 유형": "Consult type", "수령 예약 → 프라이멀모프 구글 폼 전송용 (숨김)": "Pickup booking — hidden Google Form mirror", "추천 응답 → 프라이멀모프 구글 폼 전송용 (숨김)": "Response — hidden Google Form mirror", "선택": "Selected", "분양 상담 · Acquisition": "Sale consult · Acquisition", "슈퍼푸드": "Superfood", "귀뚜라미": "Cricket", "밀웜": "Mealworm", "듀비아": "Dubia", "기타": "Other", "잘 먹음": "Good", "보통": "Fair", "무반응": "None", "거식": "Refused", "완전": "Complete", "부분": "Partial", "부전": "Incomplete", "전신": "Full body", "자연": "Natural", "인공": "Assisted", "정상": "Fertile", "중지란": "Slug", "곰팡이": "Mold", "했음": "Yes", "진행중": "In progress", "안 함": "No", "수컷": "Male", "암컷": "Female", "미구분": "Unsexed", "개": "", "판독 결과": "Result", "번식 캘린더": "Calendar", "사육 기록": "Care record"}};
  var RAW_RE = {"ko": [["^(.+) · (\\d+) specimens? chosen by the Seminarium\\.$", "$1 · 세미나리움이 고른 개체 $2마리."], ["^1 specimen$", "1마리"], ["^(\\d+) specimens$", "$1마리"], ["^Lineage · Sire (.+) × Dam (.+)$", "혈통 · 부 $1 × 모 $2"], ["^Lineage · Sire (.+)$", "혈통 · 부 $1"], ["^Lineage · Dam (.+)$", "혈통 · 모 $1"], ["^(.+) specimen photo$", "$1 개체 사진"], ["^(.+) · choose a date and time\\.$", "$1 · 날짜와 시간을 선택해 주세요."], ["^We will send the account details\\. Cash receipt to (.+) \\(auto\\)\\.$", "계좌 정보를 보내드립니다. 현금영수증 발행처: $1 (자동)."], ["^We will send the account details\\. Cash receipt to (.+)\\.$", "계좌 정보를 보내드립니다. 현금영수증 발행처: $1."], ["^Could not send\\. Try again\\. \\((.+)\\)$", "전송하지 못했습니다. 다시 시도해 주세요. ($1)"], ["^(\\d+) days past the boarding end — the contract extends automatically\\. We will confirm the extra fee\\.$", "위탁 종료일을 $1일 넘겼습니다 — 계약이 자동으로 연장됩니다. 추가 비용은 확인 후 안내드립니다."], ["^(.+), we will reply in order\\. \\((.+)\\)$", "$1님, $2 문의로 접수되었습니다. 순서대로 답변드리겠습니다."], ["^(.+), we will reply in order\\.$", "$1님, 순서대로 답변드리겠습니다."], ["^we will reply in order\\.$", "순서대로 답변드리겠습니다."], ["^Good day, (.+)$", "$1님, 안녕하세요"], ["^Welcome, (.+)$", "$1님, 환영합니다"], ["^Could not read the server response\\. \\((\\d+)\\)$", "서버 응답을 읽지 못했습니다. ($1)"], ["^(\\d+) specimens · (\\d+) collection · (\\d+) hatch$", "전체 $1마리 · 보유 $2 · 해칭 $3"], ["^(\\d+) available$", "분양가능 $1"], ["^(\\d+) incubating$", "인큐베이팅 $1"], ["^(\\d+) open$", "진행 중 $1"], ["^(\\d+) due$", "$1건 필요"], ["^(\\d+) clutches past 60 days$", "60일 넘은 산란 $1건"], ["^(\\d+) wildlife reports due$", "신고 필요한 개체 $1마리"], ["^(\\d+) open CRM notes$", "진행 중 상담 메모 $1건"], ["^Could not load summary: (.+)$", "요약을 불러오지 못했습니다: $1"], ["^2027 hatch(?: · #(.+))?$", "2027 해칭$1"], ["^Collection · #(.+)$", "보유 · #$1"], ["^2027 hatch · #(.+)$", "2027 해칭 · #$1"], ["^Last edit: (.+) · (.+)$", "마지막 수정: $1 · $2"], ["^(.+) × (.+) clutch #(.+) · hatch (.+)$", "$1 × $2 산란 #$3 · 해칭 예정 $4"], ["^(.+) hatched$", "$1 해칭 등록됨"], ["^(\\d+) open / (\\d+)$", "진행 중 $1 / 전체 $2"], ["^Saved · (.+)$", "저장됨 · $1"], ["^· Open$", "· 진행 중"], ["^· Waiting$", "· 대기"], ["^· Done$", "· 완료"], ["^· Open · next (.+)$", "· 진행 중 · 다음 연락 $1"], ["^· Waiting · next (.+)$", "· 대기 · 다음 연락 $1"], ["^· Done · next (.+)$", "· 완료 · 다음 연락 $1"], ["^(\\d+) due / (\\d+) filed$", "필요 $1 · 신고 완료 $2"], ["^(.+) report saved$", "$1 신고가 저장되었습니다"], ["^Change (.+) to Approved\\?$", "$1 님을 승인으로 바꿀까요?"], ["^Change (.+) to Suspended\\?$", "$1 님을 정지로 바꿀까요?"], ["^(.+) · Approved$", "$1 · 승인"], ["^(.+) · Suspended$", "$1 · 정지"], ["^(.+) saved$", "$1 저장됨"], ["^Approved (\\d{4}\\.\\d{2}\\.\\d{2}) · (.+)$", "승인 $1 · $2"], ["^Approved (\\d{4}\\.\\d{2}\\.\\d{2})$", "승인 $1"], ["^· joined (.+) ·$", "· 가입 $1 ·"], ["^(.+) · Pending$", "$1 · 대기"], ["^(.+) · Approved$", "$1 · 승인"], ["^(.+) · Blocked$", "$1 · 차단"], ["^Block this client\\?$", "이 고객을 차단할까요?"], ["^Block (.+)\\?$", "$1 님을 차단할까요?"], ["^Send the install email to (.+) To: (.+)$", "$1 님께 설치 메일을 보낼까요? 받는 곳: $2"], ["^(.+) · install email sent$", "$1 · 설치 메일 전송됨"], ["^(\\d+) eggs(.*)$", "$1개$2"], ["^hatched (.+)$", "해칭 $1"], ["^(.* · )?hatched (.+)$", "$1해칭 $2"], ["^(.* · )?Male( · .+)?$", "$1수컷$2"], ["^(.* · )?Female( · .+)?$", "$1암컷$2"], ["^(.* · )?Unsexed( · .+)?$", "$1미구분$2"], ["^(?:Linked)( .+)$", "연결$1"], ["^(.+) specimen photo$", "$1 개체 사진"], ["^BORN (.+)$", "해칭 $1"], ["^📍 ORIGIN · (.+)$", "📍 원산지 · $1"], ["^No\\. (.+)$", "번호 $1"], ["^(.+) · Pay on visit or with Feedle\\.$", "$1 · 방문 또는 피들 결제"], ["^(.+) · Specimen \\| PRIMALMORPH$", "$1 · 개체 | PRIMALMORPH"], ["^(.+) · My specimen \\| PRIMALMORPH$", "$1 · 내 개체 | PRIMALMORPH"], ["^· edit here\\.$", "· 여기서 수정할 수 있습니다."], ["^Saved to the sheet · (.+)$", "시트에 저장됨 · $1"], ["^Hatched (.+)$", "해칭 $1"], ["^Primalmorph (.+)$", "프라이멀모프 $1"], ["^(\\d+) records$", "기록 $1개"], ["^Sire (.+) · Dam (.+)$", "부 $1 · 모 $2"], ["^(.+) \\((\\d+) days\\)$", "$1 ($2일)"], ["^Last (\\d+)$", "최근 $1개"], ["^Day (\\d+)$", "산란 예정창 $1일차"], ["^(\\d+) active$", "진행 $1"], ["^(.+) ~ (.+) \\(\\+(\\d+)–(\\d+) days\\)$", "$1 ~ $2 (+$3~$4일)"], ["^(\\d+) days$", "$1일"], ["^ past the window\\. Check for eggs\\.$", " 지났습니다. 산란을 확인하세요."], ["^\\. Check for a retained or dead egg\\.$", ". 알이 남았거나 죽은 알이 없는지 확인하세요."], ["^Before the window\\. Check from (.+)\\.$", "예정창 전입니다. $1부터 확인하세요."], ["^Window (.+)–(.+) · 60±5 days at 25℃$", "예정창 $1~$2 · 25℃ 기준 60±5일"], ["^Male (.+)$", "수컷 $1"], ["^Female (.+)$", "암컷 $1"], ["^Unsexed (.+)$", "미구분 $1"], ["^(\\d+) specimens$", "$1마리"], ["^Shed Complete$", "탈피 완전"], ["^Shed Partial$", "탈피 부분"], ["^Shed Incomplete$", "탈피 부전"], ["^Shed Yes$", "탈피 했음"], ["^Shed In progress$", "탈피 진행 중"], ["^Shed No$", "탈피 안 함"], ["^Mating (.+)$", "메이팅 $1"], ["^Laying (\\d+) eggs$", "산란 $1개"], ["^Laying (.+)$", "산란 $1"], ["^Hatch (.+)$", "해칭 $1"], ["^Superfood( · .+)?$", "슈퍼푸드$1"], ["^Cricket( · .+)?$", "귀뚜라미$1"], ["^Mealworm( · .+)?$", "밀웜$1"], ["^Dubia( · .+)?$", "듀비아$1"], ["^(.+ · )Feeding$", "$1급여"], ["^(.+ · )Weight$", "$1체중"], ["^(.+ · )Shed$", "$1탈피"], ["^(.+ · )Mating$", "$1메이팅"], ["^(.+ · )Laying$", "$1산란"], ["^(.+ · )Hatching$", "$1해칭"], ["^(.+ · )Note$", "$1메모"], ["^(.+) added$", "$1 추가됨"], ["^Could not load Google sign-in: (.+)$", "Google 로그인을 불러오지 못했습니다: $1"], ["^Could not read the server response\\.$", "서버 응답을 읽지 못했습니다."], ["^(\\d+)d ago$", "$1일 전"], ["^In (\\d+)d$", "$1일 후"], ["^(.+) · My specimen$", "$1 · 내 개체"], ["^(.+) · Primalmorph specimen$", "$1 · 프라이멀모프 개체"], ["^Refused or no response (\\d+) feeds in a row$", "거식·무반응이 $1회 연속"], ["^Weight drop (.+)g → (.+)g$", "체중 감소 $1g → $2g"], ["^Last (.+)g · (\\d+) records$", "최근 $1g · 기록 $2개"], ["^(.+)d · ~(\\d+)mo$", "$1일 · 약 $2개월"], ["^(\\d+)d$", "$1일"], ["^(\\d+) selected$", "$1개 선택"], ["^🖨️ Print \\((\\d+)\\)$", "🖨️ 인쇄 ($1)"], ["^(\\d+) labels$", "$1장"], ["^(\\d+) PNG saved$", "$1장 PNG 저장됨"], ["^PNG failed: (.+)$", "PNG 저장 실패: $1"], ["^🖨️ Printing (\\d+)/(\\d+)$", "🖨️ 인쇄 중 $1/$2"], ["^Opening print · (.+)$", "인쇄 여는 중 · $1"], ["^Size (.+)$", "규격 $1"], ["^Specimen not found: (.+)$", "개체를 찾지 못했습니다: $1"], ["^Select label: (.+)$", "라벨 선택: $1"], ["^Connecting to \\\"(.+)\\\"…$", "$1에 연결 중…"], ["^Nemonic connected · (.*)$", "네모닉 연결됨 · $1"], ["^Print failed \\((.+)\\)$", "인쇄 실패 ($1)"], ["^Nemonic · (.+) · (\\d+) labels$", "네모닉 · $1 · $2장"], ["^Nemonic print complete · (\\d+) labels$", "네모닉 인쇄 완료 · $1장"], ["^Saved printer \\\"(.+)\\\"$", "프린터 저장됨: $1"], ["^\\\"(.+)\\\" is unavailable\\. Power it on and search again\\.$", "$1 연결이 끊어졌습니다. 전원을 켜고 다시 검색하세요."], ["^(\\d+) pores visible · likely male \\(([^)]+)\\) · check spur and bulge$", "천공 $1개 보임 · 수컷 가능성 ($2) · 스퍼와 돌출도 확인하세요"], ["^(\\d+) pores visible · likely male · check spur and bulge$", "천공 $1개 보임 · 수컷 가능성 · 스퍼와 돌출도 확인하세요"], ["^No pores · (.+) — too early\\. Some males show pores late; recheck after growth$", "천공 없음 · $1 — 아직 이릅니다. 일부 수컷은 천공이 늦게 올라오니 자란 뒤 다시 확인하세요"], ["^No pores · (.+?) · (.+?) mature(.*) — likely female \\(rare late developers exist\\)$", "천공 없음 · $1 · $2 성체$3 — 암컷 가능성 (늦게 발달하는 개체도 드묾)"], ["^(\\d+(?:\\.\\d+)?)g underweight$", "$1g 저체중"], ["^Showing (\\d+) of (\\d+)\\. Search to narrow\\.$", "$1 / $2 표시 중. 검색으로 좁혀 보세요."], ["^Sheet (.+)$", "시트 $1"], ["^(.+) · currently (.+)$", "$1 · 현재 $2"], ["^(.+) · (.+) saved$", "$1 · $2 저장됨"], ["^(.+) marked$", "$1개 표시"], ["^Best (.+)s \\(sharpness (.+)\\) · fine-tune with the slider$", "베스트 $1초 (선명도 $2) · 슬라이더로 미세 조정"], ["^Could not read the server response\\. \\((.+)\\)$", "서버 응답을 읽지 못했습니다. ($1)"], ["^(.* · )Hatched (.+)$", "$1해칭 $2"], ["^(.*?)BORN (\\d{4}-\\d{2}-\\d{2})(.*)$", "$1해칭 $2$3"], ["^(\\d{1,2}/\\d{1,2}) Feeding$", "$1 급여"], ["^(\\d{1,2}/\\d{1,2}) Weight$", "$1 체중"], ["^(\\d{1,2}/\\d{1,2}) Shed$", "$1 탈피"], ["^(\\d{1,2}/\\d{1,2}) Mating$", "$1 메이팅"], ["^(\\d{1,2}/\\d{1,2}) Laying$", "$1 산란"], ["^(\\d{1,2}/\\d{1,2}) Hatching$", "$1 해칭"], ["^(\\d{1,2}/\\d{1,2}) Note$", "$1 메모"], ["^(\\d+) specimens · (\\d+) records$", "개체 $1마리 · 기록 $2개"], ["^Available · (.+)$", "분양가능 · $1"], ["^Reserved · (.+)$", "예약진행 · $1"], ["^Sold · (.+)$", "분양완료 · $1"], ["^NFS · (.+)$", "비분양 · $1"], ["^Hold · (.+)$", "보류 · $1"], ["^TBD · (.+)$", "미정 · $1"], ["^Archived · (.+)$", "운영종료 · $1"], ["^Enquire · (.+)$", "문의 · $1"], ["^Unset · (.+)$", "미설정 · $1"], ["^(\\d+×\\d+mm) · Large · (.+)$", "$1 · 라지 · $2"], ["^(\\d+×\\d+mm) · Small · (.+)$", "$1 · 스몰 · $2"], ["^W × H · W × H in mm$", "가로 × 세로 · mm 단위"], ["^(.*) · (\\d+) eggs( · .*)?$", "$1 · $2개$3"], ["^· approved (\\d+) · blocked (\\d+)$", "· 승인 $1 · 차단 $2"], ["^(.*) \\(hatch (.+)\\)$", "$1 (해칭 $2)"], ["^(.+) · Open · next (.+)$", "$1 · 진행 중 · 다음 연락 $2"], ["^(.+) · Waiting · next (.+)$", "$1 · 대기 · 다음 연락 $2"], ["^(.+) · Done · next (.+)$", "$1 · 완료 · 다음 연락 $2"], ["^(.+) · Open$", "$1 · 진행 중"], ["^(.+) · Waiting$", "$1 · 대기"], ["^(.+) · Done$", "$1 · 완료"], ["^(\\d+ × \\d+ mm) · Large · default$", "$1 · 라지 · 기본"], ["^(\\d+ × \\d+ mm) · Small$", "$1 · 스몰"], ["^210 × 297 mm · 24 up$", "210 × 297 mm · 24칸"], ["^W × H mm · mm$", "가로 × 세로 mm"]], "en": []};
  var RAW_RRE = {"ko": [["^Receipt issued to (.+)\\.$", "현금영수증 발행처: <b>$1</b>."], ["^Left blank, the receipt goes to (.+)\\.Auto$", "비우면 <b>$1</b>로 발행됩니다.<span class=\"autotag\">자동</span>"], ["^⚠️ (\\d+) days past the boarding end \\((.+?)\\)\\. The contract extends automatically and an extra fee applies\\.Estimated ₩(.+)₩(.+) × (\\d+) days · final amount confirmed by the crew\\.$", "⚠️ 위탁 종료일($2)을 <b>$1일</b> 넘겼습니다. 계약이 자동으로 연장되고 추가 비용이 발생합니다.<span class=\"fee\">예상 ₩$3</span><span class=\"sub\">₩$4 × $1일 · 최종 금액은 크루가 확인합니다.</span>"], ["^⚠️ (\\d+) days past the boarding end \\((.+?)\\)\\. The contract extends automatically and an extra fee applies\\.+The extra fee is prorated and confirmed by the crew\\.$", "⚠️ 위탁 종료일($2)을 <b>$1일</b> 넘겼습니다. 계약이 자동으로 연장되고 추가 비용이 발생합니다.<span class=\"sub\">추가 비용은 일할 계산되며 크루가 확인합니다.</span>"], ["^Android · install from the APK above\\.$", "Android · 위의 <b>APK</b>로 설치하세요."], ["^iPhone · open the web address below, then add to the home screen\\.$", "iPhone · 아래 <b>웹 주소</b>를 열고 홈 화면에 추가하세요."], ["^On PC, use the web address directly\\.$", "PC에서는 <b>웹 주소</b>를 바로 이용하세요."], ["^Android · install the crew app in step 1\\.$", "Android · <b>1단계</b>에서 크루 앱을 설치하세요."], ["^iPhone · use step 2, then add to the home screen\\.$", "iPhone · <b>2단계</b>로 연 뒤 홈 화면에 추가하세요."], ["^On PC, use the web portal in step 2\\.$", "PC에서는 <b>2단계</b>의 크루 포털을 이용하세요."], ["^📱 Android · download the APK in step 1\\.$", "📱 Android · <b>1단계</b>에서 APK를 다운로드하세요."], ["^🍎 iPhone · use step 2, then add to the home screen\\.$", "🍎 iPhone · <b>2단계</b>로 연 뒤 홈 화면에 추가하세요."], ["^💻 On PC, use the web app in step 2\\.$", "💻 PC에서는 <b>2단계</b>의 웹 앱을 이용하세요."]], "en": []};
  var RAW_INL = {"ko": [["\\bSuperfood\\b", "슈퍼푸드"], ["\\bCricket\\b", "귀뚜라미"], ["\\bMealworm\\b", "밀웜"], ["\\bDubia\\b", "듀비아"], ["\\bRefused\\b", "거식"], ["\\bComplete\\b", "완전"], ["\\bPartial\\b", "부분"], ["\\bIncomplete\\b", "부전"], ["\\bIn progress\\b", "진행 중"], ["\\bFull body\\b", "전신"], ["\\bFertile\\b", "정상"], ["\\bAssisted\\b", "인공"], ["no weight", "체중 미입력"], ["no hatch date", "해칭일 미입력"], [" · flat", " · 평평"], [" · small spur", " · 작은 스퍼"], ["\\bGood\\b", "잘 먹음"], ["\\bFair\\b", "보통"], [" · None\\b", " · 무반응"], ["\\bNone\\b", "무반응"], ["\\bMale\\b", "수컷"], ["\\bFemale\\b", "암컷"], ["\\bUnclassified\\b", "미구분"], ["\\bUnrecorded\\b", "미기록"], ["\\bYes\\b", "했음"], ["\\bNo\\b", "안 함"], ["\\bShed\\b", "탈피"], ["\\bNatural\\b", "자연"], ["\\bSlug\\b", "중지란"], ["\\bMold\\b", "곰팡이"], ["\\bOther\\b", "기타"], ["\\bHatched\\b", "해칭"], ["\\bsemi adult\\b", "아성체"], ["\\bjuvenile\\b", "유체"], ["\\bjuvernile\\b", "유체"], ["\\bhatchling\\b", "해칭"], ["\\badult\\b", "성체"], ["\\bbaby\\b", "베이비"], ["\\bfemale\\b", "암컷"], ["\\bmale\\b", "수컷"], ["\\bunsexed\\b", "미구분"]], "en": [["슈퍼푸드", "Superfood"], ["귀뚜라미", "Cricket"], ["밀웜", "Mealworm"], ["듀비아", "Dubia"], ["잘 먹음", "Good"], ["무반응", "None"], ["거식", "Refused"], ["완전", "Complete"], ["부분", "Partial"], ["부전", "Incomplete"], ["전신", "Full body"], ["자연", "Natural"], ["인공", "Assisted"], ["정상", "Fertile"], ["중지란", "Slug"], ["곰팡이", "Mold"], ["했음", "Yes"], ["진행중", "In progress"], ["안 함", "No"]]};
  var RICH = {"ko": {"My Collection for clients, Crew for approved staff. Android installs from the APK; on iPhone open the web address in Safari and add it to the home screen.": "고객은 <b>내 개체함</b>, 승인된 직원은 <b>크루</b>입니다. Android는 APK로 설치하고, iPhone은 Safari에서 웹 주소를 열어 홈 화면에 추가하세요.", "The related-lineage breeder feature is in preparation. Super Dalmatian genealogy opens soon.": "<b>혈통 연계 브리더 기능</b>을 준비하고 있습니다. 슈퍼달마시안 계보가 곧 열립니다.", "The store is in preparation. Vivariums, supplies, classes, and boarding open soon.": "<b>스토어</b>를 준비하고 있습니다. 비바리움, 용품, 클래스, 호텔링이 곧 열립니다.", "The crew portal has moved.Redirecting.": "크루 포털이 이동했습니다.<br>이동 중입니다.", "Open it and sign in with Google.": "앱을 열고 <b>Google로 로그인</b>하세요.", "No install screen? Open primalmorph-my.apk from Files → Downloads.": "설치 화면이 안 뜨나요? Files → Downloads에서 <b>primalmorph-my.apk</b>를 여세요.", "Open in Safari. (In-app browsers cannot add to the home screen.)": "<b>Safari</b>에서 여세요. (인앱 브라우저에서는 홈 화면에 추가할 수 없습니다.)", "Tap Share.": "<b>공유</b>를 탭하세요.", "Choose Add to Home Screen.": "<b>홈 화면에 추가</b>를 선택하세요.", "💡 Google sign-in required. First access opens after crew approval.": "💡 <b>Google 로그인</b>이 필요합니다. 첫 이용은 <b>크루 승인</b> 후 열립니다.", "Google sign-in required. First access opens after crew approval.": "<b>Google 로그인</b>이 필요합니다. 첫 이용은 <b>크루 승인</b> 후 열립니다.", "If Play Protect warns, choose Install anyway. The app is built in-house.": "Play Protect가 경고하면 <b>그래도 설치</b>를 선택하세요. 자체 제작 앱입니다.", "Sign in with your name and PIN. Approved crew only.": "<b>이름과 PIN</b>으로 로그인하세요. 승인된 크루만 이용할 수 있습니다.", "Allow Bluetooth when printing labels — Nemonic direct print appears in the app only.": "라벨을 인쇄할 때 Bluetooth를 허용하세요 — <b>네모닉 직접 출력</b>은 앱에서만 나타납니다.", "No install screen? Open primalmorph-crew.apk from Files → Downloads.": "설치 화면이 안 뜨나요? Files → Downloads에서 <b>primalmorph-crew.apk</b>를 여세요.", "Crew accounts are registered and approved in staff rights. Ask the director if your PIN is lost.": "크루 계정은 <b>직원권한 명단</b>에서 등록·승인합니다. PIN을 잊었다면 대표님께 문의하세요.", "Open in Safari. (In-app browsers cannot add to the home screen.) ": "<b>Safari</b>에서 여세요. (인앱 브라우저에서는 홈 화면에 추가할 수 없습니다.)", "The Seminarium will review it. Urgent?010-8103-6240": "세미나리움이 확인한 뒤 연락드립니다. 급한 문의는 010-8103-6240", "Select →": "선택 →", "Take this specimenChoose a payment method": "이 개체로 결정<span class=\"sub\">결제 방법을 선택해 주세요</span>", "Recommend anotherTell us what you are looking for": "다른 개체 추천<span class=\"sub\">찾는 조건을 알려 주세요</span>", "HoldDecide later": "보류<span class=\"sub\">상담 후 결정</span>", "Pay on visitWe will call to arrange a time": "방문 결제<span class=\"sub\">전화로 시간을 안내합니다</span>", "Bank transferAccount details, with cash receipt": "계좌이체<span class=\"sub\">계좌 안내 · 현금영수증 발행</span>", "Pay with FeedleWe will send a Feedle link by email": "피들 결제<span class=\"sub\">이메일로 피들 링크를 보내드립니다</span>", "VisitDaily 10:00–21:00 · at the Seminarium": "방문<span class=\"sub\">매일 10:00–21:00 · 세미나리움에서</span>", "Pick-drop (extra fee)We will call to arrange": "픽드롭 (별도 비용)<span class=\"sub\">전화로 일정을 안내합니다</span>", "Phone or receipt card Defaults to your phone": "전화번호 또는 영수증 카드 <span class=\"opt\">비우면 연락처 번호</span>", "Feedle ↗": "피들 ↗", "Instagram ↗": "인스타그램 ↗", "Call 010-8103-6240 ↗": "010-8103-6240 전화 ↗", "Open the crew portal as an app. Choose ‘Add to Home Screen’.": "크루 포털을 앱으로 열 수 있습니다. <span class=\"how\" id=\"installHow\">‘홈 화면에 추가’를 선택하세요.</span>", "Hatch at 25℃ · 60 ± 5 days. Warn after 70, overdue after 90.": "해칭 기준 25℃ · <b>60 ± 5일</b>. 70일이 넘으면 경고, 90일이 넘으면 계류로 봅니다.", "Enter specimen and price for a prefill link.": "개체와 가격을 넣어 <b>사전입력 링크</b>를 만드세요.", "Then file the wildlife transfer report.": "이어서 <b>양도·양수 신고</b>를 접수합니다.", "Sign in → Civil application → Designated wildlife transfer report (CITES for CITES species).": "로그인 → 민원신청 → <b>지정관리 야생동물 양도·양수 신고</b> (CITES 종은 CITES 신고).", "About 7 days. The certificate is issued once — save it at once.": "약 7일 걸립니다. <b>확인서는 한 번만 발급</b>되니 바로 저장하세요.", "Pure pale baby: ₩6.5m — public medians do not reflect the high end.": "순수 페일 베이비: <b>₩6.5m</b> — 공개 중앙값은 하이엔드를 반영하지 않습니다.", "MorphMarket: KGB $5,000 · Ink Spot $3,500 (+$50 shipping) · Winchester Son $1,500.": "MorphMarket: KGB <b>$5,000</b> · Ink Spot <b>$3,500</b> (+$50 배송) · Winchester Son <b>$1,500</b>.", "Same name updates the record. Suspended blocks at once.": "같은 이름이면 기존 기록을 수정합니다. <b>정지</b>로 바꾸면 즉시 차단됩니다.", "✅ Approve opens the client’s collection. Hold returns to pending; Block stops access. Every change is logged under your crew name.": "✅ <b>승인</b>하면 고객의 개체함이 열립니다. <b>보류</b>는 대기로 되돌리고, <b>차단</b>은 이용을 멈춥니다. 모든 변경은 크루 이름으로 기록됩니다.", "🔒 Only linked Primalmorph specimens and specimens the client shared. Private specimens never appear here.": "🔒 <b>연결된 프라이멀모프 개체</b>와 고객이 <b>공유한</b> 개체만 보입니다. 비공개 개체는 여기에 나타나지 않습니다.", "Photo pending Ask the Seminariumfor a current photo.": "사진 준비 중<span>현재 사진은 세미나리움에<br>문의해 주세요.</span>", "Ask the Seminariumfor a current photo.": "현재 사진은 세미나리움에 문의해 주세요.", "Records stay with your Google account.": "<b>내 Google 계정</b>에만 기록이 보관됩니다.", "Sign-in uses a Google ID token. No password reaches the Seminarium.": "로그인은 Google <b>ID 토큰</b>으로 확인합니다. 세미나리움은 비밀번호를 받지 않습니다.", "Access opens after crew approval. Leave your details.": "열리려면 <b>크루 승인</b>이 필요합니다. 아래 정보를 남겨 주세요.", "No specimens yet. Link a Primalmorph specimen code or register your own.": "<b>아직 담긴 개체가 없습니다.</b> 프라이멀모프 <b>개체 코드</b>로 담거나, 직접 키우는 개체는 새로 등록해 주세요.", "Laying window 21–45 days after mating; hatch 60 days after laying (55–75 at 25℃). Records stay private unless crew sharing is on.": "산란 예정창 <b>21~45일</b> 후, 산란 후 <b>60일</b> (25℃ 기준 55~75일)에 해칭 예정입니다. 기록은 크루 공유를 켜지 않는 한 나만 볼 수 있습니다.", "· Records sit with your Google account. No other client sees them.": "· 기록은 <b>내 Google 계정</b>에만 보관되며, 다른 고객은 볼 수 없습니다.", "· Private specimens stay private. Crew sharing is opt-in, for consult and boarding.": "· 비공개 개체는 <b>비공개</b>로 유지됩니다. 크루 공유는 상담·호텔링을 위해 직접 켤 때만 열립니다.", "· A linked Primalmorph specimen is shared by default. You can turn it off.": "· 연동된 프라이멀모프 개체는 <b>기본 공유</b>입니다. 직접 끌 수 있습니다.", "· Signing out clears the token on this device.": "· 로그아웃하면 이 기기의 토큰이 지워집니다.", "Google sign-in is not connected. The layout can be previewed. To enable sign-in, add an OAuth client ID to config.js.": "Google 로그인 연결 전입니다. 화면은 미리보기로 둘러볼 수 있습니다. 로그인을 열려면 <code>config.js</code>에 OAuth 클라이언트 ID를 넣어 주세요.", "Approved by the crew? Tap Check approval.Contact 010-8103-6240": "크루 승인이 완료되었나요? <b>승인 확인</b>을 눌러 주세요.<br>연락처 <a href=\"tel:01081036240\" style=\"font-weight:800;color:var(--gray-900);border-bottom:1px solid var(--line)\">010-8103-6240</a>", "No active breeding.Record mating for a laying window, laying for a hatch D-day.": "<b>진행 중인 번식이 없습니다.</b> 기록하면 <b>메이팅</b>은 산란 예정창을, <b>산란</b>은 해칭 D-day를 보여 줍니다.", "Register your own specimen. Private by default; share with crew when needed.": "직접 키우는 <b>내 개체</b>를 등록하세요. <b>비공개</b>가 기본이며, 필요할 때 크루와 공유하세요.", "PRIMAL MORPH · THE SEMINARIUM · 010-8103-6240Collection · records are stored with your account. Specimen QR · Consult": "<b>PRIMAL MORPH · THE SEMINARIUM</b> · <a href=\"tel:01081036240\">010-8103-6240</a><br>내 개체함 · 기록은 내 계정에 보관됩니다. <a href=\"../g/\">개체 QR</a> · <a href=\"../consult/\">상담</a>"}, "en": {}};
  var KEY = {"ko": {"pref-open": "담당자 추천", "crew-open": "진행 중", "src-collection": "보유", "legacy-privacy": "개인정보처리방침", "resp-group": "응답"}, "en": {"pref-open": "Open", "crew-open": "Open", "src-collection": "Collection", "legacy-privacy": "Privacy", "resp-group": "Response"}};
  var CTX = {"ko": [[".card-foot .src", "Hatch", "해칭"], [".card-foot .src", "Collection", "보유"], [".lbl-prev-cap", "labels", "장"], [".chip[data-val]", "__DATAVAL__", ""], [".c-chip-btn[data-val]", "__DATAVAL__", ""], ["#cEgg", "Good", "상"], ["#cEgg", "Mid", "중"], ["#cEgg", "Low", "하"], ["#hClutch", "None", "연결 안 함"], ["#spurRow", "Unseen", "안 보임"], [".gcard .tag", "Unseen", "미확인"]], "en": []};

  var LS_KEY = 'pm_lang';
  var RE = {}, RRE = {}, INL = {};
  function compile(map, flags) {
    var out = {};
    for (var lg in map) {
      out[lg] = map[lg].map(function (x) {
        var src = x[0], rep = x[1];
        try { return [new RegExp(src, flags), rep]; }
        catch (e) { return [null, rep]; }
      }).filter(function (x) { return x[0]; });
    }
    return out;
  }
  RE = compile(RAW_RE, '');
  RRE = compile(RAW_RRE, '');
  INL = compile(RAW_INL, 'g');

  var lang = 'en';
  var applying = false;
  var richMap = new WeakMap();
  var richEls = [];
  var textState = new WeakMap();
  var attrState = new WeakMap();
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1 };
  var BLOCK = { DIV: 1, P: 1, LI: 1, UL: 1, OL: 1, SECTION: 1, ARTICLE: 1, HEADER: 1, FOOTER: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1, TABLE: 1, FORM: 1, NAV: 1, DL: 1, MAIN: 1, BUTTON: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1 };
  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];

  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }

  function onePass(key, lg) {
    var dict = D[lg] || {};
    if (has(dict, key)) return dict[key];
    var rules = RE[lg] || [], i;
    for (i = 0; i < rules.length; i++) {
      if (rules[i][0].test(key)) return key.replace(rules[i][0], rules[i][1]);
    }
    var inl = INL[lg] || [], cur = key, changed = false;
    for (i = 0; i < inl.length; i++) {
      var n = cur.replace(inl[i][0], inl[i][1]);
      if (n !== cur) { cur = n; changed = true; }
    }
    return changed ? cur : null;
  }

  function translateCore(key, lg) {
    var cur = onePass(key, lg);
    if (cur === null) return null;
    for (var d = 0; d < 3; d++) {
      var nxt = onePass(cur, lg);
      if (nxt === null || nxt === cur) break;
      cur = nxt;
    }
    return cur;
  }

  function keyedLookup(el, lg) {
    if (!el || !el.closest) return null;
    var kEl = el.closest('[data-pm-key]');
    if (!kEl || kEl !== el) return null;
    var name = kEl.getAttribute('data-pm-key');
    var table = KEY[lg] || {};
    return has(table, name) ? table[name] : null;
  }

  function ctxLookup(key, lg, el) {
    var ctx = CTX[lg] || [];
    if (!el || !el.closest) return null;
    for (var i = 0; i < ctx.length; i++) {
      var e = ctx[i];
      var host = el.closest(e[0]);
      if (!host) continue;
      if (e[1] === '__DATAVAL__') {
        if (lg === 'ko') {
          var dv = host.getAttribute('data-val');
          if (dv && /[\uac00-\ud7a3]/.test(dv)) return dv;
        }
        continue;
      }
      if (key === e[1]) return e[2];
    }
    return null;
  }

  function translateWithCtx(raw, lg, el) {
    if (raw == null) return null;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!m) return null;
    var core = m[2];
    if (!core) return null;
    var key = norm(core);
    if (!key) return null;
    var out = keyedLookup(el, lg);
    if (out === null) out = ctxLookup(key, lg, el);
    if (out === null) out = translateCore(key, lg);
    if (out === null) return null;
    return m[1] + out + m[3];
  }

  /* ---------------- text nodes ---------------- */
  function shouldSkip(parent) {
    if (!parent || !parent.closest) return false;
    if (parent.closest('.pm-lang')) return true;
    if (parent.closest('[data-pm-lang]')) return true;
    if (parent.closest('[translate="no"],[data-pm-skip]')) return true;
    return !!parent.closest('script,style,noscript,svg,canvas,textarea');
  }

  function procText(node) {
    var cur = node.nodeValue;
    if (!cur || !/\S/.test(cur)) return;
    var parent = node.parentElement;
    if (shouldSkip(parent)) return;
    var st = textState.get(node);
    if (!st) { st = { orig: cur, out: cur }; textState.set(node, st); }
    else if (cur !== st.out) { st.orig = cur; }
    var res = translateWithCtx(st.orig, lang, parent);
    var out = res === null ? st.orig : res;
    if (out !== cur) node.nodeValue = out;
    st.out = out;
  }

  /* ---------------- attributes ---------------- */
  function translateAttr(raw, lg, el, attr) {
    if (raw == null) return null;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    if (!m) return null;
    var core = m[2];
    if (!core) return null;
    var key = norm(core);
    if (!key) return null;
    var out = null;
    if ((attr === 'aria-label' || attr === 'title') && el && el.hasAttribute('data-pm-key')) {
      var table = KEY[lg] || {};
      var name = el.getAttribute('data-pm-key');
      if (has(table, name)) out = table[name];
    }
    if (out === null) out = ctxLookup(key, lg, el);
    if (out === null) out = translateCore(key, lg);
    if (out === null) return null;
    return m[1] + out + m[3];
  }

  function procOneAttr(el, attr) {
    var cur;
    try { cur = el.getAttribute(attr); } catch (e) { return; }
    if (cur == null || cur === '') return;
    if (!/[A-Za-z\uac00-\ud7a3]/.test(cur)) return;
    var st = attrState.get(el);
    if (!st) { st = {}; attrState.set(el, st); }
    var rec = st[attr];
    if (!rec) { rec = { orig: cur, out: cur }; st[attr] = rec; }
    else if (cur !== rec.out) { rec.orig = cur; }
    var out = translateAttr(rec.orig, lang, el, attr);
    if (out === null) out = rec.orig;
    if (out !== cur) { try { el.setAttribute(attr, out); } catch (e) {} }
    rec.out = out;
  }

  function procAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      if (el.hasAttribute && el.hasAttribute(ATTRS[i])) procOneAttr(el, ATTRS[i]);
    }
  }

  /* ---------------- rich (inline markup) sentences ---------------- */
  function dropRich(el) {
    richMap.delete(el);
    if (el.hasAttribute && el.hasAttribute('data-pm-lang')) el.removeAttribute('data-pm-lang');
  }

  function tryRich(el) {
    var tag = el.tagName;
    if (tag === 'HTML' || tag === 'HEAD' || tag === 'BODY' || tag === 'SVG') return false;
    var txt = norm(el.textContent || '');
    if (!txt || txt.length > 420) return false;
    var dict = RICH[lang] || {};
    var html = null;
    if (has(dict, txt)) html = dict[txt];
    else {
      var rules = RRE[lang] || [];
      for (var i = 0; i < rules.length; i++) {
        if (rules[i][0].test(txt)) { html = txt.replace(rules[i][0], rules[i][1]); break; }
      }
    }
    if (html === null) return false;
    if (el.querySelector && el.querySelector('[id]')) return false;
    for (var c = el.firstElementChild; c; c = c.nextElementSibling) {
      if (BLOCK[c.tagName]) return false;
    }
    var rec = richMap.get(el);
    if (rec) {
      rec.out = html;
    } else {
      rec = { orig: el.innerHTML, out: html };
      richMap.set(el, rec);
      richEls.push(el);
    }
    try { el.innerHTML = html; } catch (e) { return false; }
    el.setAttribute('data-pm-lang', lang);
    return true;
  }

  function restoreRich() {
    for (var i = 0; i < richEls.length; i++) {
      var el = richEls[i];
      if (!el || !el.isConnected) continue;
      var rec = richMap.get(el);
      if (rec && el.innerHTML !== rec.orig) { try { el.innerHTML = rec.orig; } catch (e) {} }
      if (el.hasAttribute('data-pm-lang')) el.removeAttribute('data-pm-lang');
    }
    richEls = [];
  }

  /* ---------------- walk ---------------- */
  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) { procText(node); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName;
    if (SKIP[tag] === 1) return;
    if (tag === 'TITLE') { // head title
      if (node.firstChild) procText(node.firstChild);
      return;
    }
    if (tag === 'TEXTAREA') { procAttrs(node); return; }
    var cls = node.className;
    if (typeof cls === 'string' && cls.indexOf('pm-lang') !== -1) return;
    if (tryRich(node)) return;
    procAttrs(node);
    var child = node.firstChild;
    while (child) {
      var next = child.nextSibling;
      if (child.nodeType === 1) walk(child);
      else if (child.nodeType === 3) procText(child);
      child = next;
    }
  }

  /* ---------------- observer ---------------- */
  var observer = null;
  function handleMutations(muts) {
    var nodes = [], attrJobs = [];
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === 'childList') {
        var t = m.target;
        if (t && t.nodeType === 1 && t.getAttribute && t.getAttribute('data-pm-lang') === lang) {
          var rrec = richMap.get(t);
          if (rrec && t.innerHTML === rrec.out) continue; // our own replacement, untouched
          // page script re-rendered this element — forget the old rich state
          dropRich(t);
          richEls = richEls.filter(function (x) { return x !== t; });
        } else if (t && t.nodeType === 1 && richMap.has(t) && !t.hasAttribute('data-pm-lang')) {
          dropRich(t);
          richEls = richEls.filter(function (x) { return x !== t; });
        }
        if (t && t.nodeType === 1 && t.closest && t.closest('.pm-lang')) continue;
        for (var a = 0; a < m.addedNodes.length; a++) nodes.push(m.addedNodes[a]);
      } else if (m.type === 'characterData') {
        nodes.push(m.target);
      } else if (m.type === 'attributes') {
        attrJobs.push([m.target, m.attributeName]);
      }
    }
    if (!nodes.length && !attrJobs.length) return;
    if (applying) return;
    applying = true;
    try {
      // elements whose innerHTML was replaced by page script: allow rich-sentence rules on them
      for (var ti = 0; ti < muts.length; ti++) {
        var mt = muts[ti];
        if (mt.type !== 'childList') continue;
        var tgt = mt.target;
        if (!tgt || tgt.nodeType !== 1 || !tgt.isConnected) continue;
        if (SKIP[tgt.tagName] === 1) continue;
        if (tgt.closest && tgt.closest('.pm-lang')) continue;
        if (tgt.getAttribute('data-pm-lang') === lang) continue;
        tryRich(tgt);
      }
      for (var n = 0; n < nodes.length; n++) {
        var nd = nodes[n];
        if (!nd.isConnected) continue;
        if (nd.nodeType === 3) procText(nd);
        else if (nd.nodeType === 1) {
          if (nd.closest && nd.closest('[data-pm-lang]')) continue;
          walk(nd);
        }
      }
      for (var q = 0; q < attrJobs.length; q++) {
        var el = attrJobs[q][0], at = attrJobs[q][1];
        if (el && el.isConnected && el.getAttribute && el.getAttribute('data-pm-lang') === lang) continue;
        if (el && el.closest && el.closest('.pm-lang')) continue;
        if (el && el.hasAttribute && el.hasAttribute(at)) procOneAttr(el, at);
      }
    } finally {
      applying = false;
    }
  }

  function startObserver() {
    if (observer || typeof MutationObserver === 'undefined') return;
    observer = new MutationObserver(handleMutations);
    observer.observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }

  /* ---------------- switch UI ---------------- */
  var STYLE = ''
    + '.pm-lang{display:inline-flex;align-items:center;flex:none;gap:0;padding:2px;border-radius:999px;'
    + 'border:1px solid rgba(243,235,216,.28);background:rgba(8,13,10,.62);'
    + '-webkit-backdrop-filter:blur(12px) saturate(130%);backdrop-filter:blur(12px) saturate(130%);'
    + 'box-shadow:0 8px 20px -14px rgba(0,0,0,.7),inset 0 1px 0 rgba(243,235,216,.08);'
    + 'line-height:1;vertical-align:middle;user-select:none;-webkit-user-select:none;margin-left:2px}'
    + '.pm-lang button{appearance:none;-webkit-appearance:none;border:0;background:transparent;cursor:pointer;'
    + 'padding:6px 9px;border-radius:999px;min-width:30px;min-height:24px;'
    + 'font-family:"Cormorant Garamond","Noto Serif KR",Georgia,serif;'
    + 'font-size:11px;font-weight:700;letter-spacing:.14em;color:rgba(243,235,216,.62);'
    + 'transition:color .18s ease,background .18s ease}'
    + '.pm-lang button:hover{color:#F3EBD8}'
    + '.pm-lang button[aria-pressed="true"]{background:linear-gradient(158deg,#F0A559,#D67C2C);color:#17100A}'
    + '.pm-lang-sep{width:1px;height:11px;background:rgba(243,235,216,.2)}'
    + '.pm-lang--hero{margin-left:auto}'
    + '.pm-lang--login{display:flex;width:max-content;margin:16px auto 0}'
    + '.pm-lang--fixed{position:fixed;top:14px;right:14px;z-index:150;margin:0;'
    + 'background:rgba(8,13,10,.86);border-color:rgba(243,235,216,.4)}'
    + '@media (max-width:480px){.pm-lang{padding:1px}'
    + '.pm-lang button{padding:5px 7px;min-width:24px;font-size:10px;letter-spacing:.08em}'
    + '.pm-lang-sep{height:9px}'
    + '.p-crew .head-in{gap:8px}'
    + '.p-crew .head-in .pm-lang{margin-left:-2px}'
    + '.p-my .head-actions{gap:6px}'
    + '}'
    + '@media (max-width:380px){.p-crew .who .role{display:none}.p-crew .brand .bdiv{display:none}}';

  function injectStyle() {
    if (document.getElementById('pm-lang-style')) return;
    var s = document.createElement('style');
    s.id = 'pm-lang-style';
    s.textContent = STYLE;
    (document.head || document.documentElement).appendChild(s);
  }

  function makeSwitch(extraCls) {
    var el = document.createElement('div');
    el.className = 'pm-lang' + (extraCls ? ' ' + extraCls : '');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', 'Language / \uc5b8\uc5b4');
    el.setAttribute('translate', 'no');
    el.innerHTML = '<button type="button" data-pm-lang="ko" lang="ko" aria-pressed="false">KO</button>'
      + '<span class="pm-lang-sep" aria-hidden="true"></span>'
      + '<button type="button" data-pm-lang="en" lang="en" aria-pressed="false">EN</button>';
    el.addEventListener('click', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('button[data-pm-lang]') : null;
      if (!b) return;
      var next = b.getAttribute('data-pm-lang');
      if (next !== lang) setLang(next, true);
    });
    return el;
  }

  function updateSwitchState() {
    var all = document.querySelectorAll('.pm-lang button[data-pm-lang]');
    for (var i = 0; i < all.length; i++) {
      all[i].setAttribute('aria-pressed', all[i].getAttribute('data-pm-lang') === lang ? 'true' : 'false');
    }
  }

  function injectSwitch() {
    if (document.querySelector('.pm-lang')) { updateSwitchState(); return; }
    var added = false;
    var login = document.querySelector('.login-card');
    if (login) { login.appendChild(makeSwitch('pm-lang--login')); added = true; }
    var sels = ['.head-actions', '.pl-head', '.sh-in', '.head-in', '.site-head .head-inner', '.my-head .wrap', 'header.hd', 'header .wrap', 'header'];
    var target = null;
    for (var i = 0; i < sels.length; i++) {
      var el = document.querySelector(sels[i]);
      if (el && !el.closest('.login-card')) { target = el; break; }
    }
    if (target) { target.appendChild(makeSwitch('')); added = true; }
    else if (document.querySelector('.hero .brand')) { document.querySelector('.hero .brand').appendChild(makeSwitch('pm-lang--hero')); added = true; }
    else if (document.body) { document.body.appendChild(makeSwitch('pm-lang--fixed')); added = true; }
    updateSwitchState();
  }

  /* ---------------- language state ---------------- */
  function readQueryLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'ko' || q === 'en') return q;
    } catch (e) {}
    return null;
  }

  function detectLang() {
    var q = readQueryLang();
    if (q) return q;
    try { var s = localStorage.getItem(LS_KEY); if (s === 'ko' || s === 'en') return s; } catch (e) {}
    try {
      var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
      for (var i = 0; i < langs.length; i++) {
        if (/^ko/i.test(langs[i])) return 'ko';
        if (/^en/i.test(langs[i])) return 'en';
      }
    } catch (e) {}
    return 'en';
  }

  function syncUrl(next) {
    try {
      var u = new URL(location.href);
      if (u.searchParams.get('lang') !== next) {
        u.searchParams.set('lang', next);
        history.replaceState(null, '', u.pathname + '?' + u.searchParams.toString() + u.hash);
      }
    } catch (e) {}
  }

  function applyAll() {
    applying = true;
    try { walk(document.documentElement); } finally { applying = false; }
  }

  function setLang(next, persist) {
    if (next !== 'ko' && next !== 'en') return;
    lang = next;
    if (persist !== false) {
      try { localStorage.setItem(LS_KEY, lang); } catch (e) {}
      syncUrl(lang);
    }
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';
    applying = true;
    try {
      restoreRich();
      walk(document.documentElement);
    } finally { applying = false; }
    updateSwitchState();
    try { document.dispatchEvent(new CustomEvent('pm:lang', { detail: { lang: lang } })); } catch (e) {}
  }

  function init() {
    var q = readQueryLang();
    lang = detectLang();
    if (q) { try { localStorage.setItem(LS_KEY, lang); } catch (e) {} }
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';
    injectStyle();
    injectSwitch();
    applying = true;
    try { walk(document.documentElement); } finally { applying = false; }
    updateSwitchState();
    startObserver();
    // re-mount switch if the page header is rendered later (e.g. after sign-in)
    if (typeof MutationObserver !== 'undefined' && !document.querySelector('.pm-lang')) {
      var tid = setInterval(function () {
        if (document.querySelector('.pm-lang')) { clearInterval(tid); return; }
        injectSwitch();
      }, 700);
      setTimeout(function () { clearInterval(tid); }, 4000);
    }
  }

  window.PM_I18N = {
    get: function () { return lang; },
    set: function (next) { setLang(next, true); },
    t: function (s) { return translateCore(norm(s), lang) || s; },
    refresh: applyAll,
    dict: D
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
