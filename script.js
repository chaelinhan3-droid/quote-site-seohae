// --- 1. 데이터 준비 ---
const quotes = [
    { text: "어떤 불운 속에서도 너는 미치도록 환했고", author: "허연", source: "『오십 미터』" },
    { text: "깨진 음표 같은 게 쏟아져 내렸다.", author: "허연", source: "『작약과 공터』" },
    { text: "너의 가지 끝을 어루만지다가 어느새 나는 네 심장 속으로 들어가 영원히 죽지 않는 태풍의 눈이 되고 싶다.", author: "최승자", source: "『이 시대의 사랑』" },
    { text: "내 청춘의 영원한 트라이앵글", author: "최승자", source: "『이 시대의 사랑』" },
    { text: "시나브로 화석으로 굳어가고 우리의 시간은 화석으로 발굴되지 않을 것이다.", author: "김근", source: "『당신이 어두운 세수를 할 때』" },
    { text: "오늘만 영원하다.", author: "김근", source: "『당신이 어두운 세수를 할 때』" },
    { text: "튕긴다, 무너질 것이 남아 있다는 것은 얼마나 즐거운가.", author: "기형도", source: "『입 속의 검은 잎』" },
    { text: "올해는 무얼 심으시겠어요?", author: "기형도", source: "『입 속의 검은 잎』" },
    { text: "우리는 모두가 위대한 혼자였다. 살아 있으라, 누구든 살아 있으라.", author: "기형도", source: "『입 속의 검은 잎』" },
    { text: "우리는 저마다의 거리를 간직하고 있었을 뿐이다.", author: "이제니", source: "『왜냐하면 우리는 우리를 모르고』" },
    { text: "눈물 다음에 너울이 있어 너울 너머로 노을이 진다.", author: "이제니", source: "『왜냐하면 우리는 우리를 모르고』" },
    { text: "너의 표정을 읽었을 땐.", author: "이제니", source: "『왜냐하면 우리는 우리를 모르고』" },
    { text: "우리는 우리만의 눈동자를 가지고 있다.", author: "이제니", source: "『왜냐하면 우리는 우리를 모르고』" },
    { text: "세상은 참 시보다 허술했다", author: "허연", source: "『나쁜 소년이 서 있다』" },
    { text: "처음 당신이 내 곁에 누운 날을 그게 당신이 내 눈에 누운 날 같아서", author: "김경주", source: "『시차의 눈을 달랜다』" },
    { text: "방 안에 누워 그대가 내 머리칼들을 쓸어내려 주면 손가락 사이로 파도 소리가 난다.", author: "김경주", source: "『시차의 눈을 달랜다』" },
    { text: "먼저 자고 있어 곁이니까", author: "김경주", source: "『시차의 눈을 달랜다』" },
    { text: "내 눈에 보내는 타전이었다.", author: "김경주", source: "『시차의 눈을 달랜다』" },
    { text: "내일에는 설백만이 남기를", author: "문태준", source: "『아침은 생각한다』" },
    { text: "오늘 우리는 삶의 계곡에서 듣는다.", author: "문태준", source: "『아침은 생각한다』" },
    { text: "나도 함께 한데에 있다.", author: "문태준", source: "『아침은 생각한다』" },
    { text: "이 흰 울음을 잊지 말자", author: "문태준", source: "『아침은 생각한다』" },
    { text: "내가 나를 찾는 술래였던 시간을 모두 돌려줄게", author: "진은영", source: "『나는 오래된 거리처럼 너를 사랑하고』" },
    { text: "그건 너무 아름다워 깨어져야만 안심이 되는 유리잔 같았지", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "아름다운 일들을 공들여 겪으니", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "깊이는 자주 무너졌지 아름다운 것 앞에서", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "깊숙이 흐려져본 사람만이 아름다운 입체를 가질 수 있다고", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "본인이 아니어도 괜찮습니다", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "기억해. 눈동자가 얼굴보다 커지던 세계를", author: "이혜미", source: "『빛의 자격을 얻어』" },
    { text: "당신은 어떤 사람이에요?", author: "박상수", source: "『너를 혼잣말로 두지 않을게』" },
    { text: "눈을 감고 가다 보면 어디든 끝내 도착할 수 있을 거라 믿었어요", author: "박상수", source: "『너를 혼잣말로 두지 않을게』" },
    { text: "여기 남기로 선택해서 너의 목소리는 이야기가 된 거야", author: "박상수", source: "『너를 혼잣말로 두지 않을게』" },
    { text: "내가 너의 목소리에 덧댈게 너를 절대 혼잣말로 두지는 않을게", author: "박상수", source: "『너를 혼잣몰로 두지 않을게』" },
    { text: "다음 날에는, 한 번 더, 첫사랑이기를, 그렇게 되뇌면서", author: "구현우", source: "『나의 9월은 너의 3월』" },
    { text: "샤라랑 샤라랑", author: "박상수", source: "『숙녀의 기분』" },
    { text: "낭만적 미스테리예요", author: "박상수", source: "『숙녀의 기분』" },
    { text: "난 유일의 목소리를 가졌고", author: "박상수", source: "『숙녀의 기분』" },
    { text: "어리광 좋아해요", author: "박상수", source: "『숙녀의 기분』" },
    { text: "그 사이에 잠깐 당신", author: "박상수", source: "『후르츠 캔디 버스』" },
    { text: "내 입술 밖으로 잠시 불러보는데", author: "박상수", source: "『후르츠 캔디 버스』" },
    { text: "오래전에 알았던 당신과 나", author: "박상수", source: "『후르츠 캔디 버스』" },
    { text: "너의 편지를 읽고 있으면 몸이 달아올랐다", author: "박상수", source: "『후르츠 캔디 버스』" },
    { text: "이내 잠들어버리는 것만이 아름답다고 믿는 우리를", author: "박상수", source: "『후르츠 캔디 버스』" },
    { text: "나는 역을 떠났다 다음 역을 향하여", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
    { text: "시작 없어 끝 없던 다정한 사람아", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
    { text: "익은 속살에 어린 단맛은 꿈을 꾼다", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
    { text: "빙하기 한가운데에 꿈꾸는 여름이 잇속으로 들어왔다", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
    { text: "어제 나는 너의 마음에 다녀왔다", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
    { text: "우리의 몸은 추상화가 아니었다", author: "허수경", source: "『누구도 기억하지 않는 역에서』" },
];

// --- 2. 변수 및 DOM 요소 연결 ---
const NOTE_STORAGE_KEY = "seohaeLoveNote";

const quoteText = document.getElementById("quoteText");
const quoteMeta = document.getElementById("quoteMeta");
const newQuoteBtn = document.getElementById("newQuoteBtn");

const toggleThemeBtn = document.getElementById("toggleTheme");
const authorFilter = document.getElementById("authorFilter");

const saveNoteBtn = document.getElementById("saveNote");
const shareBtn = document.getElementById("shareBtn");
const loveNoteTextarea = document.getElementById("loveNote");


// --- 3. 핵심 기능 함수 ---

// [기능 1] 작가 필터 목록 자동으로 채우기
function populateAuthorFilter() {
    // 중복 제거하여 작가 이름만 추출
    const authors = [...new Set(quotes.map(q => q.author))];
    
    authors.forEach(author => {
        const option = document.createElement("option");
        option.value = author;
        option.textContent = author;
        authorFilter.appendChild(option);
    });
}

// [기능 2] 랜덤 문장 표시 (필터 적용)
function showRandomQuote() {
    // 선택된 작가 확인
    const selectedAuthor = authorFilter.value;
    
    // 'all'이면 전체에서, 아니면 해당 작가 문장 중에서 필터링
    let filteredQuotes = quotes;
    if (selectedAuthor !== "all") {
        filteredQuotes = quotes.filter(q => q.author === selectedAuthor);
    }

    // 랜덤 선택
    const randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    const q = filteredQuotes[randomIndex];

    // 화면 표시
    quoteText.innerText = q.text;
    quoteMeta.innerText = `${q.author} • ${q.source}`;
}

// [기능 3] 다크모드 토글
function toggleTheme() {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    toggleThemeBtn.innerText = isDark ? "☀️" : "🌙";
}

// [기능 4] 문장 복사하기
function copyQuote() {
    const textToCopy = `${quoteText.innerText}\n- ${quoteMeta.innerText}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
        // 버튼 텍스트 잠시 변경해서 피드백 주기
        const originalText = shareBtn.innerText;
        shareBtn.innerText = "복사 완료! ✅";
        setTimeout(() => {
            shareBtn.innerText = originalText;
        }, 2000);
    }).catch(err => {
        alert("복사에 실패했어요 ㅠㅠ");
    });
}

// [기능 5] 메모 저장
function saveNote() {
    const noteContent = loveNoteTextarea.value;
    localStorage.setItem(NOTE_STORAGE_KEY, noteContent);
    alert("소중한 메모가 저장되었어요! 💖");
}

// [기능 6] 메모 불러오기
function loadNote() {
    const savedNote = localStorage.getItem(NOTE_STORAGE_KEY);
    if (savedNote) {
        loveNoteTextarea.value = savedNote;
    }
}


// --- 4. 실행 및 이벤트 리스너 ---

// 초기 실행
populateAuthorFilter(); // 작가 목록 만들기
showRandomQuote();      // 첫 문장 보여주기
loadNote();             // 저장된 메모 불러오기

// 클릭/변경 이벤트 연결
newQuoteBtn.addEventListener("click", showRandomQuote);
toggleThemeBtn.addEventListener("click", toggleTheme);
authorFilter.addEventListener("change", showRandomQuote); // 작가 바꾸면 바로 문장 교체
saveNoteBtn.addEventListener("click", saveNote);
shareBtn.addEventListener("click", copyQuote);