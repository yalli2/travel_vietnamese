var VAMOS = window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 1. 베트남어 세계로 ===== */
VAMOS.chapters.push({
  id: 'intro', part: 'about', no: 1, emoji: '🌎',
  ko: '베트남어 세계로', es: 'Thế giới tiếng Việt', en: 'Introduction',
  widget: 'world',
  scene: '인천공항 출국 게이트 앞입니다. 하노이행 비행기에 오르기 전, 북부·중부·남부로 길게 뻗은 베트남의 여행지를 둘러보고 첫인사로 여행의 문을 열어 봅시다.',
  goals: ['베트남의 대표 여행지를 북부·중부·남부로 나눠 말할 수 있다', '상대에 따라 호칭(anh·chị·em·bạn)이 달라진다는 것을 이해한다', '자기소개 첫 문장을 말할 수 있다'],
  phrases: [
    {es: 'Xin chào!', ko: '안녕하세요!', pr: '씬 짜오', mk: 'short'},
    {es: 'Bạn là người nước nào?', ko: '어느 나라 사람이에요?', pr: '반 라 응으어이 느억 나오', mk: 'qa', ans: {es: 'Tôi là người Hàn Quốc.', ko: '저는 한국 사람이에요.'}},
    {es: 'Tôi là người Hàn Quốc.', ko: '저는 한국 사람이에요.', pr: '또이 라 응으어이 한 꾸옥'},
    {es: 'Tôi đến từ Seoul.', ko: '저는 서울에서 왔어요.', pr: '또이 덴 뜨 서울'},
    {es: 'Rất vui được gặp bạn.', ko: '만나서 반가워요.', pr: '젓 부이 드억 갑 반'},
    {es: 'Tôi nói được một chút tiếng Việt.', ko: '베트남어를 조금 할 줄 알아요.', pr: '또이 노이 드억 못 쭛 띠엥 비엣'},
    {es: 'Tôi đang học tiếng Việt.', ko: '베트남어를 배우는 중이에요.', pr: '또이 당 혹 띠엥 비엣'},
    {es: 'Chào mừng bạn đến Việt Nam!', ko: '베트남에 오신 걸 환영해요!', pr: '짜오 믕 반 덴 비엣 남', mk: 'listen'},
    {es: 'Tiếng Việt', ko: '베트남어 (간판·안내문 표기)', pr: '띠엥 비엣', mk: 'look'},
    {es: '"Cảm ơn" tiếng Hàn nói thế nào?', ko: '"Cảm ơn"을 한국어로 어떻게 말해요?', pr: '깜 언 띠엥 한 노이 테 나오', mk: 'qa', ans: {es: 'Tiếng Hàn là "감사합니다".', ko: '한국어로는 "감사합니다"예요.'}},
    {es: 'Tôi muốn đi Hội An.', ko: '호이안에 가 보고 싶어요.', pr: '또이 무온 디 호이 안'},
    {es: 'Chúc bạn đi chơi vui vẻ!', ko: '즐거운 여행 되세요!', pr: '쭉 반 디 쩌이 부이 베', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '베트남어에는 만능 "당신"이 없어요. 나이와 관계에 따라 형·오빠뻘 남성은 anh, 누나·언니뻘 여성은 chị, 나보다 어린 사람은 em, 또래 친구는 bạn, 할아버지·할머니뻘은 ông·bà라고 불러요. 그래서 "안녕하세요"도 Chào anh! / Chào chị!처럼 호칭을 붙이는 게 가장 자연스럽습니다.'},
    {mk: 'culture', ko: '베트남어는 라틴 문자에 성조·모음 부호를 얹은 Quốc ngữ(국어 문자)로 써요. 옛날에는 한자와 쯔놈(chữ Nôm)을 썼기 때문에 học(학)·quốc(국)·gia đình(가정)처럼 한자어 뿌리를 가진 단어가 많아 한국인에게 의외로 친숙합니다.'},
    {mk: 'lang', ko: '이 과정은 수도 하노이의 북부 표준 발음을 기준으로 해요. 남부(호찌민시)에서는 d·gi·r 발음, 일부 단어(북부 bát ↔ 남부 chén 그릇)가 달라지지만 서로 다 통하니 걱정하지 마세요.'}
  ],
  vocab: [
    {es: 'tiếng Việt', ko: '베트남어'}, {es: 'đất nước', ko: '나라'}, {es: 'thành phố', ko: '도시'},
    {es: 'chuyến đi', ko: '여행 (한 번의 여정)'}, {es: 'hộ chiếu', ko: '여권'}, {es: 'thế giới', ko: '세계'},
    {es: 'người Hàn Quốc', ko: '한국 사람'}, {es: 'du khách', ko: '관광객'},
    {es: 'miền Bắc / miền Nam', ko: '북부 / 남부'}, {es: 'sân bay', ko: '공항'}
  ],
  quiz: [
    {q: '베트남의 수도는?', opts: ['호찌민시', '다낭', '하노이', '후에'], a: 2, ex: '수도는 하노이(Hà Nội)예요. 호찌민시는 인구가 가장 많은 경제 중심 도시, 후에는 응우옌 왕조의 옛 수도입니다.'},
    {q: '"Tôi là người Hàn Quốc."의 뜻은?', opts: ['한국에 살아요.', '저는 한국 사람이에요.', '한국에 가요.', '한국어를 해요.'], a: 1, ex: 'Tôi(나) + là(~이다) + người(사람) + Hàn Quốc(한국).'},
    {q: '처음 만난, 나보다 조금 나이 많아 보이는 여성 직원을 부를 때 알맞은 호칭은?', opts: ['em', 'chị', 'anh', 'ông'], a: 1, ex: 'chị는 누나·언니뻘 여성. anh은 형·오빠뻘 남성, em은 나보다 어린 사람이에요.'},
    {q: '베트남어 문자에 대한 설명으로 맞는 것은?', opts: ['한자만 쓴다', '태국 문자와 비슷한 고유 문자', '아랍 문자 기반', '라틴 문자 + 성조 부호(Quốc ngữ)'], a: 3, ex: '17세기 선교사들이 정리한 로마자 표기가 오늘날의 Quốc ngữ로 자리 잡았어요.'},
    {q: '북부 표준 베트남어의 성조는 몇 개일까?', opts: ['6개', '4개', '2개', '9개'], a: 0, ex: 'ngang·huyền·sắc·hỏi·ngã·nặng의 6개예요. 남부에서는 hỏi와 ngã가 거의 같게 들려요.'}
  ],
  poll: {q: '가장 가 보고 싶은 베트남 여행지는?', opts: ['🏛️ 하노이', '⛵ 하롱베이', '🏮 호이안', '🌉 다낭', '🏙️ 호찌민시', '🐚 푸꾸옥']},
  write: {prompt: '나를 소개하는 첫 문장을 써 보세요.', pattern: 'Tôi là ___, tôi đến từ ___.', hint: '이름과 출신 도시·나라를 넣어요.', example: 'Tôi là Minji, tôi đến từ Busan.'},
  dialog: { title: '하노이행 비행기 옆자리 승객과 첫인사', lines: [
    {who: 'npc', es: 'Chào bạn! Bạn cũng đi Hà Nội à?', ko: '안녕하세요! 당신도 하노이 가세요?'},
    {who: 'me', opts: [
      {es: 'Vâng, tôi đi Hà Nội. Còn bạn?', ko: '네, 하노이 가요. 당신은요?', ok: true},
      {es: 'Tạm biệt, hẹn gặp lại.', ko: '안녕히 가세요, 또 만나요.', ok: false, why: '대화를 시작하는데 작별 인사는 어색해요.'},
      {es: 'Bây giờ là ba giờ.', ko: '지금 3시예요.', ok: false, why: '시간을 물은 게 아니에요.'}
    ]},
    {who: 'npc', es: 'Mình cũng vậy. Bạn là người nước nào?', ko: '저도요. 어느 나라 사람이에요?'},
    {who: 'me', opts: [
      {es: 'Tôi ba mươi tuổi.', ko: '저는 서른 살이에요.', ok: false, why: '국적을 물었는데 나이를 답했어요.'},
      {es: 'Tôi thích cà phê.', ko: '저는 커피를 좋아해요.', ok: false, why: '질문과 관계없는 대답이에요.'},
      {es: 'Tôi là người Hàn Quốc.', ko: '저는 한국 사람이에요.', ok: true}
    ]},
    {who: 'npc', es: 'Ồ, hay quá! Bạn nói tiếng Việt giỏi quá!', ko: '오, 멋져요! 베트남어 정말 잘하시네요!'},
    {who: 'me', opts: [
      {es: 'Không, tôi không nói.', ko: '아뇨, 저는 말 안 해요.', ok: false, why: '베트남어로 말하면서 못 한다고 하면 모순이에요.'},
      {es: 'Cảm ơn bạn, tôi đang học.', ko: '고마워요, 배우는 중이에요.', ok: true}
    ]},
    {who: 'npc', es: 'Cố lên nhé! Chúc bạn đi chơi vui vẻ!', ko: '힘내요! 즐거운 여행 되세요!'}
  ]}
});

/* ===== 2. 여행 필수 표현 ===== */
VAMOS.chapters.push({
  id: 'top', part: 'about', no: 2, emoji: '⭐',
  ko: '여행 필수 표현', es: 'Những câu cần thiết', en: 'Top Phrases',
  scene: '하노이 도착 첫날, 오토바이 소리 가득한 구시가지(Phố cổ)로 나섰습니다. 영업시간·무료 여부·감탄 표현 등 하루에도 몇 번씩 쓰는 생존 표현으로 무장해 봅시다.',
  goals: ['가게·명소의 영업시간과 무료 여부를 물을 수 있다', '현지인처럼 맞장구치는 감탄 표현을 쓸 수 있다', '모르는 말을 베트남어로 묻는 법을 익힌다'],
  phrases: [
    {es: 'Mấy giờ mở cửa?', ko: '몇 시에 문 열어요?', pr: '머이 저 머 끄어', mk: 'qa', ans: {es: 'Tám giờ sáng.', ko: '아침 8시요.'}},
    {es: 'Mấy giờ đóng cửa?', ko: '몇 시에 문 닫아요?', pr: '머이 저 동 끄어'},
    {es: 'Có miễn phí không?', ko: '무료예요?', pr: '꺼 미엔 피 콩', mk: 'short'},
    {es: 'Vé vào cửa bao nhiêu tiền?', ko: '입장료가 얼마예요?', pr: '베 바오 끄어 바오 니에우 띠엔'},
    {es: 'Nhà vệ sinh ở đâu?', ko: '화장실이 어디예요?', pr: '냐 베 씽 어 더우', mk: 'qa', ans: {es: 'Ở cuối hành lang, bên phải.', ko: '복도 끝 오른쪽이에요.'}},
    {es: 'Đóng cửa', ko: '영업 종료 / 닫힘', pr: '동 끄어', mk: 'look'},
    {es: 'Hay quá!', ko: '멋지다! / 재밌다!', pr: '하이 꽈', mk: 'short'},
    {es: 'Thật à?', ko: '진짜요?', pr: '텃 아'},
    {es: 'Được rồi.', ko: '좋아요 / 알겠어요.', pr: '드억 조이', mk: 'listen'},
    {es: 'Tất nhiên rồi!', ko: '물론이죠!', pr: '떳 니엔 조이'},
    {es: 'Cái này tiếng Việt gọi là gì?', ko: '이걸 베트남어로 뭐라고 해요?', pr: '까이 나이 띠엥 비엣 고이 라 지'},
    {es: 'Chợ đêm ở đâu?', ko: '야시장이 어디 있어요?', pr: '쩌 뎀 어 더우'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남은 하루가 일찍 시작돼요. 관공서와 일부 박물관·사찰은 점심시간(대략 11시 반~1시 반)에 문을 닫기도 하니, 오전 일찍 또는 오후 늦게 방문 계획을 세우세요.'},
    {mk: 'lang', ko: '"네"는 북부에서 정중하게 Vâng, 남부에서는 Dạ를 많이 써요. Được rồi(됐어요·알겠어요)와 OK도 아주 흔하고, 친구끼리는 Ừ(응)라고 해요.'},
    {mk: 'culture', ko: '하노이 호안끼엠 호수 주변은 주말(금~일) 저녁마다 차 없는 보행자 거리(phố đi bộ)가 돼요. 거리 공연과 간식 노점이 가득하니 여행 일정에 꼭 넣어 보세요.'}
  ],
  vocab: [
    {es: 'vé', ko: '표·입장권'}, {es: 'lối vào', ko: '입구'}, {es: 'lối ra', ko: '출구'},
    {es: 'giờ mở cửa', ko: '영업시간'}, {es: 'nhà vệ sinh', ko: '화장실'}, {es: 'cửa hàng', ko: '가게'},
    {es: 'bảo tàng', ko: '박물관'}, {es: 'chợ đêm', ko: '야시장'}, {es: 'phố đi bộ', ko: '보행자 거리'}, {es: 'phố cổ', ko: '구시가지'}
  ],
  quiz: [
    {q: '"몇 시에 문 닫아요?"는?', opts: ['Mấy giờ mở cửa?', 'Mấy giờ đóng cửa?', 'Mấy giờ rồi?', 'Có mở cửa không?'], a: 1, ex: 'mở cửa = 문을 열다, đóng cửa = 문을 닫다.'},
    {q: '가게 문에 "Đóng cửa"라고 붙어 있다. 의미는?', opts: ['영업 중', '세일 중', '닫힘', '당기시오'], a: 2, ex: 'Mở cửa는 영업 중, Đóng cửa는 닫힘.'},
    {q: '친구 말에 "진짜?"라고 놀라며 되물을 때', opts: ['Thật à?', 'Được rồi.', 'Xin lỗi.', 'Tạm biệt.'], a: 0, ex: 'Thật à? = 정말이야?'},
    {q: '"Có miễn phí không?"에 대한 자연스러운 대답은?', opts: ['Tám giờ sáng.', 'Ở bên phải.', 'Không có gì.', 'Có, vào cửa miễn phí.'], a: 3, ex: '무료냐는 질문 → 네, 입장 무료예요.'},
    {q: '북부에서 어른에게 정중하게 "네"라고 할 때 가장 많이 쓰는 말은?', opts: ['Vâng', 'Ừ', 'Hay', 'Không'], a: 0, ex: 'Vâng은 북부의 정중한 "네", 남부는 Dạ. Ừ는 친구끼리 쓰는 "응"이에요.'}
  ],
  poll: {q: '여행지에서 가장 먼저 물어볼 것 같은 질문은?', opts: ['🚻 화장실 위치', '🕘 영업시간', '💸 무료 여부', '📶 와이파이', '🍜 맛집 추천']},
  write: {prompt: '가고 싶은 장소의 영업시간을 묻는 문장을 써 보세요.', pattern: '___ mấy giờ mở cửa?', hint: 'Bảo tàng, Chợ Đồng Xuân, Văn Miếu, nhà thuốc 등', example: 'Văn Miếu mấy giờ mở cửa?'},
  dialog: { title: '문묘(Văn Miếu) 매표소에서', lines: [
    {who: 'npc', es: 'Chào anh. Anh cần gì ạ?', ko: '안녕하세요. 무엇이 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi một cốc bia.', ko: '맥주 한 잔 주세요.', ok: false, why: '문묘 매표소에서 맥주를 주문하네요.'},
      {es: 'Chào chị. Vé vào cửa bao nhiêu tiền?', ko: '안녕하세요. 입장료가 얼마예요?', ok: true},
      {es: 'Khách sạn ở đâu?', ko: '호텔이 어디예요?', ok: false, why: '매표소 직원에게 할 질문으로는 엉뚱해요.'}
    ]},
    {who: 'npc', es: 'Bảy mươi nghìn một người. Trẻ em dưới mười lăm tuổi được miễn phí.', ko: '1인당 7만 동이에요. 15세 미만 어린이는 무료예요.'},
    {who: 'me', opts: [
      {es: 'Tất nhiên rồi!', ko: '물론이죠!', ok: false, why: '정보를 들었을 때는 "알겠어요"가 자연스러워요.'},
      {es: 'Được rồi. Hôm nay mấy giờ đóng cửa?', ko: '알겠어요. 오늘은 몇 시에 닫아요?', ok: true}
    ]},
    {who: 'npc', es: 'Năm giờ chiều anh nhé.', ko: '오후 5시에 닫아요.'},
    {who: 'me', opts: [
      {es: 'Tôi đói rồi.', ko: '배고파요.', ok: false, why: '대화 흐름과 상관없어요.'},
      {es: 'Xin lỗi chị nhiều.', ko: '정말 죄송합니다.', ok: false, why: '사과할 상황이 아니에요.'},
      {es: 'Hay quá! Cho tôi hai vé. Cảm ơn chị.', ko: '좋네요! 표 두 장 주세요. 감사합니다.', ok: true}
    ]},
    {who: 'npc', es: 'Dạ, của anh đây. Chúc anh tham quan vui vẻ!', ko: '네, 여기 있습니다. 즐거운 관람 되세요!'}
  ]}
});

/* ===== 3. 발음 ===== */
VAMOS.chapters.push({
  id: 'pron', part: 'about', no: 3, emoji: '🗣️',
  ko: '발음', es: 'Phát âm', en: 'Pronunciation',
  widget: 'pron',
  scene: '호텔 체크인 전, 거리 간판과 쌀국수집 메뉴판을 소리 내어 읽어 보는 시간! 베트남어는 철자가 소리를 그대로 보여 주는 언어라, 성조 6개와 몇 가지 자음 규칙만 알면 바로 읽을 수 있어요.',
  goals: ['6개 성조를 구별해 듣고 따라 할 수 있다', 'đ·nh·ng·kh·ph·tr 등 특징적인 자음을 발음할 수 있다', '북부와 남부 발음의 대표적인 차이를 안다'],
  phrases: [
    {es: 'Việt Nam', ko: '베트남', pr: '비엣 남', mk: 'short'},
    {es: 'phở', ko: '쌀국수 (ph = f, 낮게 꺾는 hỏi 성조)', pr: '퍼', mk: 'look'},
    {es: 'mua', ko: '사다 (평평한 성조)', pr: '무어'},
    {es: 'mưa', ko: '비 (ư = 으, mua와 구별!)', pr: '므어'},
    {es: 'bạn / bán', ko: '친구 / 팔다 (성조만 달라요)', pr: '반(뚝) / 반(올림)'},
    {es: 'không', ko: '아니다·0 (kh = 거친 ㅋ)', pr: '콩'},
    {es: 'người', ko: '사람 (ng + ươ)', pr: '응으어이'},
    {es: 'đường', ko: '길·설탕', pr: '드엉'},
    {es: 'Nguyễn', ko: '응우옌 (가장 흔한 성씨)', pr: '응우옌'},
    {es: 'Anh nói lại được không?', ko: '다시 말해 주실 수 있어요?', pr: '아잉 노이 라이 드억 콩', mk: 'qa', ans: {es: 'Được, tôi nói chậm nhé.', ko: '네, 천천히 말할게요.'}},
    {es: 'Nói chậm thôi ạ.', ko: '천천히 말해 주세요.', pr: '노이 쩜 토이 아', mk: 'short'},
    {es: 'Cảm ơn.', ko: '감사합니다.', pr: '깜 언', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '성조는 단어의 일부예요. ma(귀신)·mà(그런데)·má(엄마·뺨)·mả(무덤)·mã(말)·mạ(모)처럼 성조 하나로 뜻이 완전히 바뀌니, 단어를 외울 때 성조까지 함께 소리 내어 외우세요.'},
    {mk: 'lang', ko: '북부(하노이)는 d·gi·r을 모두 ㅈ에 가깝게, 남부(호찌민시)는 d·gi를 "이(y)", r을 ㄹ에 가깝게 발음해요. 그래서 "rau(채소)"는 북부 "자우", 남부 "라우"로 들립니다. 끝소리 -n과 -ng도 남부에서는 자주 섞여요.'},
    {mk: 'culture', ko: '베트남 사람의 약 40%가 응우옌(Nguyễn) 성이라 이름은 보통 마지막 글자로 불러요. Nguyễn Văn Nam 씨라면 "anh Nam"이라고 부르면 됩니다.'}
  ],
  vocab: [
    {es: 'thanh điệu', ko: '성조'}, {es: 'nguyên âm', ko: '모음'}, {es: 'phụ âm', ko: '자음'},
    {es: 'âm tiết', ko: '음절'}, {es: 'chữ cái', ko: '글자(알파벳)'}, {es: 'từ', ko: '단어'},
    {es: 'dấu', ko: '(성조·모음) 부호'}, {es: 'câu', ko: '문장'}, {es: 'giọng', ko: '목소리·말씨(사투리)'}
  ],
  quiz: [
    {q: 'phở의 ph는 어떻게 발음할까?', opts: ['ㅍ (p)', 'f (윗니+아랫입술)', 'ㅂ', 'ㅎ'], a: 1, ex: 'ph는 영어 f 소리예요. phở는 "퍼"에 f를 살짝 넣는 느낌.'},
    {q: 'đ와 d의 관계로 맞는 것은? (북부 기준)', opts: ['둘 다 ㄷ', '둘 다 ㅈ', 'đ는 ㄷ, d는 ㅈ에 가까움', 'đ는 묵음'], a: 2, ex: '가로줄 있는 đ가 ㄷ 소리, d는 북부 ㅈ · 남부 이(y) 소리예요.'},
    {q: '"비"를 뜻하는 단어는?', opts: ['mua', 'múa', 'mùa', 'mưa'], a: 3, ex: 'mưa(비), mua(사다), múa(춤추다), mùa(계절). 모음과 성조를 함께 보세요.'},
    {q: '아래로 낮게 내려가는 성조(huyền)가 붙은 단어는?', opts: ['bà', 'bá', 'bạ', 'bả'], a: 0, ex: '´ 표시 없이 왼쪽 위에서 내려오는 ` 표시가 huyền이에요: bà(할머니).'},
    {q: 'nh의 소리에 가장 가까운 것은?', opts: ['ㄴ', '냐·녀처럼 ㄴ+ㅣ', 'ㅇ', 'ㄹ'], a: 1, ex: 'nhà(집) = "냐". ng/ngh는 받침 ㅇ 소리로 시작해요.'}
  ],
  poll: {q: '가장 어려운 베트남어 발음은?', opts: ['🎵 성조 6개 구별', '😮 ư·ơ 모음', '🔤 ng로 시작하는 단어', '🗣️ 북부·남부 차이', '👂 빠른 말 알아듣기']},
  write: {prompt: '가장 좋아하는 베트남어 단어를 쓰고, 한글로 발음을 달아 보세요.', pattern: '___ (발음: ___)', hint: 'phở, bánh mì, cà phê, xin chào 등 — 성조 부호까지 정확히!', example: 'bánh mì (발음: 바잉 미)'},
  dialog: { title: '카페에서 성조 조심하며 주문하기', lines: [
    {who: 'npc', es: 'Chào chị, chị uống gì ạ?', ko: '안녕하세요, 뭐 드시겠어요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi một con cá.', ko: '물고기 한 마리 주세요.', ok: false, why: 'cá(물고기)! cà phê의 cà(내려가는 성조)와 헷갈렸어요.'},
      {es: 'Cho tôi một cốc cà phê.', ko: '커피 한 잔 주세요.', ok: true},
      {es: 'Cho tôi một cái bàn.', ko: '탁자 하나 주세요.', ok: false, why: 'bàn은 탁자예요. 카페에서 주문할 음료가 아니죠.'}
    ]},
    {who: 'npc', es: 'Cà phê đen hay cà phê sữa? Nóng hay đá ạ?', ko: '블랙커피요, 밀크커피요? 뜨거운 거요, 아이스요?'},
    {who: 'me', opts: [
      {es: 'Tạm biệt.', ko: '안녕히 계세요.', ok: false, why: '주문 중에 갑자기 떠나는 인사예요.'},
      {es: 'Xin lỗi, chị nói chậm thôi ạ.', ko: '죄송해요, 천천히 말해 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Dạ. Cà phê... đen hay... sữa? Nóng... hay đá?', ko: '네. 커피… 블랙이요… 밀크요? 뜨거운 거… 아이스요?'},
    {who: 'me', opts: [
      {es: 'Bây giờ là hai giờ.', ko: '지금 2시예요.', ok: false, why: '주문에 대한 대답이 아니에요.'},
      {es: 'Tôi không nói tiếng Anh.', ko: '저는 영어를 못해요.', ok: false, why: '직원은 베트남어로 말하고 있어요.'},
      {es: 'Cà phê sữa đá ạ. Cảm ơn chị.', ko: '아이스 밀크커피요. 감사합니다.', ok: true}
    ]},
    {who: 'npc', es: 'Chị phát âm hay quá! Chờ em một chút nhé.', ko: '발음 정말 좋으시네요! 잠시만 기다려 주세요.'}
  ]}
});

/* ===== 4. 여행 문법 ===== */
VAMOS.chapters.push({
  id: 'grammar', part: 'about', no: 4, emoji: '🧩',
  ko: '여행 문법', es: 'Ngữ pháp', en: 'Grammar',
  widget: 'conjugate',
  scene: '여행 중 문장을 스스로 조립하고 싶어졌어요. 베트남어는 동사 변화가 없어서 호칭(anh·chị·em·bạn), 시제 표지어(đã·đang·sẽ), 의문사, 분류사만 익히면 단어를 레고처럼 끼워 문장을 만들 수 있어요.',
  goals: ['상대에 맞는 호칭을 고르고 ạ로 공손함을 더할 수 있다', 'đã·đang·sẽ로 과거·진행·미래를 표현할 수 있다', '의문사와 분류사(con·cái·chiếc·cốc)를 써서 묻고 주문할 수 있다'],
  phrases: [
    {es: 'Anh có khỏe không?', ko: '(형·오빠뻘 남성에게) 잘 지내세요?', pr: '아잉 꺼 퀘 콩', mk: 'qa', ans: {es: 'Tôi khỏe, cảm ơn anh.', ko: '잘 지내요, 고마워요.'}},
    {es: 'Em ơi!', ko: '(젊은 직원을 부를 때) 저기요!', pr: '엠 어이', mk: 'short'},
    {es: 'Tôi là người Hàn Quốc.', ko: '저는 한국 사람이에요.', pr: '또이 라 응으어이 한 꾸옥'},
    {es: 'Tôi mệt quá.', ko: '너무 피곤해요.', pr: '또이 멧 꽈'},
    {es: 'Tôi đã đặt phòng rồi.', ko: '방을 이미 예약했어요.', pr: '또이 다 닷 퐁 조이'},
    {es: 'Tôi đang tìm nhà vệ sinh.', ko: '화장실을 찾고 있어요.', pr: '또이 당 띰 냐 베 씽'},
    {es: 'Ngày mai tôi sẽ đi Huế.', ko: '내일 저는 후에에 갈 거예요.', pr: '응아이 마이 또이 쎄 디 후에'},
    {es: 'Cho tôi hai bát phở.', ko: '쌀국수 두 그릇 주세요.', pr: '쪼 또이 하이 밧 퍼'},
    {es: 'Tôi trả bằng thẻ được không?', ko: '카드로 내도 돼요?', pr: '또이 짜 방 테 드억 콩', mk: 'qa', ans: {es: 'Được ạ.', ko: '네, 됩니다.'}},
    {es: 'Tôi thích cà phê sữa đá.', ko: '저는 아이스 밀크커피를 좋아해요.', pr: '또이 틱 까 페 쓰어 다'},
    {es: 'Gần đây có cây ATM không?', ko: '이 근처에 ATM 있어요?', pr: '건 더이 꺼 꺼이 에이 띠 엠 콩', mk: 'listen'},
    {es: 'một con gà · hai cái bàn', ko: '닭 한 마리 · 탁자 두 개 (분류사)', pr: '못 꼰 가 · 하이 까이 반', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '호칭은 "나"와 "너"를 동시에 정해요. 상대를 anh·chị라고 부르면 나는 보통 tôi나 em이 됩니다. 문장 끝에 ạ를 붙이면 공손해지고(Cảm ơn chị ạ), 이름을 모를 때 직원을 부를 땐 "Anh ơi! / Chị ơi! / Em ơi!"라고 해요.'},
    {mk: 'lang', ko: '동사는 절대 변하지 않아요: tôi ăn, anh ăn, họ ăn. 시제는 đã(과거)·đang(진행)·sẽ(미래)를 동사 앞에 넣거나, hôm qua(어제)·ngày mai(내일) 같은 시간 표현만으로도 충분해요. 부정은 không, "아직 안"은 chưa입니다.'},
    {mk: 'culture', ko: '베트남 사람들이 처음 만나 나이를 묻는 건 실례가 아니라 호칭을 정하기 위해서예요. "Anh/Chị bao nhiêu tuổi?"라는 질문을 받으면 편하게 답하세요. 남부에서는 tôi 대신 tui라고 하는 사람도 많아요.'}
  ],
  vocab: [
    {es: 'động từ', ko: '동사'}, {es: 'danh từ', ko: '명사'}, {es: 'đại từ', ko: '대명사·호칭'},
    {es: 'loại từ', ko: '분류사'}, {es: 'câu hỏi', ko: '질문'}, {es: 'đặt phòng', ko: '방을 예약하다'},
    {es: 'phòng', ko: '방'}, {es: 'thẻ', ko: '카드'}, {es: 'cây ATM', ko: 'ATM'}, {es: 'tuổi', ko: '나이'}
  ],
  quiz: [
    {q: '할머니뻘 상인에게 정중하게 "감사합니다"라고 할 때', opts: ['Cảm ơn em.', 'Cảm ơn bà ạ.', 'Cảm ơn bạn.', 'Cảm ơn anh ạ.'], a: 1, ex: '할머니뻘은 bà, 문장 끝 ạ로 공손함을 더해요.'},
    {q: '"내일 다낭에 갈 거예요."', opts: ['Hôm qua tôi đi Đà Nẵng.', 'Tôi đang đi Đà Nẵng.', 'Ngày mai tôi sẽ đi Đà Nẵng.', 'Tôi đã đi Đà Nẵng rồi.'], a: 2, ex: 'sẽ = 미래. đã…rồi는 이미 했다(과거·완료).'},
    {q: '"고양이 두 마리"에 들어갈 분류사는? hai ___ mèo', opts: ['cái', 'quyển', 'tờ', 'con'], a: 3, ex: '동물에는 con: con mèo, con chó, con gà.'},
    {q: '베트남어 동사 ăn(먹다)의 특징은?', opts: ['주어가 바뀌어도 형태가 그대로다', '과거형은 ăned가 된다', '존댓말이면 어미가 바뀐다', '복수 주어에는 ăns를 쓴다'], a: 0, ex: '동사 변화가 없어요. 시제는 đã·đang·sẽ로 표시합니다.'},
    {q: '"화장실이 어디예요?"에서 "어디"에 해당하는 말은? Nhà vệ sinh ở ___?', opts: ['gì', 'đâu', 'mấy', 'ai'], a: 1, ex: 'đâu = 어디, gì = 무엇, mấy = 몇, ai = 누구.'}
  ],
  poll: {q: '베트남어 문법에서 가장 헷갈리는 것은?', opts: ['👥 호칭 고르기 (anh·chị·em)', '⏳ đã·đang·sẽ', '🐓 분류사 (con·cái·chiếc)', '❓ 의문문 만들기', '🔁 어순 (수식어가 뒤에!)']},
  write: {prompt: '여행 계획을 sẽ + 동사로 써 보세요.', pattern: 'Ngày mai tôi sẽ ___.', hint: 'đi(가다), ăn(먹다), xem(보다), mua(사다) + 대상', example: 'Ngày mai tôi sẽ ăn mì Quảng ở Đà Nẵng.'},
  dialog: { title: '호텔 프런트에서 문법 실전', lines: [
    {who: 'npc', es: 'Chào anh. Em có thể giúp gì cho anh ạ?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Tôi sẽ đặt phòng hôm qua.', ko: '(틀린 문장) 어제 예약할 거예요.', ok: false, why: 'sẽ(미래)와 hôm qua(어제)가 충돌해요. 이미 했으면 đã…rồi!'},
      {es: 'Tôi đã đặt phòng rồi, tên là Kim.', ko: '이미 예약했어요, 이름은 김이에요.', ok: true},
      {es: 'Tôi là phòng.', ko: '(틀린 문장) 저는 방이에요.', ok: false, why: 'là는 "~이다"예요. "예약했다"는 đã đặt phòng.'}
    ]},
    {who: 'npc', es: 'Vâng, phòng của anh đây. Anh là người Hàn Quốc ạ?', ko: '네, 손님 방 여기 있습니다. 한국 분이세요?'},
    {who: 'me', opts: [
      {es: 'Vâng, tôi là người Hàn Quốc.', ko: '네, 한국 사람이에요.', ok: true},
      {es: 'Vâng, tôi là Hàn Quốc người.', ko: '(틀린 어순)', ok: false, why: '꾸밈말은 뒤에 와요: người(사람) + Hàn Quốc(한국).'}
    ]},
    {who: 'npc', es: 'Đây là chìa khóa. Anh cần gì nữa không ạ?', ko: '열쇠 여기 있습니다. 더 필요한 거 있으세요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi hai con nước.', ko: '(틀린 분류사) 물 두 마리 주세요.', ok: false, why: 'con은 동물용 분류사예요. 병에 든 물은 hai chai nước.'},
      {es: 'Em ơi, cho anh một bản đồ thành phố nhé.', ko: '(동생뻘 직원에게) 시내 지도 한 장 줘요.', ok: true},
      {es: 'Bà ơi, bản đồ!', ko: '할머니, 지도!', ok: false, why: '젊은 직원을 bà(할머니)라고 부르면 실례예요.'}
    ]},
    {who: 'npc', es: 'Dạ, của anh đây. Chúc anh nghỉ ngơi vui vẻ!', ko: '네, 여기 있습니다. 편히 쉬세요!'}
  ]}
});

/* ===== 5. 알아듣기 ===== */
VAMOS.chapters.push({
  id: 'understanding', part: 'basics', no: 5, emoji: '👂',
  ko: '알아듣기', es: 'Nghe hiểu', en: 'Understanding',
  scene: '하노이 동쑤언 시장(Chợ Đồng Xuân)의 과일 상인이 빠른 베트남어로 말을 쏟아냅니다. 당황하지 말고 다시 말해 달라고, 천천히 써 달라고 요청하며 대화를 이어가 봅시다.',
  goals: ['못 알아들었을 때 반복·천천히를 요청할 수 있다', '단어의 뜻과 철자를 물어볼 수 있다', '이해 여부를 확인하는 질문을 알아듣는다'],
  phrases: [
    {es: 'Chị có nói tiếng Anh không?', ko: '(누나·언니뻘 여성에게) 영어 하세요?', pr: '찌 꺼 노이 띠엥 아잉 콩', mk: 'qa', ans: {es: 'Không, xin lỗi. Chị chỉ nói tiếng Việt thôi.', ko: '아뇨, 미안해요. 베트남어만 해요.'}},
    {es: 'Ở đây có ai nói tiếng Anh không?', ko: '여기 영어 하시는 분 있나요?', pr: '어 더이 꺼 아이 노이 띠엥 아잉 콩'},
    {es: 'Tôi không hiểu.', ko: '이해 못 했어요.', pr: '또이 콩 히에우', mk: 'short'},
    {es: 'Em hiểu không?', ko: '(손님에게) 알아들었어요?', pr: '엠 히에우 콩', mk: 'listen'},
    {es: 'Chị nói lại được không?', ko: '다시 말씀해 주시겠어요?', pr: '찌 노이 라이 드억 콩'},
    {es: 'Chị nói chậm một chút được không?', ko: '조금만 천천히 말씀해 주시겠어요?', pr: '찌 노이 쩜 못 쭛 드억 콩'},
    {es: '"Rẻ" nghĩa là gì?', ko: '"Rẻ"는 무슨 뜻이에요?', pr: '제 응이아 라 지', mk: 'qa', ans: {es: '"Rẻ" nghĩa là không đắt.', ko: '"Rẻ"는 비싸지 않다(싸다)는 뜻이에요.'}},
    {es: 'Từ này viết thế nào?', ko: '이 단어는 어떻게 써요?', pr: '뜨 나이 비엣 테 나오'},
    {es: 'Chị viết ra giúp tôi được không?', ko: '적어 주실 수 있어요?', pr: '찌 비엣 자 줍 또이 드억 콩'},
    {es: 'Dạ?', ko: '네? (다시 말해 달라는 뜻)', pr: '자(야)', mk: 'short'},
    {es: 'Thông tin du lịch', ko: '관광 안내소', pr: '통 띤 주 릭', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '못 알아들었을 때 "Gì?(뭐?)"는 퉁명스럽게 들려요. 부드럽게 끝을 올려 "Dạ?" 또는 "Sao ạ?"라고 하면 한국어의 "네?"처럼 공손해요. 북부식 "자?", 남부식 "야?"로 발음이 달라요.'},
    {mk: 'culture', ko: '시장 상인들은 숫자를 아주 빠르게, 그리고 nghìn(천)을 생략해 말하기도 해요. 헷갈리면 휴대폰 계산기를 내밀며 "Chị viết ra giúp tôi"라고 부탁하세요. 대부분 웃으며 숫자를 찍어 줍니다.'}
  ],
  vocab: [
    {es: 'từ', ko: '단어'}, {es: 'nghĩa', ko: '의미'}, {es: 'câu hỏi', ko: '질문'},
    {es: 'câu trả lời', ko: '대답'}, {es: 'tiếng Anh', ko: '영어'}, {es: 'từ điển', ko: '사전'},
    {es: 'người phiên dịch', ko: '통역사'}, {es: 'ứng dụng dịch', ko: '번역 앱'}, {es: 'thông tin', ko: '정보·안내'}
  ],
  quiz: [
    {q: '상대가 너무 빨리 말할 때 쓰는 표현은?', opts: ['Chị nói chậm một chút được không?', 'Ở đâu?', 'Bao nhiêu tiền?', 'Tạm biệt!'], a: 0, ex: 'chậm = 느린, 천천히.'},
    {q: '"Tôi không hiểu."의 뜻은?', opts: ['몰라요(정보)', '안 들려요', '이해 못 했어요', '필요 없어요'], a: 2, ex: 'hiểu = 이해하다. "정보를 모른다"는 Tôi không biết.'},
    {q: '단어의 뜻을 물을 때', opts: ['Bạn tên là gì?', 'Mấy giờ rồi?', 'Bạn là người nước nào?', '"Ngon" nghĩa là gì?'], a: 3, ex: '… nghĩa là gì? = …는 무슨 뜻이에요?'},
    {q: '상인이 "Em hiểu không?"이라고 물었다. 무슨 뜻일까?', opts: ['들어올래요?', '알아들었어요?', '기다릴래요?', '살 거예요?'], a: 1, ex: '확인 질문이에요. "Dạ, em hiểu rồi."(네, 알았어요)로 답해요.'},
    {q: '못 알아들었을 때 가장 공손한 되물음은?', opts: ['Dạ?', 'Gì?', 'Không!', 'Ừ.'], a: 0, ex: 'Dạ?는 끝을 올려 말하면 "네?"처럼 공손한 되물음이 돼요.'}
  ],
  poll: {q: '말을 못 알아들었을 때 나의 생존 전략은?', opts: ['🔁 다시 말해 달라고 한다', '🐢 천천히 부탁한다', '📱 번역 앱을 켠다', '🧮 계산기에 적어 달라고 한다', '😅 웃으며 Vâng이라고 한다']},
  write: {prompt: '모르는 단어의 뜻을 묻는 문장을 써 보세요.', pattern: '"___" nghĩa là gì?', hint: '여행 중 본 간판이나 메뉴 단어를 넣어 보세요.', example: '"Bún chả" nghĩa là gì?'},
  dialog: { title: '동쑤언 시장에서 빠른 상인과 대화하기', lines: [
    {who: 'npc', es: 'Em ơi, mua xoài không? Xoài Cát ngon lắm, ngọt lắm, năm mươi nghìn một cân!', ko: '이봐요, 망고 살래요? 깟 망고 정말 맛있고 달아요, 1킬로에 5만 동!'},
    {who: 'me', opts: [
      {es: 'Tôi hai mươi tuổi.', ko: '저는 스무 살이에요.', ok: false, why: '나이를 묻지 않았어요.'},
      {es: 'Xin lỗi chị, chị nói chậm một chút được không?', ko: '죄송해요, 조금만 천천히 말씀해 주시겠어요?', ok: true},
      {es: 'Chúc chị đi chơi vui vẻ!', ko: '즐거운 여행 되세요!', ok: false, why: '여행자는 바로 나예요!'}
    ]},
    {who: 'npc', es: 'Ừ. Xoài... năm mươi nghìn... một cân.', ko: '응. 망고… 5만 동… 1킬로에.'},
    {who: 'me', opts: [
      {es: 'Tôi hiểu rồi. "Ngọt" nghĩa là gì ạ?', ko: '알겠어요. "Ngọt"는 무슨 뜻이에요?', ok: true},
      {es: 'Không, tôi không hiểu gì cả.', ko: '아뇨, 하나도 모르겠어요.', ok: false, why: '이번엔 천천히 말해 줬으니 이어서 질문해 봐요.'}
    ]},
    {who: 'npc', es: '"Ngọt" là như đường đấy. Ngon lắm!', ko: '"Ngọt"는 설탕 같은 거야. (달다는 뜻) 아주 맛있어!'},
    {who: 'me', opts: [
      {es: 'Nhà vệ sinh ở đâu?', ko: '화장실 어디예요?', ok: false, why: '물건을 사는 흐름과 맞지 않아요.'},
      {es: 'Bạn tên là gì?', ko: '이름이 뭐예요?', ok: false, why: '갑자기 이름을 묻네요. 게다가 연장자에게 bạn은 어색해요.'},
      {es: 'À, được rồi! Cho em một cân nhé.', ko: '아, 알겠어요! 1킬로 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Của em đây. Em nói tiếng Việt giỏi ghê!', ko: '여기 있어요. 베트남어 진짜 잘하네!'}
  ]}
});

/* ===== 6. 숫자와 수량 ===== */
VAMOS.chapters.push({
  id: 'numbers', part: 'basics', no: 6, emoji: '🔢',
  ko: '숫자와 수량', es: 'Số đếm', en: 'Numbers & Amounts',
  widget: 'numbers',
  scene: '시장과 반미 가게에서 가격을 듣고, 개수와 무게를 말해야 합니다. 동(đ)은 단위가 커서 "5만 동"이 일상이에요. 기수·서수·수량 표현을 익혀 계산대 앞에서 당황하지 않도록 해요.',
  goals: ['0~9999까지의 수를 듣고 말할 수 있다 (mốt·lăm·linh 규칙)', 'thứ nhất·thứ hai 등 서수를 쓸 수 있다', '조금·많이·반·킬로 등 수량을 표현할 수 있다'],
  phrases: [
    {es: 'Bao nhiêu tiền?', ko: '얼마예요?', pr: '바오 니에우 띠엔', mk: 'qa', ans: {es: 'Ba mươi lăm nghìn.', ko: '3만 5천 동이에요.'}},
    {es: 'Chị lấy mấy cái?', ko: '몇 개 드릴까요?', pr: '찌 러이 머이 까이', mk: 'listen'},
    {es: 'Hai cái ạ.', ko: '두 개요.', pr: '하이 까이 아', mk: 'short'},
    {es: 'Nửa cân cà chua.', ko: '토마토 반 킬로요.', pr: '느어 껀 까 쭈어'},
    {es: 'Thêm một chút nữa.', ko: '조금 더요.', pr: '템 못 쭛 느어'},
    {es: 'Nhiều quá!', ko: '너무 많아요!', pr: '니에우 꽈'},
    {es: 'Một chục trứng.', ko: '달걀 열 개(한 줄).', pr: '못 쭉 쯩'},
    {es: 'ngã tư thứ hai', ko: '두 번째 사거리', pr: '응아 뜨 트 하이'},
    {es: 'Tầng 2', ko: '2층 (지역·건물에 따라 다름)', pr: '떵 하이', mk: 'look'},
    {es: 'Tổng cộng hai trăm ba mươi nghìn.', ko: '모두 23만 동입니다.', pr: '똥 꽁 하이 짬 바 므어이 응인', mk: 'listen'},
    {es: 'Cho tôi một miếng.', ko: '한 조각 주세요.', pr: '쪼 또이 못 미엥'},
    {es: 'Mấy người ạ?', ko: '몇 분이세요?', pr: '머이 응으어이 아', mk: 'qa', ans: {es: 'Bốn người.', ko: '네 명이에요.'}}
  ],
  tips: [
    {mk: 'lang', ko: '규칙 세 가지만 기억하세요. ① 20부터 10은 mươi(성조 없음), ② 21·31…의 1은 mốt, 15·25…의 5는 lăm(북부 구어로 nhăm), ③ 101처럼 십의 자리가 비면 linh(남부 lẻ)을 넣어 một trăm linh một. 1000은 북부 nghìn, 남부 ngàn이에요.'},
    {mk: 'culture', ko: '베트남은 천 단위에 마침표를 써요: 45.000 đ = 4만 5천 동. 시장에서는 nghìn을 빼고 "bốn lăm"(45)이라고만 하거나 메뉴에 45k처럼 적기도 하니, 대화 속 숫자는 보통 "천 동" 단위라고 생각하면 됩니다.'},
    {mk: 'culture', ko: '층수 주의! 북부에서는 보통 tầng 1이 한국의 1층이지만, 남부에서는 1층을 tầng trệt, 그 위층부터 lầu 1(한국식 2층)이라고 불러요. 달걀 같은 것은 12개가 아니라 chục(10개) 단위로 파는 경우가 많아요.'}
  ],
  vocab: [
    {es: 'số', ko: '숫자·번호'}, {es: 'cân', ko: '킬로그램 (남부: ký)'}, {es: 'lạng', ko: '100그램 (북부 시장 단위)'},
    {es: 'chục', ko: '열 개 묶음'}, {es: 'một nửa', ko: '반·절반'}, {es: 'miếng', ko: '조각'},
    {es: 'chai', ko: '병'}, {es: 'lon', ko: '캔'}, {es: 'gói', ko: '봉지·꾸러미'}, {es: 'đôi', ko: '켤레·쌍'}
  ],
  quiz: [
    {q: '"mười lăm"은 몇일까?', opts: ['5', '15', '50', '105'], a: 1, ex: 'năm 5, mười lăm 15, năm mươi 50, một trăm linh năm 105.'},
    {q: '45를 베트남어로?', opts: ['bốn mươi năm', 'bốn trăm lăm', 'bốn mươi lăm', 'năm mươi bốn'], a: 2, ex: '십의 자리 뒤에 오는 5는 lăm: bốn mươi lăm.'},
    {q: '"nửa cân"은?', opts: ['1킬로', '2킬로', '100그램', '반 킬로'], a: 3, ex: 'nửa = 절반, cân = 킬로그램.'},
    {q: '"một chục"은 몇 개일까?', opts: ['10개', '12개', '6개', '20개'], a: 0, ex: 'chục은 10개 묶음이에요. 한국의 "한 판(30개)"과도 달라요.'},
    {q: '가격표에 "45.000 đ"라고 적혀 있다. 얼마일까?', opts: ['45동', '4만 5천 동', '450만 동', '4.5동'], a: 1, ex: '마침표는 천 단위 구분! bốn mươi lăm nghìn đồng.'}
  ],
  poll: {q: '여행 중 숫자를 가장 많이 듣게 되는 곳은?', opts: ['🛒 시장·마트', '🍜 식당 계산', '🏨 호텔 방 번호', '🚆 기차·버스 좌석', '🛵 그랩 요금']},
  write: {prompt: '시장에서 원하는 물건과 수량을 주문해 보세요.', pattern: 'Cho tôi ___ ___ nhé.', hint: 'một cân, nửa cân, hai lạng, một chục, hai chai… + 물건', example: 'Cho tôi nửa cân xoài nhé.'},
  dialog: { title: '과일 가게에서 장보기', lines: [
    {who: 'npc', es: 'Chào em, em mua gì?', ko: '안녕, 뭐 사려고?'},
    {who: 'me', opts: [
      {es: 'Bốn người ạ.', ko: '네 명이에요.', ok: false, why: '식당 인원을 말하는 표현이에요.'},
      {es: 'Chào chị. Cho em một cân cam ạ.', ko: '안녕하세요. 오렌지 1킬로 주세요.', ok: true},
      {es: 'Tầng hai ạ.', ko: '2층이요.', ok: false, why: '과일 가게에서 층수를 말하네요.'}
    ]},
    {who: 'npc', es: 'Đây em. Còn gì nữa không?', ko: '여기 있어. 또 필요한 거 있어?'},
    {who: 'me', opts: [
      {es: 'Dạ, cho em một trăm cân nho.', ko: '네, 포도 100킬로 주세요.', ok: false, why: '100킬로는 여행자에게 너무 많아요! một trăm = 100.'},
      {es: 'Dạ, thêm nửa cân nho nữa ạ.', ko: '네, 포도 반 킬로 더 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Được rồi. Tất cả là tám mươi lăm nghìn.', ko: '알았어. 다 해서 8만 5천 동이야.'},
    {who: 'me', opts: [
      {es: 'Chị lấy mấy cái?', ko: '몇 개 드릴까요?', ok: false, why: '그건 상인이 하는 질문이에요.'},
      {es: 'Tám trăm năm mươi nghìn? Đắt quá!', ko: '85만 동이요? 너무 비싸요!', ok: false, why: 'tám mươi lăm(85)을 tám trăm năm mươi(850)로 잘못 들었어요.'},
      {es: 'Dạ, em gửi chị một trăm nghìn.', ko: '네, 10만 동 드릴게요.', ok: true}
    ]},
    {who: 'npc', es: 'Cảm ơn em. Trả lại em mười lăm nghìn nhé.', ko: '고마워. 거스름돈 1만 5천 동이야.'}
  ]}
});

/* ===== 7. 시간과 날짜 ===== */
VAMOS.chapters.push({
  id: 'times', part: 'basics', no: 7, emoji: '🕰️',
  ko: '시간과 날짜', es: 'Giờ giấc và ngày tháng', en: 'Times & Dates',
  widget: 'clock',
  scene: '내일 후에행 기차를 타야 하고, 하노이 수상인형극 공연도 예약하고 싶어요. 시각을 묻고 답하고, 요일·월·날짜와 어제·내일을 말하는 법을 익혀요.',
  goals: ['지금 몇 시인지 묻고 답할 수 있다 (rưỡi·kém)', '요일·월·날짜를 말할 수 있다', '오늘·내일·지난주 등 시간 표현으로 일정을 말할 수 있다'],
  phrases: [
    {es: 'Mấy giờ rồi?', ko: '몇 시예요?', pr: '머이 저 조이', mk: 'qa', ans: {es: 'Ba giờ mười lăm.', ko: '3시 15분이에요.'}},
    {es: 'Bây giờ là một giờ.', ko: '지금은 1시예요.', pr: '버이 저 라 못 저'},
    {es: 'Tám giờ rưỡi.', ko: '8시 반이에요.', pr: '땀 저 즈어이'},
    {es: 'Mười giờ kém mười lăm.', ko: '10시 15분 전이에요. (9:45)', pr: '므어이 저 껨 므어이 람'},
    {es: 'Mấy giờ tàu chạy?', ko: '기차가 몇 시에 출발해요?', pr: '머이 저 따우 짜이', mk: 'qa', ans: {es: 'Chín giờ sáng.', ko: '오전 9시예요.'}},
    {es: 'Hôm nay là thứ mấy?', ko: '오늘 무슨 요일이에요?', pr: '홈 나이 라 트 머이'},
    {es: 'Hôm nay là ngày mười hai tháng mười.', ko: '오늘은 10월 12일이에요.', pr: '홈 나이 라 응아이 므어이 하이 탕 므어이'},
    {es: 'sáng mai', ko: '내일 아침', pr: '쌍 마이', mk: 'short'},
    {es: 'Thứ Hai – Thứ Sáu', ko: '월요일~금요일', pr: '트 하이 – 트 싸우', mk: 'look'},
    {es: 'tuần trước', ko: '지난주', pr: '뚜언 쯔억'},
    {es: 'Tàu đến muộn ba mươi phút.', ko: '기차가 30분 늦게 도착합니다.', pr: '따우 덴 무온 바 므어이 풋', mk: 'listen'},
    {es: 'Ngay bây giờ!', ko: '지금 당장!', pr: '응아이 버이 저', mk: 'short'}
  ],
  tips: [
    {mk: 'lang', ko: '시각은 "숫자 + giờ", 분은 "숫자 + phút"이에요. 30분은 rưỡi(반), …분 전은 kém: năm giờ kém mười = 5시 10분 전(4:50). 시간대는 뒤에 붙여요: 7 giờ sáng(아침)·trưa(정오 무렵)·chiều(오후)·tối(저녁).'},
    {mk: 'lang', ko: '요일은 숫자로 세요. 일요일(Chủ nhật)을 첫날로 보고 월요일이 thứ Hai(둘째 날), 화요일이 thứ Ba… 토요일이 thứ Bảy예요. 월도 tháng Một(1월)·tháng Hai(2월)처럼 숫자로 말하고, 날짜는 "일-월-년" 순서로 씁니다.'},
    {mk: 'culture', ko: '음력 설 뗏(Tết) 전후 1~2주는 고향 가는 사람들로 기차·버스·비행기가 일찍 매진되고 문 닫는 가게도 많아요. 또 베트남의 하루는 일찍 시작돼서 아침 6시부터 쌀국수집이 붐비고, 저녁 식사는 6~7시쯤이 보통이에요.'}
  ],
  vocab: [
    {es: 'giờ', ko: '시·시간'}, {es: 'phút', ko: '분'}, {es: 'ngày', ko: '날·하루'},
    {es: 'tuần', ko: '주'}, {es: 'tháng', ko: '달·월'}, {es: 'năm', ko: '해·년 (숫자 5와 같은 말!)'},
    {es: 'buổi sáng', ko: '아침·오전'}, {es: 'buổi chiều', ko: '오후'}, {es: 'buổi tối', ko: '저녁'},
    {es: 'cuối tuần', ko: '주말'}, {es: 'lịch trình', ko: '일정·스케줄'}
  ],
  quiz: [
    {q: '"Bốn giờ rưỡi."는 몇 시?', opts: ['4:15', '4:30', '4:45', '3:30'], a: 1, ex: 'rưỡi = 반(30분).'},
    {q: '"Bảy giờ kém mười lăm."는?', opts: ['7:15', '7:45', '6:15', '6:45'], a: 3, ex: '7시 15분 전 = 6시 45분.'},
    {q: '"thứ Hai"는 무슨 요일?', opts: ['일요일', '화요일', '월요일', '토요일'], a: 2, ex: '일요일(Chủ nhật) 다음 둘째 날이라 thứ Hai = 월요일.'},
    {q: '"내일 아침"은 베트남어로?', opts: ['sáng mai', 'tối qua', 'chiều nay', 'tuần trước'], a: 0, ex: 'sáng(아침) + mai(내일). 수식어가 뒤에 와요.'},
    {q: '역 안내 방송에서 "Tàu đến muộn"이 들렸다. 의미는?', opts: ['정시 도착', '지연 도착', '운행 취소', '탑승 시작'], a: 1, ex: 'muộn = 늦은. 북부는 muộn, 남부는 trễ를 많이 써요.'}
  ],
  poll: {q: '여행 중 나는 어떤 타입?', opts: ['🌅 새벽형 (6시 쌀국수부터)', '☀️ 느긋한 오전형', '🌇 오후 활동형', '🌙 야시장이 진짜 여행', '😴 낮잠 필수']},
  write: {prompt: '내일 일정을 시간과 함께 써 보세요.', pattern: 'Ngày mai, ___ giờ tôi sẽ ___.', hint: '시간(tám, chín rưỡi…) + 할 일(đi, ăn, xem…)', example: 'Ngày mai, chín giờ tôi sẽ đi thăm Đại Nội.'},
  dialog: { title: '하노이역 매표소에서 시간 확인', lines: [
    {who: 'npc', es: 'Chào anh. Anh đi đâu ạ?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'Đi Huế. Chuyến tàu tiếp theo chạy lúc mấy giờ?', ko: '후에요. 다음 기차는 몇 시에 출발해요?', ok: true},
      {es: 'Hôm nay là thứ Hai.', ko: '오늘은 월요일이에요.', ok: false, why: '목적지를 물었는데 요일을 답했어요.'},
      {es: 'Bây giờ là ba giờ.', ko: '지금 3시예요.', ok: false, why: '목적지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Bảy giờ kém mười lăm tối nay, sáng mai tám giờ rưỡi đến Huế.', ko: '오늘 저녁 7시 15분 전(6:45)에 출발해서, 내일 아침 8시 반에 후에에 도착해요.'},
    {who: 'me', opts: [
      {es: 'Bảy giờ mười lăm ạ?', ko: '7시 15분이요?', ok: false, why: 'kém mười lăm(15분 전)을 mười lăm(15분 후)으로 착각했어요.'},
      {es: 'Dạ. Thế sáng mai có tàu không ạ?', ko: '네. 그럼 내일 아침에도 기차 있어요?', ok: true}
    ]},
    {who: 'npc', es: 'Có, sáng mai có một chuyến lúc sáu giờ và một chuyến lúc chín giờ.', ko: '네, 내일 아침 6시에 한 편, 9시에 한 편 있어요.'},
    {who: 'me', opts: [
      {es: 'Ngày mai là Chủ nhật.', ko: '내일은 일요일이에요.', ok: false, why: '어떤 기차로 할지 선택해야 해요.'},
      {es: 'Cho tôi một vé tuần trước.', ko: '지난주 표 한 장 주세요.', ok: false, why: '과거의 기차표는 살 수 없어요!'},
      {es: 'Cho tôi một vé chín giờ sáng mai.', ko: '내일 아침 9시 표 한 장 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Vé của anh đây. Sân ga số ba. Chúc anh đi đường bình an!', ko: '표 여기 있습니다. 3번 승강장이에요. 안전한 여행 되세요!'}
  ]}
});
