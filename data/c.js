window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 19. 사람 만나기 ───────── */
window.VAMOS.chapters.push({
  id: 'meeting', part: 'social', no: 19, emoji: '🤝',
  ko: '사람 만나기', es: 'Làm quen', en: 'Meeting People',
  scene: '하노이 구시가지 호스텔의 공용 주방에서 다른 여행자를 처음 만났습니다. 인사하고, 이름·국적·직업을 주고받으며 자연스럽게 대화를 이어가 보세요.',
  goals: ['상황에 맞게 인사하고 작별 인사하기', '이름·출신·나이·직업 묻고 답하기', '상대에 따라 bạn / anh / chị / em 호칭 골라 쓰기'],
  phrases: [
    {es: 'Xin chào!', ko: '안녕하세요!', pr: '씬 짜오', mk: 'short'},
    {es: 'Chào bạn! Bạn khỏe không?', ko: '안녕! 잘 지내?', pr: '짜오 반! 반 퀘 콩'},
    {es: 'Bạn tên là gì?', ko: '이름이 뭐예요? (또래에게)', pr: '반 뗀 라 지', mk: 'qa', ans: {es: 'Mình tên là Minji. Còn bạn?', ko: '저는 민지예요. 당신은요?'}},
    {es: 'Rất vui được gặp bạn.', ko: '만나서 반가워요.', pr: '젓 부이 드억 갑 반', mk: 'short'},
    {es: 'Bạn là người nước nào?', ko: '어느 나라 사람이에요?', pr: '반 라 응어이 느억 나오', mk: 'qa', ans: {es: 'Mình là người Hàn Quốc, đến từ Seoul.', ko: '한국 사람이고 서울에서 왔어요.'}},
    {es: 'Bạn làm nghề gì?', ko: '무슨 일 하세요?', pr: '반 람 응에 지', mk: 'listen'},
    {es: 'Mình làm ở một công ty công nghệ thông tin.', ko: 'IT 회사에서 일해요.', pr: '민 람 어 못 꽁 띠 꽁 응에 통 띤'},
    {es: 'Bạn bao nhiêu tuổi?', ko: '몇 살이에요?', pr: '반 바오 니에우 뚜오이', mk: 'listen'},
    {es: 'Bạn đã lập gia đình chưa?', ko: '결혼하셨어요?', pr: '반 다 럽 자 딘 쯔어'},
    {es: 'Đây là bạn mình, tên là Lan.', ko: '이쪽은 제 친구 란이에요.', pr: '더이 라 반 민, 뗀 라 란'},
    {es: 'Hẹn gặp lại!', ko: '또 만나요!', pr: '핸 갑 라이', mk: 'short'},
    {es: 'Ông / Bà / Anh / Chị / Em', ko: '할아버지뻘 남성 / 할머니뻘 여성 / 나보다 조금 위 남성 / 나보다 조금 위 여성 / 나보다 어린 사람', pr: '옹 / 바 / 아인 / 찌 / 앰', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '베트남어에는 하나로 통하는 "너"가 없어요. 상대의 나이·성별에 따라 anh(조금 위 남성), chị(조금 위 여성), em(나보다 어린 사람), ông·bà(할아버지·할머니뻘)를 고르고, 친구 사이는 bạn이라고 해요. 나는 tôi(중립)·mình(친근)이에요. 그래서 처음 만나 나이를 묻는 건 실례가 아니라 호칭을 정하려는 자연스러운 질문이에요.'},
    {mk: 'culture', ko: '처음 만나면 가볍게 악수하거나 미소 지으며 고개를 살짝 숙여요. 볼 인사는 하지 않고, 이성 간에는 여성이 먼저 손을 내밀 때 악수하는 게 무난해요.'},
    {mk: 'lang', ko: '"chưa?"는 "벌써 ~했어요?"를 묻는 단골 어미예요. "Bạn ăn cơm chưa?"(밥 먹었어?)는 안부 인사처럼 쓰이고, 대답은 "Rồi"(먹었어요) 또는 "Chưa"(아직요)예요.'}
  ],
  vocab: [
    {es: 'tên', ko: '이름'}, {es: 'họ', ko: '성'}, {es: 'tuổi', ko: '나이'},
    {es: 'nghề nghiệp', ko: '직업'}, {es: 'sinh viên', ko: '대학생'}, {es: 'gia đình', ko: '가족'},
    {es: 'anh trai', ko: '형, 오빠'}, {es: 'chị gái', ko: '누나, 언니'}, {es: 'con trai', ko: '아들'},
    {es: 'con gái', ko: '딸'}, {es: 'đất nước', ko: '나라'}, {es: 'thành phố', ko: '도시'}
  ],
  quiz: [
    {q: '처음 만난 할머니뻘 민박 주인에게 이름을 물을 때 가장 알맞은 표현은?', opts: ['Bạn tên là gì?', 'Bà tên là gì ạ?', 'Em tên là gì?', 'Anh tên là gì?'], a: 1, ex: '할머니뻘 여성에게는 bà를 쓰고, 끝에 ạ를 붙이면 더 공손해요.'},
    {q: '"Bạn là người nước nào?"에 대한 알맞은 대답은?', opts: ['Mình ba mươi tuổi.', 'Mình tên là Jun.', 'Mình là người Hàn Quốc.', 'Mình là giáo viên.'], a: 2, ex: '국적을 물었으니 "là người + 나라"로 답해요.'},
    {q: '나보다 어려 보이는 카페 직원을 부를 때는?', opts: ['Ông ơi!', 'Bà ơi!', 'Chị ơi!', 'Em ơi!'], a: 3, ex: '나보다 어린 사람은 em, 부를 때는 뒤에 ơi를 붙여요.'},
    {q: '"Bạn làm nghề gì?"는 무엇을 묻는 질문일까요?', opts: ['직업', '나이', '취미', '주소'], a: 0, ex: 'nghề = 직업, làm = 하다.'},
    {q: '"Bạn ăn cơm chưa?"라는 인사에 이미 밥을 먹었다면?', opts: ['Chưa.', 'Rồi, cảm ơn bạn.', 'Không có.', 'Hẹn gặp lại.'], a: 1, ex: '이미 했으면 Rồi, 아직이면 Chưa로 답해요.'}
  ],
  poll: {q: '여행지에서 처음 만난 사람과 대화를 시작할 때 가장 먼저 꺼내는 주제는?', opts: ['🌍 어디서 왔는지', '🗺️ 여행 코스', '🍜 맛집 정보', '💼 하는 일', '⚽ 스포츠·취미']},
  write: {prompt: '나를 소개하는 문장을 써 보세요. 이름·국적·직업 중 두 가지 이상을 넣어 보세요.', pattern: 'Mình tên là ___, mình là người ___.', hint: '직업은 "Mình là + 직업" 또는 "Mình làm ở + 장소"로 이어 붙여요.', example: 'Mình tên là Jiho, mình là người Hàn Quốc. Mình là y tá.'},
  dialog: {title: '호스텔 주방에서 첫 만남', lines: [
    {who: 'npc', es: 'Chào bạn! Mình là Minh. Bạn tên là gì?', ko: '안녕! 난 민이야. 너는 이름이 뭐야?'},
    {who: 'me', opts: [
      {es: 'Mình hai mươi lăm tuổi.', ko: '나는 스물다섯 살이야.', ok: false, why: '이름을 물었는데 나이로 답했어요.'},
      {es: 'Mình tên là Sora. Rất vui được gặp bạn!', ko: '난 소라야. 만나서 반가워!', ok: true},
      {es: 'Tạm biệt Minh!', ko: '잘 가, 민!', ok: false, why: '만나자마자 작별 인사는 어색해요.'}
    ]},
    {who: 'npc', es: 'Mình cũng rất vui! Bạn là người nước nào?', ko: '나도 반가워! 어느 나라 사람이야?'},
    {who: 'me', opts: [
      {es: 'Mình là người Hàn Quốc. Còn bạn?', ko: '한국 사람이야. 너는?', ok: true},
      {es: 'Mình khỏe, cảm ơn bạn.', ko: '잘 지내, 고마워.', ok: false, why: '안부가 아니라 국적을 물었어요.'}
    ]},
    {who: 'npc', es: 'Mình là người Huế. Bạn làm nghề gì?', ko: '나는 후에 사람이야. 너는 무슨 일 해?'},
    {who: 'me', opts: [
      {es: 'Mình thích ăn phở.', ko: '나는 쌀국수를 좋아해.', ok: false, why: '직업 질문에 음식 취향으로 답했어요.'},
      {es: 'Mình cũng là người Huế.', ko: '나도 후에 사람이야.', ok: false, why: '후에는 민의 고향이지, 한국에서 온 나의 이야기가 아니에요.'},
      {es: 'Mình là nhà thiết kế đồ họa. Còn bạn?', ko: '그래픽 디자이너야. 너는?', ok: true}
    ]},
    {who: 'npc', es: 'Mình là giáo viên âm nhạc. Thôi, mình đi ăn tối đây. Hẹn gặp lại nhé!', ko: '나는 음악 선생님이야. 자, 저녁 먹으러 갈게. 또 보자!'},
    {who: 'me', opts: [
      {es: 'Chào buổi sáng!', ko: '좋은 아침!', ok: false, why: '저녁에 헤어지는 상황에는 작별 인사가 맞아요.'},
      {es: 'Hẹn gặp lại Minh! Chúc bạn ăn ngon!', ko: '또 보자, 민! 맛있게 먹어!', ok: true}
    ]}
  ]}
});

/* ───────── 20. 관심사 ───────── */
window.VAMOS.chapters.push({
  id: 'interests', part: 'social', no: 20, emoji: '🎨',
  ko: '관심사', es: 'Sở thích', en: 'Interests',
  scene: '호찌민시 1군의 한 카페에서 열린 언어교환 모임에 참석했습니다. 취미·음악·영화·책 이야기를 나누며 공통 관심사를 찾아보세요.',
  goals: ['취미와 여가 활동을 묻고 답하기', 'thích / rất thích / không thích lắm으로 좋고 싫음의 정도 표현하기', '"Mình cũng vậy!"로 공감하며 대화 이어가기'],
  phrases: [
    {es: 'Sở thích của bạn là gì?', ko: '취미가 뭐예요?', pr: '써 틱 꾸어 반 라 지', mk: 'qa', ans: {es: 'Mình thích chụp ảnh và đi du lịch.', ko: '사진 찍기와 여행을 좋아해요.'}},
    {es: 'Lúc rảnh bạn hay làm gì?', ko: '한가할 때 주로 뭐 해요?', pr: '룩 자인 반 하이 람 지'},
    {es: 'Mình thích nghe nhạc.', ko: '음악 듣는 걸 좋아해요.', pr: '민 틱 응애 냑'},
    {es: 'Bạn có thích xem phim không?', ko: '영화 보는 거 좋아해요?', pr: '반 꺼 틱 쌤 핌 콩', mk: 'qa', ans: {es: 'Có, mình rất thích phim Hàn Quốc.', ko: '네, 한국 영화를 정말 좋아해요.'}},
    {es: 'Bạn thích loại nhạc nào?', ko: '어떤 음악 좋아해요?', pr: '반 틱 로아이 냑 나오'},
    {es: 'Mình hay đọc sách vào buổi tối.', ko: '저녁에 책을 자주 읽어요.', pr: '민 하이 독 사익 바오 부오이 또이'},
    {es: 'Mình cũng vậy!', ko: '나도 그래요!', pr: '민 꿍 버이', mk: 'short'},
    {es: 'Mình không thích lắm.', ko: '별로 안 좋아해요.', pr: '민 콩 틱 람', mk: 'short'},
    {es: 'Bạn có biết nấu ăn không?', ko: '요리할 줄 알아요?', pr: '반 꺼 비엣 너우 안 콩'},
    {es: 'Mình đang học tiếng Việt.', ko: '베트남어를 배우고 있어요.', pr: '민 당 혹 띠엥 비엣'},
    {es: 'Câu lạc bộ trao đổi ngôn ngữ', ko: '언어교환 모임 (안내문)', pr: '꺼우 락 보 짜오 도이 응온 응으', mk: 'look'},
    {es: 'Dạo này bạn đang xem phim gì?', ko: '요즘 무슨 영화(드라마) 봐요?', pr: '자오 나이 반 당 쌤 핌 지', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"thích + 동사/명사"로 좋아하는 것을 말하고, rất thích(아주 좋아해요), không thích lắm(별로예요), ghét(싫어해요)으로 정도를 조절해요. "hay"는 "자주"라는 뜻이라 "Mình hay đi bơi"는 "수영하러 자주 가요"예요.'},
    {mk: 'culture', ko: '베트남은 K-팝과 한국 드라마의 인기가 아주 높아서, 한국인이라고 하면 좋아하는 가수·배우 이야기로 대화가 쉽게 이어져요. 반대로 상대가 좋아하는 베트남 가수나 영화를 물어보면 대화가 훨씬 풍성해져요.'},
    {mk: 'culture', ko: '수상인형극(múa rối nước)은 논의 물 위에서 인형을 움직이던 북부 농촌에서 시작된 전통 공연이에요. 하노이 호안끼엠 호수 근처 극장이 유명해서 여행자들이 많이 찾아요.'}
  ],
  vocab: [
    {es: 'sở thích', ko: '취미'}, {es: 'âm nhạc', ko: '음악'}, {es: 'phim', ko: '영화'},
    {es: 'sách', ko: '책'}, {es: 'thể thao', ko: '스포츠'}, {es: 'chụp ảnh', ko: '사진 찍기'},
    {es: 'nấu ăn', ko: '요리'}, {es: 'vẽ', ko: '그림 그리기'}, {es: 'nhảy', ko: '춤추기'},
    {es: 'du lịch', ko: '여행'}, {es: 'ca sĩ', ko: '가수'}, {es: 'diễn viên', ko: '배우'}
  ],
  quiz: [
    {q: '"취미가 뭐예요?"는?', opts: ['Bạn làm nghề gì?', 'Bạn tên là gì?', 'Bạn bao nhiêu tuổi?', 'Sở thích của bạn là gì?'], a: 3, ex: 'sở thích = 취미.'},
    {q: '상대가 "Mình thích cà phê."라고 할 때 "나도요!"는?', opts: ['Mình cũng vậy!', 'Mình không biết.', 'Mình rất mệt.', 'Hẹn gặp lại!'], a: 0, ex: 'cũng = ~도, vậy = 그렇다.'},
    {q: '"Mình không thích lắm."의 뜻은?', opts: ['정말 좋아해요.', '별로 안 좋아해요.', '아주 싫어해요.', '좋아하게 됐어요.'], a: 1, ex: 'không … lắm = 별로 ~하지 않다.'},
    {q: '"Lúc rảnh bạn hay làm gì?"에서 hay의 뜻은?', opts: ['재미있는', '아니면', '자주', '빨리'], a: 2, ex: '동사 앞의 hay는 "자주"라는 뜻이에요.'},
    {q: '"베트남어를 배우고 있어요"는?', opts: ['Mình đã học tiếng Việt.', 'Mình sẽ học tiếng Việt.', 'Mình không học tiếng Việt.', 'Mình đang học tiếng Việt.'], a: 3, ex: 'đang = ~하는 중, đã = 과거, sẽ = 미래.'}
  ],
  poll: {q: '베트남에서 가장 체험해 보고 싶은 문화 활동은?', opts: ['🎭 수상인형극', '👗 아오자이 입고 사진', '🍜 쿠킹 클래스', '☕ 커피 투어', '🎤 노래방', '🏮 등불 만들기']},
  write: {prompt: '내 취미를 소개하는 문장을 써 보세요.', pattern: 'Lúc rảnh mình thích ___.', hint: 'nghe nhạc / đọc sách / chụp ảnh / nấu ăn 등을 넣고, "và"로 두 가지를 이어 보세요.', example: 'Lúc rảnh mình thích đi bộ và chụp ảnh.'},
  dialog: {title: '언어교환 모임에서 취미 이야기', lines: [
    {who: 'npc', es: 'Chào bạn! Mình là Linh. Sở thích của bạn là gì?', ko: '안녕! 난 린이야. 너는 취미가 뭐야?'},
    {who: 'me', opts: [
      {es: 'Mình thích nghe nhạc và xem phim.', ko: '음악 듣기와 영화 보기를 좋아해.', ok: true},
      {es: 'Mình là người Hàn Quốc.', ko: '나는 한국 사람이야.', ok: false, why: '국적이 아니라 취미를 물었어요.'},
      {es: 'Một trăm nghìn.', ko: '10만 동.', ok: false, why: '가격 이야기가 아니에요.'}
    ]},
    {who: 'npc', es: 'Ồ, mình cũng vậy! Bạn thích loại nhạc nào?', ko: '오, 나도야! 어떤 음악 좋아해?'},
    {who: 'me', opts: [
      {es: 'Mình không biết nấu ăn.', ko: '나는 요리할 줄 몰라.', ok: false, why: '음악 장르를 물었어요.'},
      {es: 'Mình rất thích nhạc jazz.', ko: '재즈를 정말 좋아해.', ok: true}
    ]},
    {who: 'npc', es: 'Hay quá! Thứ Bảy này có buổi nhạc jazz ở quận Một. Bạn có muốn đi không?', ko: '좋다! 이번 토요일에 1군에서 재즈 공연이 있어. 같이 갈래?'},
    {who: 'me', opts: [
      {es: 'Mình không thích lắm.', ko: '별로 안 좋아해.', ok: false, why: '방금 재즈를 정말 좋아한다고 했어요. 앞뒤가 안 맞아요.'},
      {es: 'Có, mình muốn đi lắm! Mấy giờ?', ko: '응, 정말 가고 싶어! 몇 시야?', ok: true},
      {es: 'Mình thích phở.', ko: '나는 쌀국수를 좋아해.', ok: false, why: '초대에 대한 대답이 아니에요.'}
    ]},
    {who: 'npc', es: 'Tám giờ tối thứ Bảy nhé.', ko: '토요일 저녁 8시야.'},
    {who: 'me', opts: [
      {es: 'Được, hẹn gặp bạn thứ Bảy!', ko: '좋아, 토요일에 보자!', ok: true},
      {es: 'Chào buổi sáng!', ko: '좋은 아침!', ok: false, why: '약속을 정했으니 "그때 보자"로 마무리해요.'}
    ]}
  ]}
});

/* ───────── 21. 감정과 의견 ───────── */
window.VAMOS.chapters.push({
  id: 'feelings', part: 'social', no: 21, emoji: '😊',
  ko: '감정과 의견', es: 'Cảm xúc và ý kiến', en: 'Feelings & Opinions',
  widget: 'feelings',
  scene: '하루 종일 호이안 구시가지를 걸어 다닌 뒤, 함께 투어한 사람들과 강가 카페에서 오늘 기분과 감상을 나눕니다. 감정과 의견을 정확하게 표현해 보세요.',
  goals: ['기분과 감정을 형용사로 말하기', '"Mình nghĩ là…"로 의견 말하기', '동의·부분 동의·반대를 부드럽게 표현하기'],
  phrases: [
    {es: 'Hôm nay bạn thấy thế nào?', ko: '오늘 기분 어때요?', pr: '홈 나이 반 터이 테 나오', mk: 'qa', ans: {es: 'Mình hơi mệt nhưng rất vui.', ko: '좀 피곤하지만 아주 즐거워요.'}},
    {es: 'Vui quá!', ko: '너무 즐거워요!', pr: '부이 꽈', mk: 'short'},
    {es: 'Mình mệt quá.', ko: '너무 피곤해요.', pr: '민 멧 꽈'},
    {es: 'Phố cổ đẹp quá!', ko: '구시가지 정말 예뻐요!', pr: '포 꼬 댑 꽈'},
    {es: 'Mình thấy hơi lo.', ko: '조금 걱정돼요.', pr: '민 터이 허이 로'},
    {es: 'Bạn nghĩ sao về Hội An?', ko: '호이안 어떻게 생각해요?', pr: '반 응이 사오 베 호이 안', mk: 'qa', ans: {es: 'Mình nghĩ là Hội An rất lãng mạn.', ko: '호이안은 정말 낭만적인 것 같아요.'}},
    {es: 'Mình nghĩ là…', ko: '제 생각에는…', pr: '민 응이 라'},
    {es: 'Mình đồng ý.', ko: '동의해요.', pr: '민 동 이', mk: 'short'},
    {es: 'Mình không đồng ý lắm.', ko: '별로 동의하지 않아요.', pr: '민 콩 동 이 람'},
    {es: 'Cái đó còn tùy.', ko: '그건 경우에 따라 달라요.', pr: '까이 더 껀 뚜이'},
    {es: 'Hội An – Di sản văn hóa thế giới', ko: '호이안 – 세계문화유산 (안내판)', pr: '호이 안 – 지 산 반 화 테 저이', mk: 'look'},
    {es: 'Trời ơi, nóng quá!', ko: '세상에, 너무 더워요!', pr: '쩌이 어이, 농 꽈', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"quá"를 형용사 뒤에 붙이면 "너무 ~해요!"라는 감탄이 돼요: đẹp quá(너무 예뻐요), ngon quá(너무 맛있어요), mệt quá(너무 피곤해요). 형용사 앞에 rất을 쓰면 "아주 ~하다"로 조금 더 차분한 표현이에요.'},
    {mk: 'culture', ko: '베트남 사람들은 대놓고 강하게 반대하기보다 웃으며 돌려 말하는 편이에요. "Cũng được"(그럭저럭 괜찮아요)이나 "Để mình nghĩ thêm"(좀 더 생각해 볼게요)은 사실상 완곡한 거절일 때도 있어요.'},
    {mk: 'lang', ko: '"Trời ơi!"(직역: 하늘이시여!)는 "세상에!/어머나!" 같은 감탄사예요. 놀람·기쁨·짜증 모두에 쓰여서 베트남 어디서나 하루에도 여러 번 듣게 돼요.'}
  ],
  vocab: [
    {es: 'vui', ko: '즐거운, 기쁜'}, {es: 'buồn', ko: '슬픈'}, {es: 'mệt', ko: '피곤한'},
    {es: 'lo lắng', ko: '걱정하는, 긴장한'}, {es: 'hào hứng', ko: '신나는, 들뜬'}, {es: 'bình tĩnh', ko: '차분한'},
    {es: 'đói', ko: '배고픈'}, {es: 'thú vị', ko: '흥미로운, 재미있는'}, {es: 'ý kiến', ko: '의견'},
    {es: 'cảm xúc', ko: '감정'}, {es: 'ngạc nhiên', ko: '놀란'}, {es: 'thoải mái', ko: '편안한'}
  ],
  quiz: [
    {q: '"구시가지 정말 예뻐요!"에 맞는 것은?', opts: ['Phố cổ đẹp quá!', 'Phố cổ ở đâu?', 'Phố cổ mệt quá!', 'Phố cổ không đẹp.'], a: 0, ex: '형용사 + quá = 너무 ~해요!'},
    {q: '"Mình đồng ý."의 뜻은?', opts: ['잘 모르겠어요.', '반대해요.', '동의해요.', '경우에 따라 달라요.'], a: 2, ex: 'đồng ý = 동의하다.'},
    {q: '"그건 경우에 따라 달라요"는?', opts: ['Mình đồng ý.', 'Cái đó còn tùy.', 'Mình nghĩ là đúng.', 'Vui quá!'], a: 1, ex: 'tùy = ~에 달려 있다.'},
    {q: '"Bạn nghĩ sao về Hội An?"은 무엇을 묻나요?', opts: ['호이안까지 거리', '호이안 가는 방법', '호이안에 간 날짜', '호이안에 대한 생각'], a: 3, ex: 'nghĩ = 생각하다, về = ~에 대해.'},
    {q: '"Mình thấy hơi lo."의 기분은?', opts: ['조금 걱정됨', '아주 신남', '배고픔', '편안함'], a: 0, ex: 'hơi = 조금, lo = 걱정하다.'}
  ],
  poll: {q: '지금 이 순간, 여러분의 기분은?', opts: ['😄 Vui (즐거움)', '😌 Thoải mái (편안)', '😴 Mệt (피곤)', '🤩 Hào hứng (신남)', '😰 Lo lắng (긴장)']},
  write: {prompt: '여행지에 대한 나의 의견을 한 문장으로 써 보세요.', pattern: 'Mình nghĩ là ___.', hint: '의견 끝에 quá나 lắm을 붙여 감정을 더해 보세요.', example: 'Mình nghĩ là cà phê Việt Nam ngon lắm.'},
  dialog: {title: '투어 후 강가 카페에서 감상 나누기', lines: [
    {who: 'npc', es: 'Hôm nay đi bộ nhiều quá! Bạn thấy thế nào?', ko: '오늘 정말 많이 걸었네요! 기분 어때요?'},
    {who: 'me', opts: [
      {es: 'Mình hơi mệt nhưng rất vui.', ko: '좀 피곤하지만 아주 즐거워요.', ok: true},
      {es: 'Mình là người Hàn Quốc.', ko: '저는 한국 사람이에요.', ok: false, why: '국적이 아니라 기분을 물었어요.'}
    ]},
    {who: 'npc', es: 'Mình cũng vậy. Bạn nghĩ sao về phố cổ Hội An?', ko: '저도요. 호이안 구시가지는 어떻게 생각해요?'},
    {who: 'me', opts: [
      {es: 'Ba giờ chiều.', ko: '오후 3시요.', ok: false, why: '시간이 아니라 의견을 물었어요.'},
      {es: 'Mình nghĩ là phố cổ rất đẹp, nhất là buổi tối có đèn lồng.', ko: '구시가지 정말 예쁜 것 같아요. 특히 등불이 켜진 저녁이요.', ok: true},
      {es: 'Mình không biết bơi.', ko: '저는 수영을 못 해요.', ok: false, why: '대화 주제와 상관없는 말이에요.'}
    ]},
    {who: 'npc', es: 'Đúng vậy! Nhưng mình thấy ở đây hơi đông khách du lịch.', ko: '맞아요! 그런데 여기 관광객이 좀 많은 것 같아요.'},
    {who: 'me', opts: [
      {es: 'Vui quá! Mình đói rồi.', ko: '너무 신나요! 저 배고파요.', ok: false, why: '상대 의견에 대한 반응이 아니에요.'},
      {es: 'Cái đó còn tùy. Buổi sáng sớm thì yên tĩnh lắm.', ko: '그건 때에 따라 달라요. 이른 아침엔 아주 조용해요.', ok: true}
    ]},
    {who: 'npc', es: 'Ý hay đấy! Mai mình dậy sớm đi chụp ảnh nhé.', ko: '좋은 생각이에요! 내일 일찍 일어나서 사진 찍으러 가요.'},
    {who: 'me', opts: [
      {es: 'Mình đồng ý! Hẹn sáu giờ sáng nhé.', ko: '좋아요! 아침 6시에 만나요.', ok: true},
      {es: 'Trời ơi, mình buồn quá.', ko: '세상에, 너무 슬퍼요.', ok: false, why: '좋은 제안에 갑자기 슬프다고 하면 어색해요.'}
    ]}
  ]}
});

/* ───────── 22. 외출·약속 ───────── */
window.VAMOS.chapters.push({
  id: 'goingout', part: 'social', no: 22, emoji: '🌃',
  ko: '외출·약속', es: 'Đi chơi', en: 'Going Out',
  scene: '하노이에서 사귄 현지 친구가 오늘 밤 함께 나가자고 합니다. 갈 곳을 정하고, 초대에 응하거나 거절하고, 만날 시간과 장소를 약속해 보세요.',
  goals: ['시간이 있는지 묻고 함께 가자고 제안하기', '초대를 받아들이거나 정중하게 거절하기', '만날 시간과 장소 정하기'],
  phrases: [
    {es: 'Tối nay bạn có rảnh không?', ko: '오늘 밤 시간 있어?', pr: '또이 나이 반 꺼 자인 콩', mk: 'qa', ans: {es: 'Có, mình rảnh. Đi đâu thế?', ko: '응, 시간 있어. 어디 가?'}},
    {es: 'Mình đi uống bia hơi nhé!', ko: '비아허이(생맥주) 마시러 가자!', pr: '민 디 우옹 비어 허이 녜'},
    {es: 'Bạn muốn đi đâu?', ko: '어디 가고 싶어?', pr: '반 무온 디 더우'},
    {es: 'Mấy giờ mình gặp nhau?', ko: '몇 시에 만날까?', pr: '머이 저 민 갑 냐우', mk: 'qa', ans: {es: 'Bảy giờ tối nhé.', ko: '저녁 7시에 보자.'}},
    {es: 'Gặp nhau ở đâu?', ko: '어디서 만나?', pr: '갑 냐우 어 더우'},
    {es: 'Mình đón bạn ở khách sạn nhé.', ko: '호텔로 데리러 갈게.', pr: '민 던 반 어 카익 산 녜'},
    {es: 'Ý hay đấy!', ko: '좋은 생각이야!', pr: '이 하이 더이', mk: 'short'},
    {es: 'Tiếc quá, tối nay mình bận rồi.', ko: '아쉽다, 오늘 밤엔 일이 있어.', pr: '띠엑 꽈, 또이 나이 민 번 조이'},
    {es: 'Để hôm khác nhé?', ko: '다른 날 할까?', pr: '데 홈 칵 녜'},
    {es: 'Một, hai, ba, dô!', ko: '하나, 둘, 셋, 건배!', pr: '못, 하이, 바, 조', mk: 'short'},
    {es: 'Phố bia Tạ Hiện', ko: '따히엔 맥주 거리 (표지판)', pr: '포 비어 따 히엔', mk: 'look'},
    {es: 'Quán này đông quá, mình đi chỗ khác đi.', ko: '여기 너무 붐빈다, 다른 데 가자.', pr: '꽌 나이 동 꽈, 민 디 쪼 칵 디', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '문장 끝 "nhé"는 "~하자, 알았지?"처럼 부드럽게 제안하거나 확인하는 말이고, 끝의 "đi"는 "~하자!"라는 적극적인 권유예요: Mình đi thôi!(가자!), Ăn đi!(먹어!)'},
    {mk: 'culture', ko: '하노이의 bia hơi는 그날 만든 생맥주를 낮은 플라스틱 의자에 앉아 저렴하게 마시는 문화예요. 건배할 때는 "Một, hai, ba, dô!"를 외치며 잔을 부딪치고 눈을 맞춰요. 술을 마신 뒤에는 오토바이 대신 택시나 차량 호출 앱을 이용하세요.'},
    {mk: 'culture', ko: '하노이 호안끼엠 호수 주변은 주말(금~일) 저녁에 차량을 통제하는 보행자 거리(phố đi bộ)가 되어 거리 공연과 산책하는 사람들로 북적여요. 친구와 가볍게 만나기 좋은 장소예요.'}
  ],
  vocab: [
    {es: 'quán bar', ko: '바, 술집'}, {es: 'quán bia', ko: '맥줏집'}, {es: 'quán cà phê', ko: '카페'},
    {es: 'rạp chiếu phim', ko: '영화관'}, {es: 'buổi hòa nhạc', ko: '콘서트'}, {es: 'karaoke', ko: '노래방'},
    {es: 'lời mời', ko: '초대'}, {es: 'cuộc hẹn', ko: '약속'}, {es: 'tối nay', ko: '오늘 밤'},
    {es: 'cuối tuần', ko: '주말'}, {es: 'phố đi bộ', ko: '보행자 거리'}, {es: 'chợ đêm', ko: '야시장'}
  ],
  quiz: [
    {q: '"오늘 밤 시간 있어?"는?', opts: ['Tối nay bạn có rảnh không?', 'Tối nay bạn đi đâu?', 'Tối nay mấy giờ?', 'Tối nay bạn ăn gì?'], a: 0, ex: 'rảnh = 한가하다, 시간이 있다.'},
    {q: '초대를 정중하게 거절하는 표현은?', opts: ['Ý hay đấy!', 'Một, hai, ba, dô!', 'Tiếc quá, tối nay mình bận rồi.', 'Mình đi uống bia hơi nhé!'], a: 2, ex: 'tiếc quá = 아쉽다, bận = 바쁘다.'},
    {q: '"Gặp nhau ở đâu?"는 무엇을 정하는 질문?', opts: ['만날 시간', '만날 장소', '같이 갈 사람', '내야 할 돈'], a: 1, ex: 'ở đâu = 어디에서.'},
    {q: '건배할 때 외치는 말은?', opts: ['Cẩn thận!', 'Hẹn gặp lại!', 'Trời ơi!', 'Một, hai, ba, dô!'], a: 3, ex: '"하나, 둘, 셋, 마셔!"라는 뜻의 건배 구호예요.'},
    {q: '문장 끝 "nhé"의 느낌은?', opts: ['부드러운 제안·확인', '강한 명령', '과거 시제', '부정'], a: 0, ex: 'Mình đi nhé! = 우리 가자, 응?'}
  ],
  poll: {q: '베트남 도시에서 보내고 싶은 밤은?', opts: ['🍺 비아허이 거리', '🌃 루프톱 바 야경', '🎤 노래방', '🛵 야시장 먹방', '🎶 라이브 카페', '🚶 호숫가 산책']},
  write: {prompt: '친구에게 오늘 밤 할 일을 제안하는 문장을 써 보세요.', pattern: 'Tối nay mình đi ___ nhé!', hint: 'ăn bún chả / uống cà phê / xem phim / hát karaoke 등을 넣어 보세요.', example: 'Tối nay mình đi ăn bún chả nhé!'},
  dialog: {title: '현지 친구와 오늘 밤 약속 잡기', lines: [
    {who: 'npc', es: 'Alô, mình Tuấn đây! Tối nay bạn có rảnh không?', ko: '여보세요, 나 뚜언이야! 오늘 밤 시간 있어?'},
    {who: 'me', opts: [
      {es: 'Mình ba mươi tuổi.', ko: '나 서른 살이야.', ok: false, why: '나이가 아니라 시간이 있는지 물었어요.'},
      {es: 'Có, mình rảnh. Đi đâu thế?', ko: '응, 시간 있어. 어디 가?', ok: true}
    ]},
    {who: 'npc', es: 'Mình đi uống bia hơi ở phố Tạ Hiện nhé!', ko: '따히엔 거리에 비아허이 마시러 가자!'},
    {who: 'me', opts: [
      {es: 'Mình không biết nấu ăn.', ko: '나는 요리할 줄 몰라.', ok: false, why: '요리 이야기가 아니라 같이 나가자는 제안이에요.'},
      {es: 'Ý hay đấy! Mấy giờ mình gặp nhau?', ko: '좋은 생각이야! 몇 시에 만날까?', ok: true},
      {es: 'Cảm ơn, tôi đến đây công tác.', ko: '감사합니다, 저는 출장으로 왔습니다.', ok: false, why: '친구의 초대에 대한 대답이 아니에요.'}
    ]},
    {who: 'npc', es: 'Bảy giờ tối nhé. Mình đón bạn ở khách sạn.', ko: '저녁 7시 어때. 호텔로 데리러 갈게.'},
    {who: 'me', opts: [
      {es: 'Được, cảm ơn bạn! Khách sạn của mình ở phố Hàng Bạc.', ko: '좋아, 고마워! 내 호텔은 항박 거리에 있어.', ok: true},
      {es: 'Tiếc quá, mình không có tiền.', ko: '아쉽다, 나 돈이 없어.', ok: false, why: '방금 가겠다고 했어요. 앞뒤가 맞게 장소를 알려 줘요.'}
    ]},
    {who: 'npc', es: 'Ok! Hẹn gặp bạn lúc bảy giờ nhé.', ko: '오케이! 7시에 보자.'},
    {who: 'me', opts: [
      {es: 'Chúc mừng năm mới!', ko: '새해 복 많이 받아!', ok: false, why: '설날 인사는 이 상황에 맞지 않아요.'},
      {es: 'Ừ, hẹn gặp lại nhé!', ko: '응, 이따 봐!', ok: true}
    ]}
  ]}
});

/* ───────── 23. 로맨스 ───────── */
window.VAMOS.chapters.push({
  id: 'romance', part: 'social', no: 23, emoji: '💌',
  ko: '로맨스', es: 'Hẹn hò', en: 'Romance',
  scene: '"사랑의 도시"라 불리는 고원 도시 달랏에서 마음이 잘 맞는 여행 친구를 만났습니다. 예의 바르게 커피를 제안하고, 칭찬하고, 거절할 때도 상대를 존중하는 표현을 익혀 보세요.',
  goals: ['커피나 산책을 정중하게 제안하기', '상대를 기분 좋게 하는 칭찬과 연락처 교환하기', '부담 없이 거절하고 거절을 존중하기'],
  phrases: [
    {es: 'Bạn có muốn đi uống cà phê với mình không?', ko: '나랑 커피 마시러 갈래요?', pr: '반 꺼 무온 디 우옹 까 페 버이 민 콩', mk: 'qa', ans: {es: 'Có, mình rất muốn!', ko: '응, 좋아요!'}},
    {es: 'Mình rất vui khi nói chuyện với bạn.', ko: '이야기 나눠서 정말 즐거워요.', pr: '민 젓 부이 키 너이 쭈옌 버이 반'},
    {es: 'Bạn cười đẹp lắm.', ko: '웃는 모습이 정말 예뻐요.', pr: '반 끄어이 댑 람', mk: 'short'},
    {es: 'Cho mình xin Zalo của bạn được không?', ko: '잘로(메신저) 연락처 알려 줄래요?', pr: '쩌 민 씬 잘로 꾸어 반 드억 콩'},
    {es: 'Mai mình gặp lại nhé?', ko: '내일 또 만날까요?', pr: '마이 민 갑 라이 녜'},
    {es: 'Mình thích nói chuyện với bạn.', ko: '당신과 이야기하는 게 좋아요.', pr: '민 틱 너이 쭈옌 버이 반'},
    {es: 'Mình nhớ bạn.', ko: '보고 싶어요.', pr: '민 녀 반'},
    {es: 'Cảm ơn, nhưng mình có người yêu rồi.', ko: '고마워요, 하지만 애인이 있어요.', pr: '깜 언, 녕 민 꺼 응어이 이에우 조이', mk: 'short'},
    {es: 'Mình chỉ muốn làm bạn thôi.', ko: '그냥 친구로 지내고 싶어요.', pr: '민 찌 무온 람 반 토이'},
    {es: 'Bạn có người yêu chưa?', ko: '애인 있어요?', pr: '반 꺼 응어이 이에우 쯔어', mk: 'listen'},
    {es: 'Để mình đưa bạn về nhé.', ko: '숙소까지 바래다줄게요.', pr: '데 민 드어 반 베 녜'},
    {es: 'Quán cà phê sân thượng', ko: '루프톱 카페 (간판)', pr: '꽌 까 페 선 트엉', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '"người yêu"는 애인, "bạn trai / bạn gái"는 남자친구 / 여자친구예요. 연인 사이에서는 남성이 anh, 여성이 em으로 서로를 부르는 경우가 많아서, 호칭이 bạn에서 anh·em으로 바뀌는 것 자체가 가까워졌다는 신호가 되기도 해요.'},
    {mk: 'culture', ko: '베트남에서 연락처를 주고받을 때는 전화번호보다 메신저 앱 Zalo가 일반적이에요. 상대가 망설이면 더 조르지 말고 "Không sao đâu"(괜찮아요)라고 웃으며 넘어가는 게 매너예요.'},
    {mk: 'culture', ko: '공공장소에서의 과한 스킨십은 아직 보수적으로 보는 편이에요. 첫 만남은 낮에 사람 많은 카페나 공원에서 가볍게 시작하는 걸 추천해요.'}
  ],
  vocab: [
    {es: 'người yêu', ko: '애인'}, {es: 'bạn trai', ko: '남자친구'}, {es: 'bạn gái', ko: '여자친구'},
    {es: 'hẹn hò', ko: '데이트하다'}, {es: 'tình yêu', ko: '사랑'}, {es: 'nụ cười', ko: '미소'},
    {es: 'hoa', ko: '꽃'}, {es: 'quà', ko: '선물'}, {es: 'số điện thoại', ko: '전화번호'},
    {es: 'tin nhắn', ko: '메시지'}, {es: 'dễ thương', ko: '귀여운, 사랑스러운'}, {es: 'lãng mạn', ko: '낭만적인'}
  ],
  quiz: [
    {q: '"나랑 커피 마시러 갈래요?"에 해당하는 문장은?', opts: ['Bạn uống cà phê chưa?', 'Cà phê ở đâu?', 'Bạn có muốn đi uống cà phê với mình không?', 'Mình không uống cà phê.'], a: 2, ex: 'Bạn có muốn … với mình không? = 나랑 ~할래요?'},
    {q: '"Mình chỉ muốn làm bạn thôi."의 뜻은?', opts: ['당신을 정말 좋아해요.', '그냥 친구로 지내고 싶어요.', '친구를 소개해 줄게요.', '친구가 기다려요.'], a: 1, ex: 'chỉ … thôi = 오직 ~만.'},
    {q: '베트남에서 연락처를 물을 때 가장 흔히 쓰는 메신저 앱은?', opts: ['LINE', 'WhatsApp', 'WeChat', 'Zalo'], a: 3, ex: 'Cho mình xin Zalo được không? = 잘로 알려 줄래요?'},
    {q: '"Mình nhớ bạn."의 뜻은?', opts: ['보고 싶어요.', '기억나요.', '잊었어요.', '기다릴게요.'], a: 0, ex: 'nhớ = 그리워하다(보고 싶다), 기억하다.'},
    {q: '상대가 정중히 거절했을 때 알맞은 반응은?', opts: ['Tại sao? Tại sao?', 'Không sao đâu, cảm ơn bạn.', 'Mai mình gặp lại nhé?', 'Mình nhớ bạn.'], a: 1, ex: '"괜찮아요, 고마워요"로 존중하며 넘어가요.'}
  ],
  poll: {q: '여행지에서 새로운 사람과 친해지기 가장 좋은 장소는?', opts: ['☕ 카페', '🏨 호스텔 라운지', '🚶 워킹 투어', '🍜 쿠킹 클래스', '🗣️ 언어교환 모임']},
  write: {prompt: '상대에게 함께 무언가를 하자고 정중하게 제안해 보세요.', pattern: 'Bạn có muốn ___ với mình không?', hint: 'đi dạo / đi ăn tối / đi chợ đêm / ngắm hoàng hôn 등을 넣어 보세요.', example: 'Bạn có muốn đi dạo quanh hồ với mình không?'},
  dialog: {title: '여행 친구에게 커피 제안하기', lines: [
    {who: 'npc', es: 'Hôm nay đi tour vui quá! Cảm ơn bạn đã chụp ảnh giúp mình.', ko: '오늘 투어 정말 즐거웠어요! 사진 찍어 줘서 고마워요.'},
    {who: 'me', opts: [
      {es: 'Ba mươi nghìn.', ko: '3만 동이에요.', ok: false, why: '사진값을 받는 게 아니에요. 따뜻하게 답해요.'},
      {es: 'Không có gì! Mình cũng rất vui khi nói chuyện với bạn.', ko: '천만에요! 저도 이야기 나눠서 정말 즐거웠어요.', ok: true}
    ]},
    {who: 'npc', es: 'Thật à? Bạn dễ thương quá.', ko: '정말요? 정말 다정하시네요.'},
    {who: 'me', opts: [
      {es: 'Mình nhớ bạn.', ko: '보고 싶어요.', ok: false, why: '지금 함께 있는데 보고 싶다고 하면 어색해요.'},
      {es: 'Tiếc quá, mình bận rồi.', ko: '아쉽네요, 저 바빠요.', ok: false, why: '칭찬에 대한 대답이 아니에요.'},
      {es: 'Cảm ơn bạn. Bạn có muốn đi uống cà phê với mình không?', ko: '고마워요. 저랑 커피 마시러 갈래요?', ok: true}
    ]},
    {who: 'npc', es: 'Có chứ! Gần đây có một quán cà phê sân thượng đẹp lắm.', ko: '좋죠! 근처에 아주 예쁜 루프톱 카페가 있어요.'},
    {who: 'me', opts: [
      {es: 'Ý hay đấy! Mình đi thôi.', ko: '좋아요! 가요.', ok: true},
      {es: 'Mình không đồng ý.', ko: '동의하지 않아요.', ok: false, why: '방금 내가 제안한 데이트예요. 기분 좋게 따라가요.'}
    ]},
    {who: 'npc', es: 'Hôm nay vui thật. Cho mình xin Zalo của bạn nhé?', ko: '오늘 정말 즐거웠어요. 잘로 연락처 알려 줄래요?'},
    {who: 'me', opts: [
      {es: 'Đồn công an ở đâu?', ko: '경찰서가 어디예요?', ok: false, why: '분위기와 전혀 맞지 않는 말이에요.'},
      {es: 'Được chứ! Số của mình đây. Mai mình gặp lại nhé?', ko: '물론이죠! 이게 제 번호예요. 내일 또 만날까요?', ok: true}
    ]}
  ]}
});

/* ───────── 24. 종교와 문화 ───────── */
window.VAMOS.chapters.push({
  id: 'beliefs', part: 'social', no: 24, emoji: '⛪',
  ko: '종교와 문화', es: 'Tín ngưỡng và văn hóa', en: 'Beliefs & Culture',
  scene: '음력설 뗏(Tết) 기간에 하노이에 도착했습니다. 현지 친구의 가족 집과 동네 사원을 함께 방문하며 종교·전통·문화 차이에 대해 서로 존중하며 이야기 나눠 보세요.',
  goals: ['설날 인사와 덕담을 주고받기', '종교를 묻고 답하기 (종교가 없다는 말 포함)', '사원·제단 앞에서 예절을 확인하는 질문하기'],
  phrases: [
    {es: 'Chúc mừng năm mới!', ko: '새해 복 많이 받으세요!', pr: '쭉 믕 남 머이', mk: 'short'},
    {es: 'Cháu chúc bác sức khỏe và may mắn!', ko: '(어르신께) 건강하시고 행운이 가득하시길 바랍니다!', pr: '짜우 쭉 박 쓱 퀘 바 마이 만'},
    {es: 'Bạn theo đạo gì?', ko: '무슨 종교를 믿어요?', pr: '반 테오 다오 지', mk: 'qa', ans: {es: 'Mình theo đạo Phật.', ko: '저는 불교를 믿어요.'}},
    {es: 'Mình không theo tôn giáo nào.', ko: '저는 종교가 없어요.', pr: '민 콩 테오 똔 자오 나오'},
    {es: 'Gia đình mình theo đạo Thiên Chúa.', ko: '우리 가족은 가톨릭이에요.', pr: '자 딘 민 테오 다오 티엔 쭈어'},
    {es: 'Vào chùa có phải cởi giày không?', ko: '절에 들어갈 때 신발을 벗어야 하나요?', pr: '바오 쭈어 꺼 파이 꺼이 자이 콩', mk: 'qa', ans: {es: 'Có, vào chính điện thì phải cởi giày.', ko: '네, 본당(법당)에 들어갈 때는 벗어야 해요.'}},
    {es: 'Mình thắp hương được không?', ko: '향을 피워도 될까요?', pr: '민 탑 흐엉 드억 콩'},
    {es: 'Bàn thờ này thờ ai?', ko: '이 제단은 누구를 모시는 거예요?', pr: '반 터 나이 터 아이'},
    {es: 'Mình tôn trọng truyền thống của các bạn.', ko: '여러분의 전통을 존중해요.', pr: '민 똔 쫑 쭈옌 통 꾸어 깍 반'},
    {es: 'Ở Hàn Quốc, chúng mình cũng đón Tết âm lịch.', ko: '한국에서도 음력설을 쇠어요.', pr: '어 한 꾸옥, 쭝 민 꿍 던 뗏 엄 릭'},
    {es: 'Xin mặc trang phục lịch sự', ko: '단정한 복장을 착용해 주세요 (안내문)', pr: '씬 막 짱 푹 릭 스', mk: 'look'},
    {es: 'Bác lì xì cho cháu này. Chúc cháu năm mới vui vẻ!', ko: '자, 세뱃돈이다. 새해에 즐겁게 지내렴!', pr: '박 리 씨 쩌 짜우 나이. 쭉 짜우 남 머이 부이 배', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남 가정 대부분에는 조상을 모시는 제단(bàn thờ)이 있고, 종교와 상관없이 조상 숭배를 아주 중요하게 여겨요. 불교·가톨릭·까오다이교 등이 함께 공존하고, 특정 종교가 없다고 답하는 사람도 많아요.'},
    {mk: 'culture', ko: '뗏에는 빨간 봉투에 넣은 세뱃돈(lì xì)을 주고받고, 새해 첫날 처음 찾아오는 손님(xông đất)이 그 집의 한 해 운을 좌우한다고 믿기도 해요. 설 연휴에는 상점과 식당이 며칠씩 문을 닫는 경우가 많으니 여행 일정에 참고하세요.'},
    {mk: 'lang', ko: '"theo đạo + 종교"는 "~교를 믿다"예요: theo đạo Phật(불교), theo đạo Thiên Chúa(가톨릭), theo đạo Tin Lành(개신교). 어른 앞에서 나를 낮출 때는 tôi 대신 cháu(조카·손주뻘)라고 말하면 아주 공손하게 들려요.'}
  ],
  vocab: [
    {es: 'chùa', ko: '절, 사찰'}, {es: 'nhà thờ', ko: '성당, 교회'}, {es: 'đạo Phật', ko: '불교'},
    {es: 'đạo Thiên Chúa', ko: '가톨릭'}, {es: 'bàn thờ', ko: '제단'}, {es: 'tổ tiên', ko: '조상'},
    {es: 'hương / nhang', ko: '향 (북부 / 남부)'}, {es: 'lễ hội', ko: '축제'}, {es: 'Tết', ko: '설, 음력설'},
    {es: 'lì xì', ko: '세뱃돈 (빨간 봉투)'}, {es: 'truyền thống', ko: '전통'}, {es: 'nhà sư', ko: '스님'}
  ],
  quiz: [
    {q: '설날 인사 "새해 복 많이 받으세요!"는?', opts: ['Chúc ngủ ngon!', 'Chúc mừng sinh nhật!', 'Chúc mừng năm mới!', 'Chúc ăn ngon!'], a: 2, ex: 'năm mới = 새해. sinh nhật는 생일이에요.'},
    {q: '"Mình không theo tôn giáo nào."의 뜻은?', opts: ['저는 종교가 없어요.', '저는 불교 신자예요.', '종교 이야기는 싫어요.', '절에 가고 싶어요.'], a: 0, ex: 'không … nào = 어떤 ~도 아니다.'},
    {q: '"lì xì"는 무엇일까요?', opts: ['설날 떡', '향', '제단', '세뱃돈'], a: 3, ex: '빨간 봉투에 넣어 주는 새해 용돈이에요.'},
    {q: '절에서 "신발을 벗어야 하나요?"라고 물을 때 쓰는 동사는?', opts: ['mặc', 'cởi', 'mua', 'đội'], a: 1, ex: 'cởi giày = 신발을 벗다, mặc = 입다.'},
    {q: '친구의 할아버지께 나를 공손하게 낮춰 부를 때 쓰는 말은?', opts: ['cháu', 'mày', 'ông', 'bạn'], a: 0, ex: '어른 앞에서 나는 cháu, 상대는 ông·bà·bác이라고 불러요.'}
  ],
  poll: {q: '베트남 축제 중 가장 가 보고 싶은 것은?', opts: ['🧧 뗏 (음력설)', '🥮 쭝투 (중추절)', '🏮 호이안 보름달 등불 밤', '🎆 다낭 국제 불꽃 축제', '🏯 후에 페스티벌']},
  write: {prompt: '새해 덕담을 써 보세요. 건강·행운·성공 등 바라는 것을 넣어 보세요.', pattern: 'Chúc ___ năm mới ___!', hint: '사람(bạn / bác / gia đình bạn)과 바람(vui vẻ / sức khỏe / thành công)을 넣어 보세요.', example: 'Chúc gia đình bạn năm mới vui vẻ!'},
  dialog: {title: '설날 친구 집에서 인사 나누기', lines: [
    {who: 'npc', es: 'Đây là ông nội mình. Ông ơi, đây là bạn Hàn Quốc của cháu.', ko: '우리 할아버지셔. 할아버지, 이쪽은 제 한국 친구예요.'},
    {who: 'me', opts: [
      {es: 'Chào em! Em khỏe không?', ko: '안녕, 동생! 잘 지내?', ok: false, why: '할아버지께 em은 큰 실례예요. ông과 cháu를 써요.'},
      {es: 'Cháu chào ông ạ. Chúc ông năm mới sức khỏe!', ko: '할아버지 안녕하세요. 새해 건강하세요!', ok: true},
      {es: 'Hẹn gặp lại!', ko: '또 만나요!', ok: false, why: '처음 인사하는 자리에서 작별 인사는 어색해요.'}
    ]},
    {who: 'npc', es: 'Cảm ơn cháu. Ông lì xì cho cháu này, chúc cháu may mắn!', ko: '고맙구나. 자, 세뱃돈이다. 행운이 있기를!'},
    {who: 'me', opts: [
      {es: 'Cháu cảm ơn ông ạ!', ko: '감사합니다, 할아버지!', ok: true},
      {es: 'Bao nhiêu tiền ạ?', ko: '얼마예요?', ok: false, why: '세뱃돈 액수를 묻는 건 실례예요. 두 손으로 받고 감사 인사를 해요.'}
    ]},
    {who: 'npc', es: 'Bàn thờ tổ tiên nhà mình ở đây. Bạn có muốn thắp hương không?', ko: '여기가 우리 집 조상님 제단이야. 향 피워 볼래?'},
    {who: 'me', opts: [
      {es: 'Mình đói quá!', ko: '나 너무 배고파!', ok: false, why: '제단 앞에서 할 말이 아니에요.'},
      {es: 'Có, mình rất muốn. Mình phải làm thế nào?', ko: '응, 해 보고 싶어. 어떻게 해야 해?', ok: true}
    ]},
    {who: 'npc', es: 'Cầm hương bằng hai tay, cúi đầu rồi cắm vào bát hương. Bạn theo đạo gì?', ko: '향을 두 손으로 들고 고개를 숙인 다음 향로에 꽂으면 돼. 너는 종교가 뭐야?'},
    {who: 'me', opts: [
      {es: 'Mình không theo tôn giáo nào, nhưng mình tôn trọng truyền thống của các bạn.', ko: '나는 종교는 없지만 너희 전통을 존중해.', ok: true},
      {es: 'Đạo của bạn không hay.', ko: '네 종교는 별로야.', ok: false, why: '다른 사람의 믿음을 평가하는 말은 무례해요.'}
    ]}
  ]}
});

/* ───────── 25. 스포츠 ───────── */
window.VAMOS.chapters.push({
  id: 'sports', part: 'social', no: 25, emoji: '⚽',
  ko: '스포츠', es: 'Thể thao', en: 'Sports',
  scene: '하노이 미딩 국립경기장(Sân vận động Mỹ Đình)에서 베트남 대표팀 경기를 직관하기로 했습니다. 좋아하는 스포츠를 이야기하고, 표를 사고, 응원하며 점수를 물어보세요.',
  goals: ['좋아하는 스포츠와 응원하는 팀 말하기', '경기 표를 사고 시작 시간 묻기', '경기 중 점수를 묻고 함께 응원하기'],
  phrases: [
    {es: 'Bạn thích môn thể thao nào?', ko: '어떤 스포츠를 좋아해요?', pr: '반 틱 몬 테 타오 나오', mk: 'qa', ans: {es: 'Mình thích bóng đá nhất.', ko: '축구를 제일 좋아해요.'}},
    {es: 'Bạn cổ vũ đội nào?', ko: '어느 팀을 응원해요?', pr: '반 꼬 부 도이 나오'},
    {es: 'Còn vé không?', ko: '표 남았어요?', pr: '껀 배 콩', mk: 'short'},
    {es: 'Cho tôi hai vé xem trận Việt Nam gặp Thái Lan.', ko: '베트남 대 태국 경기 표 두 장 주세요.', pr: '쩌 또이 하이 배 쌤 쩐 비엣 남 갑 타이 란'},
    {es: 'Trận đấu bắt đầu lúc mấy giờ?', ko: '경기는 몇 시에 시작해요?', pr: '쩐 더우 밧 더우 룩 머이 저'},
    {es: 'Tỷ số bao nhiêu rồi?', ko: '지금 몇 대 몇이에요?', pr: '띠 쏘 바오 니에우 조이', mk: 'qa', ans: {es: 'Hai – một, Việt Nam đang dẫn!', ko: '2대 1, 베트남이 앞서고 있어요!'}},
    {es: 'Vào! Vào!', ko: '골! 골! (골 들어갈 때 외침)', pr: '바오! 바오!', mk: 'short'},
    {es: 'Việt Nam vô địch!', ko: '베트남 챔피언! (응원 구호)', pr: '비엣 남 보 딕'},
    {es: 'Mình chơi cầu lông mỗi tuần.', ko: '매주 배드민턴을 쳐요.', pr: '민 쩌이 꺼우 롱 모이 뚜언'},
    {es: 'Gần đây có sân pickleball không?', ko: '근처에 피클볼 코트 있나요?', pr: '건 더이 꺼 선 피끌볼 콩'},
    {es: 'Khán đài A', ko: 'A 관중석 (표지판)', pr: '칸 다이 아', mk: 'look'},
    {es: 'Hết hiệp một rồi!', ko: '전반전이 끝났어요!', pr: '헷 히엡 못 조이', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남의 축구 열기는 엄청나요. 대표팀이 큰 경기에서 이기면 사람들이 국기를 들고 오토바이를 타고 거리로 쏟아져 나와 경적을 울리며 축하하는데, 이걸 "đi bão"(폭풍처럼 달리기)라고 해요. 2018년 AFF 스즈키컵 우승을 이끈 박항서 전 감독 덕분에 축구 이야기를 하면 한국인에게 특히 반가워하는 분위기도 있어요.'},
    {mk: 'lang', ko: '"chơi + 구기 종목"은 "~을 하다"예요: chơi bóng đá(축구하다), chơi cầu lông(배드민턴 치다). 수영이나 달리기는 chơi 없이 "đi bơi"(수영하러 가다), "chạy bộ"(조깅하다)라고 해요.'},
    {mk: 'culture', ko: '이른 아침 공원이나 호숫가에서는 배드민턴, 발로 깃털 제기를 차는 đá cầu, 단체 체조를 하는 사람들을 쉽게 볼 수 있어요. 최근에는 피클볼도 큰 인기를 끌고 있어요.'}
  ],
  vocab: [
    {es: 'bóng đá', ko: '축구'}, {es: 'cầu lông', ko: '배드민턴'}, {es: 'bóng chuyền', ko: '배구'},
    {es: 'bơi lội', ko: '수영'}, {es: 'sân vận động', ko: '경기장'}, {es: 'trận đấu', ko: '경기, 시합'},
    {es: 'đội', ko: '팀'}, {es: 'cầu thủ', ko: '(구기) 선수'}, {es: 'huấn luyện viên', ko: '감독, 코치'},
    {es: 'tỷ số', ko: '점수, 스코어'}, {es: 'bàn thắng', ko: '골'}, {es: 'người hâm mộ', ko: '팬'}
  ],
  quiz: [
    {q: '"어느 팀을 응원해요?"는?', opts: ['Bạn chơi môn gì?', 'Bạn cổ vũ đội nào?', 'Đội nào thắng?', 'Bạn có vé không?'], a: 1, ex: 'cổ vũ = 응원하다, đội = 팀.'},
    {q: '"Tỷ số bao nhiêu rồi?"는 무엇을 묻나요?', opts: ['표 가격', '경기 시작 시간', '현재 점수', '관중 수'], a: 2, ex: 'tỷ số = 점수, 스코어.'},
    {q: '"배드민턴을 치다"를 베트남어로?', opts: ['chơi cầu lông', 'đi cầu lông', 'làm cầu lông', 'xem cầu lông'], a: 0, ex: '구기 종목은 chơi + 종목.'},
    {q: '대표팀 승리 후 오토바이를 타고 거리에서 축하하는 것을 뭐라고 할까요?', opts: ['đi chợ', 'đi bộ', 'đi học', 'đi bão'], a: 3, ex: 'bão = 폭풍. 폭풍처럼 거리를 달린다는 뜻이에요.'},
    {q: '"Hết hiệp một rồi!"의 뜻은?', opts: ['경기가 취소됐어요!', '전반전이 끝났어요!', '한 골 들어갔어요!', '1등 했어요!'], a: 1, ex: 'hết = 끝나다, hiệp một = 전반전.'}
  ],
  poll: {q: '베트남 여행 중 가장 해 보거나 보고 싶은 스포츠는?', opts: ['⚽ 축구 대표팀 경기 직관', '🏸 배드민턴', '🏓 피클볼', '🪶 đá cầu (깃털 제기차기)', '🏃 호숫가 조깅']},
  write: {prompt: '내가 좋아하는 스포츠와 하는 빈도를 써 보세요.', pattern: 'Mình chơi ___ mỗi ___.', hint: 'bóng đá / cầu lông / tennis와 ngày / tuần / tháng을 넣어 보세요.', example: 'Mình chơi bóng đá mỗi cuối tuần.'},
  dialog: {title: '경기장 매표소와 관중석에서', lines: [
    {who: 'npc', es: 'Chào anh, anh cần gì ạ?', ko: '안녕하세요, 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi hai vé xem trận Việt Nam gặp Thái Lan.', ko: '베트남 대 태국 경기 표 두 장 주세요.', ok: true},
      {es: 'Cho tôi một bát phở bò.', ko: '소고기 쌀국수 한 그릇 주세요.', ok: false, why: '여기는 식당이 아니라 매표소예요.'}
    ]},
    {who: 'npc', es: 'Còn vé khán đài A, ba trăm nghìn một vé ạ.', ko: 'A 관중석 표가 남아 있어요. 한 장에 30만 동이에요.'},
    {who: 'me', opts: [
      {es: 'Mình thích cầu lông.', ko: '저는 배드민턴을 좋아해요.', ok: false, why: '표를 사는 중이에요. 대화 흐름에 맞지 않아요.'},
      {es: 'Ba mươi tuổi.', ko: '서른 살이요.', ok: false, why: '나이가 아니라 가격 이야기예요.'},
      {es: 'Được. Trận đấu bắt đầu lúc mấy giờ?', ko: '좋아요. 경기는 몇 시에 시작해요?', ok: true}
    ]},
    {who: 'npc', es: 'Bảy giờ tối ạ. Chúc anh xem vui vẻ!', ko: '저녁 7시예요. 즐거운 관람 되세요!'},
    {who: 'npc', es: 'Vào! Vào! Anh ơi, anh cổ vũ đội nào thế?', ko: '골! 골! 저기요, 어느 팀 응원하세요?'},
    {who: 'me', opts: [
      {es: 'Tôi cổ vũ Việt Nam! Tỷ số bao nhiêu rồi?', ko: '저는 베트남을 응원해요! 지금 몇 대 몇이에요?', ok: true},
      {es: 'Tôi không biết bơi.', ko: '저는 수영을 못 해요.', ok: false, why: '응원하는 팀을 물었어요.'}
    ]},
    {who: 'npc', es: 'Hai – một, Việt Nam đang dẫn! Cùng hô nào!', ko: '2대 1, 베트남이 앞서요! 같이 외쳐요!'},
    {who: 'me', opts: [
      {es: 'Hẹn gặp lại!', ko: '또 만나요!', ok: false, why: '함께 응원하자고 했어요. 구호를 외쳐 봐요.'},
      {es: 'Việt Nam vô địch!', ko: '베트남 챔피언!', ok: true}
    ]}
  ]}
});

/* ───────── 26. 아웃도어·날씨 ───────── */
window.VAMOS.chapters.push({
  id: 'outdoors', part: 'social', no: 26, emoji: '🏞️',
  ko: '아웃도어·날씨', es: 'Thiên nhiên và thời tiết', en: 'Outdoors',
  widget: 'weather',
  scene: '북부 산악 지대 사파(Sa Pa)의 계단식 논 트레킹을 앞두고 있어요. 홈스테이 주인에게 코스와 날씨를 묻고, 해변·자연에서 필요한 표현까지 익혀 보세요.',
  goals: ['오늘·내일 날씨를 묻고 답하기', '트레킹 코스의 거리·난이도·소요 시간 묻기', '자연 속 안전 표지판과 주의 사항 이해하기'],
  phrases: [
    {es: 'Hôm nay thời tiết thế nào?', ko: '오늘 날씨 어때요?', pr: '홈 나이 터이 띠엣 테 나오', mk: 'qa', ans: {es: 'Sáng nay có sương mù, chiều sẽ nắng.', ko: '오전엔 안개가 끼고, 오후엔 맑을 거예요.'}},
    {es: 'Trời nắng quá!', ko: '햇볕이 정말 강해요!', pr: '쩌이 낭 꽈', mk: 'short'},
    {es: 'Ngày mai có mưa không?', ko: '내일 비 와요?', pr: '응아이 마이 꺼 므어 콩'},
    {es: 'Trên núi lạnh lắm.', ko: '산 위는 아주 추워요.', pr: '쩬 누이 라인 람'},
    {es: 'Đi bộ đến bản mất bao lâu?', ko: '마을까지 걸어서 얼마나 걸려요?', pr: '디 보 덴 반 멋 바오 러우', mk: 'qa', ans: {es: 'Khoảng ba tiếng.', ko: '3시간 정도요.'}},
    {es: 'Đường này có khó đi không?', ko: '이 길은 험한가요?', pr: '드엉 나이 꺼 커 디 콩'},
    {es: 'Có cần thuê hướng dẫn viên không?', ko: '가이드를 고용해야 하나요?', pr: '꺼 껀 투에 흐엉 전 비엔 콩'},
    {es: 'Ở đây bơi được không?', ko: '여기서 수영해도 되나요?', pr: '어 더이 버이 드억 콩'},
    {es: 'Mang theo áo mưa nhé!', ko: '우비 챙겨 가요!', pr: '망 테오 아오 므어 녜', mk: 'short'},
    {es: 'Mặt trời mọc lúc mấy giờ?', ko: '해는 몇 시에 떠요?', pr: '맛 쩌이 목 룩 머이 저'},
    {es: 'Cấm bơi – Nguy hiểm', ko: '수영 금지 – 위험 (표지판)', pr: '껌 버이 – 응위 히엠', mk: 'look'},
    {es: 'Chiều nay có thể có mưa dông.', ko: '오늘 오후에 뇌우가 올 수 있어요.', pr: '찌에우 나이 꺼 테 꺼 므어 종', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남은 남북으로 길어서 지역마다 날씨가 크게 달라요. 하노이·사파 등 북부는 겨울(12~2월)에 꽤 쌀쌀하고 사파는 영하 가까이 떨어지기도 해요. 호찌민 등 남부는 1년 내내 덥고 대략 5~10월이 우기이며, 다낭·후에 등 중부는 가을부터 초겨울(9~12월 무렵)에 폭우와 태풍이 잦아요.'},
    {mk: 'lang', ko: '날씨는 "trời(하늘) + 형용사"로 말해요: Trời nắng(맑아요), Trời mưa(비가 와요), Trời lạnh(추워요), Trời nóng(더워요). 예보를 물을 때는 "Ngày mai có mưa không?"처럼 có … không? 구조를 써요.'},
    {mk: 'culture', ko: '사파 트레킹은 소수민족 마을(bản)을 지나는 경우가 많아요. 주민이나 아이들의 사진은 먼저 허락을 구하고, 현지 가이드를 고용하면 길 찾기에도 안전하고 지역 경제에도 도움이 돼요.'}
  ],
  vocab: [
    {es: 'thời tiết', ko: '날씨'}, {es: 'nắng', ko: '햇볕, 맑은'}, {es: 'mưa', ko: '비'},
    {es: 'gió', ko: '바람'}, {es: 'sương mù', ko: '안개'}, {es: 'bão', ko: '태풍, 폭풍'},
    {es: 'núi', ko: '산'}, {es: 'bãi biển', ko: '해변'}, {es: 'thác nước', ko: '폭포'},
    {es: 'ruộng bậc thang', ko: '계단식 논'}, {es: 'hang động', ko: '동굴'}, {es: 'áo mưa', ko: '우비'}
  ],
  quiz: [
    {q: '"오늘 날씨 어때요?"는?', opts: ['Hôm nay thời tiết thế nào?', 'Hôm nay là thứ mấy?', 'Hôm nay bạn thấy thế nào?', 'Hôm nay đi đâu?'], a: 0, ex: 'thời tiết = 날씨, thế nào = 어때요.'},
    {q: '해변의 "Cấm bơi – Nguy hiểm" 표지판의 뜻은?', opts: ['수영 강습', '수영 가능 구역', '구조대 위치', '수영 금지 – 위험'], a: 3, ex: 'cấm = 금지, nguy hiểm = 위험.'},
    {q: '"Trời mưa."의 뜻은?', opts: ['맑아요.', '비가 와요.', '바람이 불어요.', '추워요.'], a: 1, ex: 'mưa = 비.'},
    {q: '"마을까지 얼마나 걸려요?"에서 소요 시간을 묻는 표현은?', opts: ['bao nhiêu tiền', 'mấy giờ', 'mất bao lâu', 'ở đâu'], a: 2, ex: 'mất bao lâu = 얼마나 걸리다.'},
    {q: '베트남 남부(호찌민)의 대략적인 우기는?', opts: ['12~2월', '5~10월', '1년 내내 건기', '3~4월만'], a: 1, ex: '남부는 대략 5~10월이 우기, 나머지는 건기예요.'}
  ],
  poll: {q: '베트남에서 가장 해 보고 싶은 아웃도어 활동은?', opts: ['🥾 사파 계단식 논 트레킹', '🛶 하롱베이 카약', '🏖️ 다낭·푸꾸옥 해변', '🕳️ 퐁냐 동굴 탐험', '🏍️ 하장 루프 투어', '🌸 달랏 꽃 정원']},
  write: {prompt: '오늘 날씨를 감탄하듯 말해 보세요.', pattern: 'Hôm nay trời ___ quá!', hint: 'nắng / nóng / lạnh / đẹp / mát 등을 넣어 보세요.', example: 'Hôm nay trời mát quá!'},
  dialog: {title: '사파 홈스테이에서 트레킹 정보 묻기', lines: [
    {who: 'npc', es: 'Chào cháu! Hôm nay cháu định đi đâu?', ko: '안녕! 오늘 어디 갈 생각이니?'},
    {who: 'me', opts: [
      {es: 'Cháu muốn đổi tiền.', ko: '환전하고 싶어요.', ok: false, why: '트레킹 정보를 묻는 상황이에요.'},
      {es: 'Cháu muốn đi bộ đến bản Cát Cát. Đi bộ mất bao lâu ạ?', ko: '깟깟 마을까지 걸어가고 싶어요. 걸어서 얼마나 걸려요?', ok: true}
    ]},
    {who: 'npc', es: 'Khoảng một tiếng thôi. Đường không khó lắm.', ko: '한 시간 정도밖에 안 걸려. 길도 별로 험하지 않아.'},
    {who: 'me', opts: [
      {es: 'Cháu không đồng ý.', ko: '동의하지 않아요.', ok: false, why: '정보를 알려 주신 분께 반대할 이유가 없어요.'},
      {es: 'Mấy giờ rồi ạ?', ko: '지금 몇 시예요?', ok: false, why: '출발 전 날씨를 확인할 차례예요.'},
      {es: 'Bác ơi, hôm nay thời tiết thế nào ạ?', ko: '아저씨, 오늘 날씨는 어때요?', ok: true}
    ]},
    {who: 'npc', es: 'Sáng nay có sương mù, nhưng chiều nay có thể có mưa dông.', ko: '오전엔 안개가 끼는데, 오후엔 뇌우가 올 수도 있어.'},
    {who: 'me', opts: [
      {es: 'Vậy cháu đi sớm và mang theo áo mưa ạ.', ko: '그럼 일찍 출발하고 우비를 챙길게요.', ok: true},
      {es: 'Trời nắng quá!', ko: '햇볕이 정말 강하네요!', ok: false, why: '방금 안개와 비 소식을 들었어요.'}
    ]},
    {who: 'npc', es: 'Đúng rồi. Ở thác nước đừng bơi nhé, nguy hiểm lắm.', ko: '그래. 폭포에서는 수영하지 마라, 아주 위험해.'},
    {who: 'me', opts: [
      {es: 'Ở đây bơi được không?', ko: '여기서 수영해도 되나요?', ok: false, why: '방금 수영하지 말라고 하셨어요.'},
      {es: 'Vâng, cháu cảm ơn bác ạ!', ko: '네, 감사합니다!', ok: true}
    ]}
  ]}
});
