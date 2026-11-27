window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 14. 돈과 은행 ───────── */
window.VAMOS.chapters.push({
  id: 'money', part: 'practical', no: 14, emoji: '💶',
  ko: '돈과 은행', es: 'Tiền và ngân hàng', en: 'Money & Banking',
  scene: '하노이 여행 셋째 날, 현금이 떨어졌어요. 식당에서 계산을 마치고 ATM과 환전소에서 돈 문제를 해결해 보세요.',
  goals: ['카드·현금 결제 가능 여부를 묻고 계산을 요청할 수 있다', '환전하고 환율·수수료를 물어볼 수 있다', '동(đ) 단위 가격과 "k" 표기를 읽을 수 있다'],
  phrases: [
    {es: 'Ở đây có nhận thẻ không?', ko: '여기 카드 받나요?', pr: '어 더이 꺼 년 테 콩', mk: 'qa', ans: {es: 'Có, nhưng chỉ từ hai trăm nghìn trở lên.', ko: '네, 하지만 20만 동 이상부터요.'}},
    {es: 'Em ơi, tính tiền!', ko: '여기요, 계산해 주세요!', pr: '앰 어이, 띵 띠엔', mk: 'short'},
    {es: 'Gần đây có cây ATM không?', ko: '근처에 ATM 있나요?', pr: '건 더이 꺼 꺼이 에이티엠 콩'},
    {es: 'Tôi muốn đổi tiền.', ko: '환전하고 싶어요.', pr: '또이 무온 도이 띠엔'},
    {es: 'Tỷ giá hôm nay là bao nhiêu?', ko: '오늘 환율이 얼마예요?', pr: '띠 자 홈 나이 라 바오 니에우', mk: 'qa', ans: {es: 'Một đô la đổi được hai mươi lăm nghìn đồng.', ko: '1달러에 2만 5천 동이에요.'}},
    {es: 'Phí đổi tiền là bao nhiêu?', ko: '환전 수수료가 얼마예요?', pr: '피 도이 띠엔 라 바오 니에우'},
    {es: 'Tôi trả bằng tiền mặt được không?', ko: '현금으로 내도 되나요?', pr: '또이 짜 방 띠엔 맛 드억 콩'},
    {es: 'Cho tôi xin hóa đơn.', ko: '영수증(계산서) 주세요.', pr: '쩌 또이 씬 화 던', mk: 'short'},
    {es: 'Cây ATM nuốt thẻ của tôi rồi.', ko: 'ATM이 제 카드를 먹어 버렸어요.', pr: '꺼이 에이티엠 누옷 테 꾸어 또이 조이'},
    {es: 'Thu đổi ngoại tệ', ko: '외화 환전 (간판)', pr: '투 도이 응와이 떼', mk: 'look'},
    {es: 'Vui lòng nhập mã PIN', ko: '비밀번호를 입력하세요 (ATM 화면)', pr: '부이 롱 녑 마 삔', mk: 'look'},
    {es: 'Chị trả tiền mặt hay chuyển khoản ạ?', ko: '현금으로 하시겠어요, 계좌이체로 하시겠어요?', pr: '찌 짜 띠엔 맛 하이 쭈옌 코안 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"~로 내다"는 "trả bằng + 수단"이에요: trả bằng thẻ(카드로), trả bằng tiền mặt(현금으로). 가격은 nghìn(천) 단위로 말하고, 가격표의 "50k"는 năm mươi nghìn(5만 동)이라는 뜻이에요. 남부에서는 nghìn 대신 ngàn이라고 해요.'},
    {mk: 'culture', ko: '베트남 지폐(1만~50만 동)는 모두 비슷한 크기의 폴리머 지폐예요. 특히 2만 동과 50만 동은 둘 다 푸른빛이라 헷갈리기 쉬우니 0의 개수를 꼭 세어 보세요. 팁은 의무가 아니지만 마사지사나 투어 가이드에게는 조금 건네는 경우가 많아요.'},
    {mk: 'culture', ko: '현지에서는 QR 코드 계좌이체(chuyển khoản)가 아주 흔해서 노점에도 QR이 붙어 있어요. 2026년 4월부터 한국 은행·간편결제 앱 일부로 VietQR Global 코드를 스캔해 결제할 수 있지만 모든 앱·가게가 되는 건 아니니 소액 현금을 꼭 챙기고, 카드 결제 시 원화 결제(DCC)보다 동(VND) 결제를 고르는 게 보통 유리해요.'}
  ],
  vocab: [
    {es: 'tiền', ko: '돈'}, {es: 'tiền mặt', ko: '현금'}, {es: 'thẻ tín dụng', ko: '신용카드'},
    {es: 'tờ tiền', ko: '지폐'}, {es: 'tiền lẻ', ko: '잔돈, 작은 단위 돈'}, {es: 'tiền thừa', ko: '거스름돈'},
    {es: 'phí', ko: '수수료'}, {es: 'cây ATM', ko: '현금인출기'}, {es: 'hóa đơn', ko: '계산서, 영수증'},
    {es: 'ngân hàng', ko: '은행'}, {es: 'tỷ giá', ko: '환율'}, {es: 'chuyển khoản', ko: '계좌이체'}
  ],
  quiz: [
    {q: '"계산해 주세요"를 베트남어로?', opts: ['Cho tôi xem thực đơn.', 'Tính tiền giúp tôi.', 'Tôi muốn đổi tiền.', 'Cho tôi một cốc trà.'], a: 1, ex: 'tính tiền = 계산하다. thực đơn은 메뉴판이에요.'},
    {q: '"Ở đây có nhận thẻ không?"의 뜻은?', opts: ['여기 카드 받나요?', '카드를 잃어버렸어요.', '카드 비밀번호가 뭐예요?', '카드를 만들고 싶어요.'], a: 0, ex: 'nhận = 받다, có … không? = ~인가요?'},
    {q: '"현금으로 낼게요"에 맞는 표현은?', opts: ['Tôi trả với tiền mặt.', 'Tôi trả của tiền mặt.', 'Tôi trả ở tiền mặt.', 'Tôi trả bằng tiền mặt.'], a: 3, ex: '지불 수단 앞에는 bằng을 써요.'},
    {q: '가게 가격표에 "150k"라고 적혀 있어요. 얼마일까요?', opts: ['1,500동', '1만 5천 동', '15만 동', '150만 동'], a: 2, ex: 'k = nghìn(천). 150k = một trăm năm mươi nghìn đồng.'},
    {q: '"phí"는?', opts: ['환율', '수수료', '잔액', '영수증'], a: 1, ex: 'Phí đổi tiền là bao nhiêu? = 환전 수수료가 얼마예요?'}
  ],
  poll: {q: '해외여행에서 주로 어떻게 결제하나요?', opts: ['💳 신용카드', '📱 모바일 페이·QR', '💵 현지 현금(동)', '🏧 트래블 체크카드', '🤝 섞어서 그때그때']},
  write: {prompt: '환전소나 가게에서 쓸 "~해도 되나요?" 문장을 만들어 보세요.', pattern: 'Tôi ___ được không?', hint: 'trả bằng thẻ / đổi đô la / rút tiền ở đây 등을 넣어 보세요.', example: 'Tôi trả bằng thẻ được không?'},
  dialog: { title: '환전소에서 달러를 동으로 바꾸기', lines: [
    {who: 'npc', es: 'Xin chào, chị cần gì ạ?', ko: '안녕하세요, 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi một bát phở.', ko: '쌀국수 한 그릇 주세요.', ok: false, why: '여기는 식당이 아니라 환전소예요.'},
      {es: 'Tôi muốn đổi đô la sang tiền Việt.', ko: '달러를 베트남 돈으로 바꾸고 싶어요.', ok: true},
      {es: 'Em ơi, tính tiền!', ko: '여기요, 계산해 주세요!', ok: false, why: '계산 요청은 식사 후 식당에서 하는 말이에요.'}
    ]},
    {who: 'npc', es: 'Vâng. Chị muốn đổi bao nhiêu ạ?', ko: '네. 얼마나 바꾸실 건가요?'},
    {who: 'me', opts: [
      {es: 'Hai trăm đô. Tỷ giá hôm nay là bao nhiêu?', ko: '200달러요. 오늘 환율이 얼마예요?', ok: true},
      {es: 'Hai giờ rồi.', ko: '두 시예요.', ok: false, why: '시간이 아니라 금액을 묻고 있어요.'}
    ]},
    {who: 'npc', es: 'Một đô đổi được hai mươi lăm nghìn đồng. Không mất phí ạ.', ko: '1달러에 2만 5천 동이고, 수수료는 없어요.'},
    {who: 'me', opts: [
      {es: 'Tôi không đói.', ko: '저 배 안 고파요.', ok: false, why: '대화와 상관없는 말이에요.'},
      {es: 'Ở đây có nhận thẻ không?', ko: '여기 카드 받나요?', ok: false, why: '환전은 바꿀 현금을 건네야 해요.'},
      {es: 'Được, đổi giúp tôi nhé. Đây ạ.', ko: '좋아요, 바꿔 주세요. 여기요.', ok: true}
    ]},
    {who: 'npc', es: 'Đây là năm triệu đồng. Chị đếm lại giúp em nhé.', ko: '여기 500만 동이에요. 한번 세어 보세요.'},
    {who: 'me', opts: [
      {es: 'Đủ rồi. Cảm ơn em nhiều!', ko: '딱 맞아요. 정말 감사합니다!', ok: true},
      {es: 'Cho tôi xem thực đơn.', ko: '메뉴판 보여 주세요.', ok: false, why: '환전소에는 메뉴판이 없어요. 돈을 확인하고 감사 인사로 마무리해요.'}
    ]}
  ]}
});

/* ───────── 15. 비즈니스 ───────── */
window.VAMOS.chapters.push({
  id: 'business', part: 'practical', no: 15, emoji: '💼',
  ko: '비즈니스', es: 'Công tác', en: 'Business',
  scene: '호찌민시 출장 첫날, 거래처 사무실 안내 데스크에 도착했어요. 약속을 확인하고 담당자와 인사·명함 교환을 해 보세요.',
  goals: ['회의 약속이 있음을 알리고 담당자를 찾을 수 있다', '자기소개와 명함 교환을 격식 있게 할 수 있다', 'ông·bà·anh·chị 호칭과 공손 어미 ạ를 상황에 맞게 쓸 수 있다'],
  phrases: [
    {es: 'Tôi có hẹn với chị Lan lúc mười giờ.', ko: '10시에 란 씨와 약속이 있습니다.', pr: '또이 꺼 핸 버이 찌 란 룩 므어이 저'},
    {es: 'Tôi đến đây công tác.', ko: '출장으로 왔습니다.', pr: '또이 덴 더이 꽁 딱', mk: 'short'},
    {es: 'Đây là danh thiếp của tôi.', ko: '제 명함입니다.', pr: '더이 라 자인 티엡 꾸어 또이'},
    {es: 'Anh cho tôi xin danh thiếp được không?', ko: '명함 한 장 주시겠어요?', pr: '아인 쩌 또이 씬 자인 티엡 드억 콩'},
    {es: 'Rất vui được gặp ông.', ko: '만나 뵙게 되어 반갑습니다. (연장자 남성에게)', pr: '젓 부이 드억 갑 옹', mk: 'short'},
    {es: 'Anh có hẹn trước không ạ?', ko: '미리 약속하셨나요?', pr: '아인 꺼 핸 쯔억 콩 아', mk: 'qa', ans: {es: 'Có, tôi có hẹn với ông Hùng lúc hai giờ.', ko: '네, 2시에 흥 씨와 약속이 있어요.'}},
    {es: 'Tôi làm việc cho một công ty Hàn Quốc.', ko: '한국 회사에서 일합니다.', pr: '또이 람 비엑 쩌 못 꽁 띠 한 꾸옥'},
    {es: 'Mật khẩu wifi là gì ạ?', ko: '와이파이 비밀번호가 뭐예요?', pr: '멋 커우 와이파이 라 지 아'},
    {es: 'Tôi sẽ gửi báo giá qua email.', ko: '견적서를 이메일로 보내 드리겠습니다.', pr: '또이 쌔 그이 바오 자 꽈 이메일'},
    {es: 'Xin lỗi, tôi đến muộn.', ko: '늦어서 죄송합니다.', pr: '씬 로이, 또이 덴 무온'},
    {es: 'Lễ tân', ko: '안내 데스크, 리셉션 (표지판)', pr: '레 떤', mk: 'look'},
    {es: 'Mời anh ngồi. Anh uống trà hay cà phê ạ?', ko: '앉으세요. 차 드릴까요, 커피 드릴까요?', pr: '머이 아인 응오이. 아인 우옹 짜 하이 까 페 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '베트남 이름은 성 + 중간 이름 + 이름 순서예요(Nguyễn Văn Hùng). 부를 때는 마지막 이름에 호칭을 붙여 anh Hùng, chị Lan처럼 말하고, 공식 자리나 연장자에게는 ông(남성)·bà(여성)를 써요. 국민의 상당수가 Nguyễn 성이라 성으로 부르면 누구인지 알 수 없어요.'},
    {mk: 'culture', ko: '명함은 두 손으로 주고받고, 받은 명함은 잠시 살펴본 뒤 테이블 위에 올려 두는 것이 예의예요. 회의 전에 차나 커피를 내오는 경우가 많으니 감사히 받으세요.'},
    {mk: 'lang', ko: '문장 끝의 "ạ"는 공손함을 더해 주는 말이에요. "Vâng ạ"(네), "Cảm ơn anh ạ"(감사합니다)처럼 붙이면 훨씬 정중하게 들려요.'}
  ],
  vocab: [
    {es: 'cuộc họp', ko: '회의'}, {es: 'công ty', ko: '회사'}, {es: 'danh thiếp', ko: '명함'},
    {es: 'hợp đồng', ko: '계약(서)'}, {es: 'báo giá', ko: '견적서'}, {es: 'đối tác', ko: '거래처, 파트너'},
    {es: 'giám đốc', ko: '사장, 이사'}, {es: 'văn phòng', ko: '사무실'}, {es: 'lịch hẹn', ko: '약속 일정'},
    {es: 'nhân viên', ko: '직원'}, {es: 'phòng họp', ko: '회의실'}, {es: 'công tác', ko: '출장'}
  ],
  quiz: [
    {q: '거래처의 연장자 Nguyễn Văn Hùng 씨를 정중하게 부르는 말은?', opts: ['ông Nguyễn', 'anh Văn', 'ông Hùng', 'bạn Nguyễn Văn'], a: 2, ex: '마지막 이름(Hùng)에 호칭(ông)을 붙여요.'},
    {q: '"Đây là danh thiếp của tôi."의 뜻은?', opts: ['제 명함입니다.', '명함 주세요.', '명함을 잃어버렸어요.', '명함이 없어요.'], a: 0, ex: 'danh thiếp = 명함, của tôi = 나의.'},
    {q: '"출장으로 왔습니다"는?', opts: ['Tôi đến đây du lịch.', 'Tôi đến đây công tác.', 'Tôi đến đây học.', 'Tôi đến đây ăn.'], a: 1, ex: 'công tác = 출장, du lịch = 여행.'},
    {q: '문장 끝에 붙여 공손함을 더하는 말은?', opts: ['à', 'ơi', 'nhé', 'ạ'], a: 3, ex: 'ơi는 부를 때, nhé는 부드러운 권유·확인이에요.'},
    {q: '"báo giá"는?', opts: ['계약서', '회의실', '견적서', '명함'], a: 2, ex: 'Tôi sẽ gửi báo giá qua email. = 견적서를 이메일로 보내겠습니다.'}
  ],
  poll: {q: '해외 출장에서 가장 긴장되는 순간은?', opts: ['🤝 첫인사·명함 교환', '🎤 프레젠테이션', '🍽️ 비즈니스 식사·술자리', '📞 전화 통화', '🧾 가격 협상']},
  write: {prompt: '안내 데스크에서 약속을 알리는 문장을 만들어 보세요.', pattern: 'Tôi có hẹn với ___ lúc ___ giờ.', hint: '사람 이름 앞에 anh / chị / ông / bà를 붙이고, 시간은 숫자로 넣어 보세요.', example: 'Tôi có hẹn với chị Mai lúc ba giờ.'},
  dialog: { title: '거래처 안내 데스크에서', lines: [
    {who: 'npc', es: 'Chào anh. Anh cần gặp ai ạ?', ko: '안녕하세요. 누구를 만나러 오셨나요?'},
    {who: 'me', opts: [
      {es: 'Tôi có hẹn với ông Hùng lúc mười giờ.', ko: '10시에 흥 씨와 약속이 있습니다.', ok: true},
      {es: 'Cho tôi một cốc cà phê sữa đá.', ko: '연유 아이스커피 한 잔 주세요.', ok: false, why: '여기는 카페가 아니라 사무실 안내 데스크예요.'},
      {es: 'Tạm biệt!', ko: '안녕히 계세요!', ok: false, why: '도착하자마자 작별 인사는 어색해요.'}
    ]},
    {who: 'npc', es: 'Vâng. Anh tên là gì ạ?', ko: '네. 성함이 어떻게 되세요?'},
    {who: 'me', opts: [
      {es: 'Tôi ba mươi tuổi.', ko: '저는 서른 살이에요.', ok: false, why: '이름을 물었는데 나이로 답했어요.'},
      {es: 'Tôi là Kim Jun-ho, công ty Hanbit. Đây là danh thiếp của tôi.', ko: '한빛 회사의 김준호입니다. 제 명함입니다.', ok: true}
    ]},
    {who: 'npc', es: 'Cảm ơn anh. Mời anh ngồi đợi một chút. Anh uống trà hay cà phê ạ?', ko: '감사합니다. 잠시 앉아서 기다려 주세요. 차 드릴까요, 커피 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Hai trăm nghìn.', ko: '20만 동이요.', ok: false, why: '가격을 묻지 않았어요.'},
      {es: 'Có, tôi có.', ko: '네, 있어요.', ok: false, why: '차와 커피 중 하나를 고르는 질문이에요.'},
      {es: 'Cho tôi trà, cảm ơn chị.', ko: '차로 주세요, 감사합니다.', ok: true}
    ]},
    {who: 'npc', es: 'Chào anh Jun-ho, tôi là Hùng. Rất vui được gặp anh!', ko: '안녕하세요 준호 씨, 저는 흥입니다. 만나서 반갑습니다!'},
    {who: 'me', opts: [
      {es: 'Chào em!', ko: '안녕, 동생!', ok: false, why: '처음 만난 거래처 책임자에게 em은 실례예요. ông을 써요.'},
      {es: 'Rất vui được gặp ông. Cảm ơn ông đã dành thời gian.', ko: '만나 뵙게 되어 반갑습니다. 시간 내 주셔서 감사합니다.', ok: true}
    ]}
  ]}
});

/* ───────── 16. 관광 ───────── */
window.VAMOS.chapters.push({
  id: 'sightseeing', part: 'practical', no: 16, emoji: '🏛️',
  ko: '관광', es: 'Tham quan', en: 'Sightseeing',
  scene: '하노이 관광 안내 센터에 들렀다가 박물관 매표소로 가요. 운영 시간·입장료·할인·투어 정보를 베트남어로 알아내세요.',
  goals: ['관광지의 운영 시간과 입장료를 물어볼 수 있다', '학생 할인과 휴관일을 확인할 수 있다', '가이드 투어를 묻고 사진 촬영 가능 여부를 확인할 수 있다'],
  phrases: [
    {es: 'Ở đây có bản đồ thành phố không?', ko: '여기 시내 지도 있나요?', pr: '어 더이 꺼 반 도 타인 포 콩'},
    {es: 'Chị giới thiệu giúp tôi chỗ nào đẹp được không?', ko: '가 볼 만한 곳을 추천해 주실 수 있나요?', pr: '찌 저이 티에우 줍 또이 쪼 나오 댑 드억 콩'},
    {es: 'Bảo tàng mở cửa lúc mấy giờ?', ko: '박물관은 몇 시에 열어요?', pr: '바오 땅 머 끄어 룩 머이 저', mk: 'qa', ans: {es: 'Mở cửa lúc tám giờ, đóng cửa lúc năm giờ chiều.', ko: '8시에 열고 오후 5시에 닫아요.'}},
    {es: 'Vé vào cửa bao nhiêu tiền?', ko: '입장료가 얼마예요?', pr: '배 바오 끄어 바오 니에우 띠엔', mk: 'short'},
    {es: 'Có giảm giá cho sinh viên không?', ko: '학생 할인 있나요?', pr: '꺼 잠 자 쩌 싱 비엔 콩'},
    {es: 'Thứ Hai có mở cửa không?', ko: '월요일에도 문을 여나요?', pr: '트 하이 꺼 머 끄어 콩'},
    {es: 'Ở đây chụp ảnh được không?', ko: '여기서 사진 찍어도 되나요?', pr: '어 더이 쭙 아인 드억 콩', mk: 'qa', ans: {es: 'Được, nhưng không dùng đèn flash.', ko: '돼요, 하지만 플래시는 쓰지 마세요.'}},
    {es: 'Có hướng dẫn viên nói tiếng Anh không?', ko: '영어 하는 가이드 있나요?', pr: '꺼 흐엉 전 비엔 너이 띠엥 아인 콩'},
    {es: 'Tour bắt đầu lúc mấy giờ?', ko: '투어는 몇 시에 시작해요?', pr: '뚜어 밧 더우 룩 머이 저'},
    {es: 'Cho tôi hai vé.', ko: '표 두 장 주세요.', pr: '쩌 또이 하이 배', mk: 'short'},
    {es: 'Cấm chụp ảnh', ko: '사진 촬영 금지', pr: '껌 쭙 아인', mk: 'look'},
    {es: 'Tạm đóng cửa để tu sửa', ko: '보수 공사로 임시 휴관', pr: '땀 동 끄어 데 뚜 스어', mk: 'look'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남의 박물관은 월요일에 쉬는 곳이 많고, 점심시간에 잠시 문을 닫는 곳도 있어요. 하노이의 호찌민 묘소(Lăng Chủ tịch Hồ Chí Minh)는 오전에만 개방하고 정기 휴관일과 연중 보수 기간이 있으니 꼭 미리 확인하세요.'},
    {mk: 'lang', ko: '"동사 + được không?"은 "~해도 되나요? / ~할 수 있나요?"라는 만능 표현이에요: Chụp ảnh được không?(사진 찍어도 돼요?), Vào được không?(들어가도 돼요?). 대답은 "Được"(돼요) 또는 "Không được"(안 돼요).'},
    {mk: 'culture', ko: '절(chùa)이나 사당(đền)에서는 어깨와 무릎을 가리는 옷이 예의이고, 법당에 들어갈 때 신발을 벗는 곳이 많아요. 호이안 구시가지(phố cổ Hội An)는 관람권을 사서 고택·회관 등을 둘러보는 방식이에요.'}
  ],
  vocab: [
    {es: 'bảo tàng', ko: '박물관'}, {es: 'chùa', ko: '절, 사찰'}, {es: 'đền', ko: '사당'},
    {es: 'vé', ko: '표, 입장권'}, {es: 'hướng dẫn viên', ko: '가이드, 안내원'}, {es: 'giờ mở cửa', ko: '개방 시간'},
    {es: 'trung tâm thông tin du lịch', ko: '관광 안내 센터'}, {es: 'triển lãm', ko: '전시회'}, {es: 'phố cổ', ko: '구시가지'},
    {es: 'giảm giá', ko: '할인'}, {es: 'tờ rơi', ko: '안내 전단, 팸플릿'}, {es: 'lối vào', ko: '입구'}
  ],
  quiz: [
    {q: '"입장료가 얼마예요?"는?', opts: ['Lối vào ở đâu?', 'Vé vào cửa bao nhiêu tiền?', 'Mấy giờ mở cửa?', 'Vé ở đâu?'], a: 1, ex: 'vé vào cửa = 입장권, bao nhiêu tiền? = 얼마예요?'},
    {q: '박물관 입구의 "Cấm chụp ảnh"는?', opts: ['사진 촬영 가능', '사진 판매처', '포토존', '사진 촬영 금지'], a: 3, ex: 'cấm = 금지하다, chụp ảnh = 사진 찍다.'},
    {q: '"학생 할인 있나요?"에 맞는 것은?', opts: ['Có giảm giá cho sinh viên không?', 'Bạn là sinh viên à?', 'Sinh viên ở đâu?', 'Tôi là sinh viên.'], a: 0, ex: 'giảm giá = 할인, sinh viên = 대학생.'},
    {q: '"Tạm đóng cửa để tu sửa"를 보면?', opts: ['오늘 무료 입장', '보수 공사로 임시 휴관', '특별 전시 중', '공연 중'], a: 1, ex: 'tạm = 임시로, đóng cửa = 문을 닫다, tu sửa = 보수하다.'},
    {q: '"hướng dẫn viên"은?', opts: ['오디오 가이드', '안내 책자', '가이드(안내원)', '관광 안내소'], a: 2, ex: 'hướng dẫn = 안내하다, viên = ~하는 사람.'}
  ],
  poll: {q: '베트남 여행에서 가장 가 보고 싶은 관광지 유형은?', opts: ['🏛️ 박물관·유적', '🛕 사찰·사당', '🏮 호이안 같은 구시가지', '⛰️ 하롱베이 같은 자연 경관', '🎭 수상인형극 공연', '🛍️ 시장·야시장']},
  write: {prompt: '관광지에서 허락을 구하는 문장을 만들어 보세요.', pattern: 'Ở đây ___ được không?', hint: 'chụp ảnh / ăn uống / mang ba lô vào 등을 넣어 보세요.', example: 'Ở đây mang ba lô vào được không?'},
  dialog: { title: '박물관 매표소에서', lines: [
    {who: 'npc', es: 'Chào chị. Chị cần gì ạ?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi một cốc cà phê.', ko: '커피 한 잔 주세요.', ok: false, why: '여기는 카페가 아니라 매표소예요.'},
      {es: 'Cho tôi hai vé. Bao nhiêu tiền ạ?', ko: '표 두 장 주세요. 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'Bốn mươi nghìn một vé ạ.', ko: '한 장에 4만 동입니다.'},
    {who: 'me', opts: [
      {es: 'Nhà vệ sinh ở đâu?', ko: '화장실 어디예요?', ok: false, why: '지금은 표를 사는 중이에요. 할인을 물어볼 기회예요.'},
      {es: 'Tôi bốn mươi tuổi.', ko: '저는 마흔 살이에요.', ok: false, why: '나이가 아니라 가격 이야기를 하고 있어요.'},
      {es: 'Có giảm giá cho sinh viên không ạ?', ko: '학생 할인 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ. Sinh viên được giảm một nửa, chỉ hai mươi nghìn thôi.', ko: '네. 학생은 반값이라 2만 동이에요.'},
    {who: 'me', opts: [
      {es: 'Hay quá! Đây là thẻ sinh viên của tôi. Ở đây chụp ảnh được không?', ko: '좋네요! 학생증 여기 있어요. 여기서 사진 찍어도 되나요?', ok: true},
      {es: 'Tôi không đói.', ko: '저 배 안 고파요.', ok: false, why: '대화와 상관없는 대답이에요.'}
    ]},
    {who: 'npc', es: 'Được, nhưng không dùng đèn flash nhé. Tour tiếng Anh bắt đầu lúc hai giờ.', ko: '돼요, 하지만 플래시는 쓰지 마세요. 영어 투어는 2시에 시작해요.'},
    {who: 'me', opts: [
      {es: 'Xin lỗi, chúng tôi đóng cửa rồi.', ko: '죄송해요, 저희 문 닫았어요.', ok: false, why: '그건 직원이 할 말이에요.'},
      {es: 'Tuyệt quá! Cảm ơn chị nhiều.', ko: '정말 좋아요! 감사합니다.', ok: true}
    ]}
  ]}
});

/* ───────── 17. 시니어·장애인 여행 ───────── */
window.VAMOS.chapters.push({
  id: 'accessible', part: 'practical', no: 17, emoji: '♿',
  ko: '시니어·장애인 여행', es: 'Du lịch không rào cản', en: 'Senior & Disabled Travellers',
  scene: '휠체어를 쓰는 어머니와 하노이를 여행해요. 호텔과 관광지에서 접근성 시설을 확인하고 필요한 도움을 정중하게 요청해 보세요.',
  goals: ['엘리베이터·경사로·장애인 화장실이 있는지 물어볼 수 있다', '자신이나 동행인의 필요(휠체어, 청각 등)를 설명할 수 있다', '"giúp tôi"로 정중하게 도움을 부탁할 수 있다'],
  phrases: [
    {es: 'Có thang máy không?', ko: '엘리베이터 있나요?', pr: '꺼 탕 마이 콩', mk: 'short'},
    {es: 'Xe lăn vào được không?', ko: '휠체어로 들어갈 수 있나요?', pr: '쌔 란 바오 드억 콩', mk: 'qa', ans: {es: 'Được, có đường dốc ở bên phải.', ko: '네, 오른쪽에 경사로가 있어요.'}},
    {es: 'Có nhà vệ sinh cho người khuyết tật không?', ko: '장애인 화장실 있나요?', pr: '꺼 냐 베 신 쩌 응어이 쿠옛 떳 콩'},
    {es: 'Mẹ tôi phải ngồi xe lăn.', ko: '어머니가 휠체어를 타세요.', pr: '매 또이 파이 응오이 쌔 란'},
    {es: 'Tôi đi lại khó khăn.', ko: '걷는 게 불편해요.', pr: '또이 디 라이 커 칸'},
    {es: 'Tôi bị khiếm thính. Anh viết ra giúp tôi được không?', ko: '저는 청각장애가 있어요. 써 주실 수 있나요?', pr: '또이 비 키엠 팅. 아인 비엣 자 줍 또이 드억 콩'},
    {es: 'Có bao nhiêu bậc thang?', ko: '계단이 몇 개 있나요?', pr: '꺼 바오 니에우 벅 탕'},
    {es: 'Có giảm giá cho người cao tuổi không?', ko: '경로 할인 있나요?', pr: '꺼 잠 자 쩌 응어이 까오 뚜오이 콩'},
    {es: 'Anh giúp tôi một chút được không?', ko: '좀 도와주실 수 있나요?', pr: '아인 줍 또이 못 쭛 드억 콩', mk: 'short'},
    {es: 'Ghế ưu tiên', ko: '우선 좌석 (교통약자석)', pr: '게 으우 띠엔', mk: 'look'},
    {es: 'Lối đi dành cho người khuyết tật', ko: '장애인 전용 통로', pr: '로이 디 자인 쩌 응어이 쿠옛 떳', mk: 'look'},
    {es: 'Chị có cần giúp gì không ạ?', ko: '도움이 필요하세요?', pr: '찌 꺼 껀 줍 지 콩 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남 도심의 인도는 오토바이 주차와 노점 때문에 휠체어로 다니기 어려운 곳이 많아요. 짧은 거리라도 차량 호출 앱으로 승용차(ô tô)를 부르는 편이 편하고, 대형 쇼핑몰과 신축 호텔은 엘리베이터와 장애인 화장실을 잘 갖추고 있어요.'},
    {mk: 'lang', ko: '"người cao tuổi"(어르신), "người khuyết tật"(장애인)는 공손한 표현이에요. 부탁할 때는 동사 뒤에 "giúp tôi"를 붙이면 "~해 주세요"가 돼요: Viết giúp tôi.(써 주세요), Gọi taxi giúp tôi.(택시 불러 주세요)'},
    {mk: 'culture', ko: '베트남은 어르신을 공경하는 문화가 강해서 버스나 줄에서 노인에게 자리를 양보하는 모습을 흔히 볼 수 있어요. 경로 할인은 베트남 국민만 대상인 곳도 있으니 외국인도 적용되는지 매표소에서 물어보세요.'}
  ],
  vocab: [
    {es: 'xe lăn', ko: '휠체어'}, {es: 'thang máy', ko: '엘리베이터'}, {es: 'đường dốc', ko: '경사로'},
    {es: 'bậc thang', ko: '계단'}, {es: 'người cao tuổi', ko: '어르신, 노인'}, {es: 'người khuyết tật', ko: '장애인'},
    {es: 'nhà vệ sinh', ko: '화장실'}, {es: 'gậy', ko: '지팡이'}, {es: 'lối vào', ko: '입구'},
    {es: 'ghế ưu tiên', ko: '우선 좌석'}, {es: 'máy trợ thính', ko: '보청기'}, {es: 'khiếm thị', ko: '시각장애'}
  ],
  quiz: [
    {q: '"엘리베이터 있나요?"는?', opts: ['Có thang máy không?', 'Có bậc thang không?', 'Có xe lăn không?', 'Có ghế không?'], a: 0, ex: 'thang máy = 엘리베이터, bậc thang = 계단.'},
    {q: '"Ghế ưu tiên" 표지판이 뜻하는 것은?', opts: ['예약석', '판매용 의자', '우선 좌석', '흡연석'], a: 2, ex: 'ưu tiên = 우선.'},
    {q: '"써 주세요"처럼 부탁할 때 동사 뒤에 붙이는 말은?', opts: ['của tôi', 'với tôi', 'cho tôi xem', 'giúp tôi'], a: 3, ex: 'Viết giúp tôi. = 써 주세요.'},
    {q: '"Tôi đi lại khó khăn."의 뜻은?', opts: ['길을 잃었어요.', '걷는 게 불편해요.', '여행이 힘들어요.', '돌아가고 싶어요.'], a: 1, ex: 'đi lại = 다니다, khó khăn = 어려운.'},
    {q: '"경로 할인"과 관계있는 단어는?', opts: ['người cao tuổi', 'sinh viên', 'trẻ em', 'nhân viên'], a: 0, ex: 'người cao tuổi = 어르신.'}
  ],
  poll: {q: '여행지를 고를 때 가장 중요하게 확인하는 편의시설은?', opts: ['🛗 엘리베이터', '🚻 깨끗한 화장실', '🪑 쉴 수 있는 벤치·그늘', '🚕 차량 호출 앱', '🏥 가까운 병원']},
  write: {prompt: '동행인의 필요를 설명하고 도움을 부탁하는 문장을 써 보세요.', pattern: '___ giúp tôi được không?', hint: 'Gọi taxi / Viết ra / Mở cửa 같은 동사구를 넣어 보세요.', example: 'Gọi taxi giúp tôi được không?'},
  dialog: { title: '호텔에서 접근성 확인하기', lines: [
    {who: 'npc', es: 'Chào anh, anh đặt phòng chưa ạ?', ko: '안녕하세요, 예약하셨나요?'},
    {who: 'me', opts: [
      {es: 'Rồi, tôi tên là Park. Mẹ tôi phải ngồi xe lăn.', ko: '네, 박이라고 합니다. 어머니가 휠체어를 타세요.', ok: true},
      {es: 'Chưa, tôi chưa ăn.', ko: '아니요, 아직 안 먹었어요.', ok: false, why: '식사가 아니라 예약 여부를 물었어요.'}
    ]},
    {who: 'npc', es: 'Vâng. Phòng của anh ở tầng năm ạ.', ko: '네. 객실은 5층입니다.'},
    {who: 'me', opts: [
      {es: 'Tầng năm đẹp quá!', ko: '5층 정말 예쁘네요!', ok: false, why: '휠체어 이동이 가능한지 먼저 확인해야 해요.'},
      {es: 'Cho tôi hai vé.', ko: '표 두 장 주세요.', ok: false, why: '여기는 매표소가 아니라 호텔이에요.'},
      {es: 'Có thang máy không ạ? Xe lăn vào được không?', ko: '엘리베이터 있나요? 휠체어로 들어갈 수 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ. Thang máy ở bên trái, phòng tắm cũng rộng.', ko: '네. 엘리베이터는 왼쪽에 있고, 욕실도 넓어요.'},
    {who: 'me', opts: [
      {es: 'Tốt quá. Anh giúp tôi mang hành lý lên được không?', ko: '잘됐네요. 짐을 올려다 주실 수 있나요?', ok: true},
      {es: 'Tôi không thích lắm.', ko: '별로 마음에 안 들어요.', ok: false, why: '원하던 조건이에요. 이제 필요한 도움을 부탁해 보세요.'}
    ]},
    {who: 'npc', es: 'Dạ được, em mang lên ngay ạ.', ko: '네, 바로 올려 드릴게요.'},
    {who: 'me', opts: [
      {es: 'Tạm biệt, hẹn gặp lại năm sau!', ko: '안녕히 계세요, 내년에 봬요!', ok: false, why: '이제 막 체크인했어요. 감사 인사가 자연스러워요.'},
      {es: 'Cảm ơn anh nhiều ạ.', ko: '정말 감사합니다.', ok: true}
    ]}
  ]}
});

/* ───────── 18. 아이와 함께 여행 ───────── */
window.VAMOS.chapters.push({
  id: 'children', part: 'practical', no: 18, emoji: '🧸',
  ko: '아이와 함께 여행', es: 'Du lịch cùng trẻ em', en: 'Travel with Children',
  scene: '다섯 살 아이와 함께 다낭으로 가족 여행 중이에요. 식당·호텔·놀이 시설에서 아이에게 필요한 것들을 베트남어로 요청해 보세요.',
  goals: ['아기 의자·어린이 메뉴·아기 침대를 요청할 수 있다', '아이의 나이와 요금(무료 여부)을 묻고 답할 수 있다', '아이 음식에 맵거나 자극적인 재료를 빼 달라고 말할 수 있다'],
  phrases: [
    {es: 'Có ghế ăn cho trẻ em không?', ko: '아기(어린이) 의자 있나요?', pr: '꺼 게 안 쩌 째 앰 콩', mk: 'qa', ans: {es: 'Có, để em mang ra ngay.', ko: '네, 바로 가져다 드릴게요.'}},
    {es: 'Có thực đơn cho trẻ em không?', ko: '어린이 메뉴 있나요?', pr: '꺼 특 던 쩌 째 앰 콩'},
    {es: 'Con tôi năm tuổi.', ko: '우리 아이는 다섯 살이에요.', pr: '껀 또이 남 뚜오이', mk: 'short'},
    {es: 'Trẻ em có phải mua vé không?', ko: '아이도 표를 사야 하나요?', pr: '째 앰 꺼 파이 무어 배 콩', mk: 'qa', ans: {es: 'Trẻ em dưới một mét được miễn phí.', ko: '키 1m 미만 어린이는 무료예요.'}},
    {es: 'Ở đây có chỗ thay bỉm không?', ko: '여기 기저귀 갈 곳 있나요?', pr: '어 더이 꺼 쪼 타이 빔 콩'},
    {es: 'Gần đây có công viên không?', ko: '근처에 공원 있나요?', pr: '건 더이 꺼 꽁 비엔 콩'},
    {es: 'Đừng cho ớt vào món của bé nhé.', ko: '아이 음식엔 고추를 넣지 말아 주세요.', pr: '등 쩌 엇 바오 먼 꾸어 배 녜'},
    {es: 'Cho tôi xin một cái thìa nhỏ.', ko: '작은 숟가락 하나 주세요.', pr: '쩌 또이 씬 못 까이 티어 녀'},
    {es: 'Có cũi cho em bé không?', ko: '아기 침대 있나요?', pr: '꺼 꾸이 쩌 앰 배 콩'},
    {es: 'Con tôi bị sốt.', ko: '아이가 열이 나요.', pr: '껀 또이 비 솟', mk: 'short'},
    {es: 'Khu vui chơi trẻ em', ko: '어린이 놀이 구역', pr: '쿠 부이 쩌이 째 앰', mk: 'look'},
    {es: 'Bé dễ thương quá! Bé mấy tuổi rồi?', ko: '아기 너무 귀여워요! 몇 살이에요?', pr: '배 제 트엉 꽈! 배 머이 뚜오이 조이', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '기저귀는 북부에서 "bỉm", 남부에서 "tã"라고 해요. 숟가락도 북부는 thìa, 남부는 muỗng이에요. 어린아이는 "bé"라고 부르면 다정하게 들리고, 내 아이는 "con tôi"(우리 아이)라고 말해요.'},
    {mk: 'culture', ko: '베트남 사람들은 아이를 아주 좋아해서 처음 보는 사람이 아이 볼을 만지거나 안아 보려 하기도 해요. 악의 없는 친근함이니, 불편하면 웃으며 "Bé hơi nhát ạ"(아이가 좀 수줍어해요)라고 말해 보세요.'},
    {mk: 'culture', ko: '오토바이가 많은 길을 건널 때는 아이 손을 꼭 잡고, 뛰지 말고 일정한 속도로 천천히 건너세요. 운전자들이 보행자의 속도를 보고 피해 가기 때문에 갑자기 멈추거나 뛰면 오히려 위험해요.'}
  ],
  vocab: [
    {es: 'trẻ em', ko: '어린이'}, {es: 'em bé', ko: '아기'}, {es: 'bỉm / tã', ko: '기저귀 (북부 / 남부)'},
    {es: 'xe đẩy', ko: '유모차'}, {es: 'ghế ăn trẻ em', ko: '아기 식탁 의자'}, {es: 'sữa bột', ko: '분유'},
    {es: 'bình sữa', ko: '젖병'}, {es: 'đồ chơi', ko: '장난감'}, {es: 'công viên', ko: '공원'},
    {es: 'cũi', ko: '아기 침대'}, {es: 'kem chống nắng', ko: '선크림'}, {es: 'khu vui chơi', ko: '놀이 구역'}
  ],
  quiz: [
    {q: '식당에서 "아기 의자 있나요?"는?', opts: ['Có cũi cho em bé không?', 'Có xe đẩy không?', 'Có ghế ăn cho trẻ em không?', 'Có đồ chơi không?'], a: 2, ex: 'ghế ăn = 식탁 의자. cũi는 아기 침대예요.'},
    {q: '호찌민(남부)에서 기저귀를 사려면 어떤 단어가 더 잘 통할까요?', opts: ['bỉm', 'sữa', 'thìa', 'tã'], a: 3, ex: '북부는 bỉm, 남부는 tã라고 해요.'},
    {q: '"Trẻ em dưới một mét được miễn phí."의 뜻은?', opts: ['키 1m 미만 어린이는 무료예요.', '어린이는 1m 앞에 서세요.', '어린이 요금은 1만 동이에요.', '어린이는 들어갈 수 없어요.'], a: 0, ex: 'dưới = ~ 아래, miễn phí = 무료.'},
    {q: '"아이 음식엔 고추를 넣지 마세요"에서 "~하지 마세요"에 해당하는 말은?', opts: ['Cho', 'Đừng', 'Có', 'Được'], a: 1, ex: 'Đừng + 동사 = ~하지 마세요.'},
    {q: '"Con tôi bị sốt."는 어떤 상황일까요?', opts: ['아이가 배고파요', '아이가 졸려요', '아이가 열이 나요', '아이가 길을 잃었어요'], a: 2, ex: 'bị sốt = 열이 나다.'}
  ],
  poll: {q: '아이와 여행할 때 가장 챙기기 어려운 것은?', opts: ['🍽️ 아이 입맛에 맞는 식사', '😴 낮잠·수면 시간', '🚻 화장실·기저귀', '🌞 더위·자외선', '🛵 복잡한 도로 건너기']},
  write: {prompt: '아이를 위해 필요한 것을 요청하는 문장을 만들어 보세요.', pattern: 'Có ___ cho trẻ em không?', hint: 'ghế ăn / thực đơn / khu vui chơi 등을 넣어 보세요.', example: 'Có thực đơn cho trẻ em không?'},
  dialog: { title: '가족 식당에서 주문하기', lines: [
    {who: 'npc', es: 'Chào anh chị! Mình đi mấy người ạ?', ko: '안녕하세요! 몇 분이세요?'},
    {who: 'me', opts: [
      {es: 'Tôi muốn đổi tiền.', ko: '환전하고 싶어요.', ok: false, why: '여기는 환전소가 아니라 식당이에요.'},
      {es: 'Hai người lớn và một bé. Có ghế ăn cho trẻ em không?', ko: '어른 둘, 아이 하나요. 아기 의자 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ, em mang ra ngay. Đây là thực đơn ạ.', ko: '있어요, 바로 가져다 드릴게요. 메뉴판 여기 있습니다.'},
    {who: 'me', opts: [
      {es: 'Cho tôi thêm ớt.', ko: '고추 더 주세요.', ok: false, why: '아이와 함께 먹을 음식이라 매운 걸 피해야 해요.'},
      {es: 'Bé dễ thương quá!', ko: '아기 너무 귀여워요!', ok: false, why: '그건 직원이 우리 아이를 보고 할 말이에요.'},
      {es: 'Có món nào không cay cho bé không?', ko: '아이가 먹을 안 매운 요리 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có cơm chiên trứng và súp gà, không cay ạ.', ko: '달걀볶음밥과 닭고기 수프가 있는데 안 매워요.'},
    {who: 'me', opts: [
      {es: 'Trẻ em có phải mua vé không?', ko: '아이도 표를 사야 하나요?', ok: false, why: '식당에서는 표가 필요 없어요.'},
      {es: 'Cho tôi một đĩa cơm chiên trứng, và cho tôi xin một cái thìa nhỏ nhé.', ko: '달걀볶음밥 하나 주시고, 작은 숟가락도 하나 부탁해요.', ok: true}
    ]},
    {who: 'npc', es: 'Vâng ạ. Bé dễ thương quá! Bé mấy tuổi rồi?', ko: '네. 아기 너무 귀여워요! 몇 살이에요?'},
    {who: 'me', opts: [
      {es: 'Bé năm tuổi rồi. Cảm ơn chị!', ko: '다섯 살이에요. 고마워요!', ok: true},
      {es: 'Năm mươi nghìn.', ko: '5만 동이요.', ok: false, why: '가격이 아니라 아이 나이를 물었어요.'}
    ]}
  ]}
});
