window.VAMOS = window.VAMOS || {chapters: []};

/* ===== 27. Khẩn cấp ===== */
window.VAMOS.chapters.push({
  id: 'emergencies', part: 'safe', no: 27, emoji: '🚨',
  ko: '긴급 상황', es: 'Khẩn cấp', en: 'Emergencies',
  widget: 'signs',
  scene: '호찌민시 거리에서 일행이 더위에 갑자기 쓰러졌습니다. 주변 사람에게 도움을 요청하고 구급차를 부르는 미션입니다.',
  goals: ['위급한 순간에 짧고 크게 도움을 요청할 수 있다', '구급차·경찰·소방(115·113·114)을 불러 달라고 말할 수 있다', '비상 표지판을 읽고 의미를 파악할 수 있다'],
  phrases: [
    {es: 'Cứu tôi với!', ko: '살려 주세요!', pr: '끄우 또이 버이', mk: 'short'},
    {es: 'Giúp tôi với!', ko: '도와주세요!', pr: '줍 또이 버이'},
    {es: 'Cẩn thận!', ko: '조심해요!', pr: '껀 턴', mk: 'short'},
    {es: 'Cháy! Cháy!', ko: '불이야! 불이야!', pr: '짜이! 짜이!'},
    {es: 'Gọi xe cấp cứu giúp tôi!', ko: '구급차 좀 불러 주세요!', pr: '고이 쌔 껍 끄우 줍 또이'},
    {es: 'Gọi công an giúp tôi!', ko: '경찰 좀 불러 주세요!', pr: '고이 꽁 안 줍 또이'},
    {es: 'Đây là trường hợp khẩn cấp.', ko: '긴급 상황이에요.', pr: '더이 라 쯔엉 헙 컨 껍'},
    {es: 'Ở đây có ai là bác sĩ không?', ko: '여기 의사분 계세요?', pr: '어 더이 꺼 아이 라 박 시 콩', mk: 'qa', ans: {es: 'Có, tôi là y tá.', ko: '네, 저 간호사예요.'}},
    {es: 'Cho tôi mượn điện thoại được không?', ko: '전화 좀 빌려주실 수 있나요?', pr: '쩌 또이 므언 디엔 토아이 드억 콩', mk: 'qa', ans: {es: 'Được, đây.', ko: '그럼요, 여기요.'}},
    {es: 'Bạn tôi bị ngất.', ko: '친구가 기절했어요.', pr: '반 또이 비 응엇'},
    {es: 'Lối thoát hiểm', ko: '비상구 (표지판)', pr: '로이 토앗 히엠', mk: 'look'},
    {es: 'Bình tĩnh! Xe cấp cứu đang đến.', ko: '진정하세요! 구급차가 오고 있어요.', pr: '빈 띤! 쌔 껍 끄우 당 덴', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남 긴급전화는 113 경찰(công an), 114 화재·구조, 115 구급차예요. 공공 구급차는 도착이 늦을 수 있어서 외국인이 많이 찾는 국제병원의 응급 번호를 미리 저장해 두는 여행자도 많아요. 한국 외교부 영사콜센터(+82-2-3210-0404)는 24시간 도움을 받을 수 있어요.'},
    {mk: 'lang', ko: '"~ với!"는 부탁을 절박하게 만드는 말이에요: Cứu tôi với!(살려 줘요!), Giúp tôi với!(도와줘요!). 위급할 때는 문법보다 짧고 크게 외치는 게 중요해요.'},
    {mk: 'lang', ko: '경찰은 보통 "công an"이라고 하고, 교통경찰은 "cảnh sát giao thông"이라고 해요. 구급차는 "xe cấp cứu", 응급실은 "phòng cấp cứu"로 cấp cứu(응급)가 공통으로 들어가요.'}
  ],
  vocab: [
    {es: 'xe cấp cứu', ko: '구급차'}, {es: 'công an', ko: '경찰, 공안'}, {es: 'cứu hỏa', ko: '소방'},
    {es: 'bệnh viện', ko: '병원'}, {es: 'bác sĩ', ko: '의사'}, {es: 'y tá', ko: '간호사'},
    {es: 'phòng cấp cứu', ko: '응급실'}, {es: 'tai nạn', ko: '사고'}, {es: 'vết thương', ko: '상처'},
    {es: 'khẩn cấp', ko: '긴급'}, {es: 'lối thoát hiểm', ko: '비상구'}, {es: 'đám cháy', ko: '화재'}
  ],
  quiz: [
    {q: '베트남에서 구급차를 부르는 번호는?', opts: ['113', '114', '119', '115'], a: 3, ex: '113 경찰, 114 화재·구조, 115 구급차.'},
    {q: '"구급차 좀 불러 주세요!"는?', opts: ['Gọi xe cấp cứu giúp tôi!', 'Gọi taxi giúp tôi!', 'Gọi công an giúp tôi!', 'Gọi bạn tôi giúp tôi!'], a: 0, ex: 'xe cấp cứu = 구급차, giúp tôi = ~해 주세요.'},
    {q: '건물의 "Lối thoát hiểm" 표지판은?', opts: ['출입 금지', '비상구', '안내소', '화장실'], a: 1, ex: 'thoát = 벗어나다, hiểm = 위험.'},
    {q: '"Cẩn thận!"은 언제 외칠까요?', opts: ['고마울 때', '배고플 때', '위험을 알릴 때', '작별할 때'], a: 2, ex: 'Cẩn thận! = 조심해요!'},
    {q: '"Bạn tôi bị ngất."의 뜻은?', opts: ['친구를 잃어버렸어요.', '친구가 다쳤어요.', '친구가 화났어요.', '친구가 기절했어요.'], a: 3, ex: 'ngất = 기절하다.'}
  ],
  poll: {q: '해외여행 중 가장 걱정되는 긴급 상황은?', opts: ['🤒 갑자기 아플 때', '👜 소지품 분실·도난', '🧭 길을 잃었을 때', '🛵 오토바이 교통사고', '🌀 태풍·폭우']},
  write: {prompt: '위급 상황에서 무엇을 불러 달라고 부탁해 보세요.', pattern: 'Gọi ___ giúp tôi!', hint: 'xe cấp cứu / công an / bác sĩ / taxi 등을 넣어 보세요.', example: 'Gọi bác sĩ giúp tôi!'},
  dialog: {title: '길에서 일행이 쓰러졌어요', lines: [
    {who: 'npc', es: 'Có chuyện gì thế? Chị có sao không?', ko: '무슨 일이에요? 괜찮으세요?'},
    {who: 'me', opts: [
      {es: 'Hẹn gặp lại!', ko: '또 만나요!', ok: false, why: '위급 상황이에요. 도움을 요청해야 해요.'},
      {es: 'Giúp tôi với! Bạn tôi bị ngất.', ko: '도와주세요! 친구가 기절했어요.', ok: true},
      {es: 'Tôi muốn đổi tiền.', ko: '환전하고 싶어요.', ok: false, why: '지금은 친구를 도와야 할 때예요.'}
    ]},
    {who: 'npc', es: 'Trời ơi! Để tôi xem. Bạn chị có thở không?', ko: '세상에! 제가 볼게요. 친구분 숨은 쉬어요?'},
    {who: 'me', opts: [
      {es: 'Bạn tôi ba mươi tuổi.', ko: '친구는 서른 살이에요.', ok: false, why: '나이가 아니라 숨을 쉬는지 물었어요.'},
      {es: 'Có, nhưng không trả lời. Gọi xe cấp cứu giúp tôi!', ko: '네, 그런데 대답을 안 해요. 구급차 좀 불러 주세요!', ok: true}
    ]},
    {who: 'npc', es: 'Tôi gọi một một năm ngay. Ở đây có ai là bác sĩ không?', ko: '바로 115에 전화할게요. 여기 의사분 계세요?'},
    {who: 'npc', es: 'Tôi là y tá. Chị ấy bị say nắng. Đưa chị ấy vào chỗ mát đi!', ko: '저 간호사예요. 더위를 먹었네요. 그늘로 옮기세요!'},
    {who: 'me', opts: [
      {es: 'Vâng! Cảm ơn chị. Chị giúp tôi một chút được không?', ko: '네! 감사합니다. 좀 도와주실래요?', ok: true},
      {es: 'Không, cảm ơn.', ko: '아니요, 괜찮아요.', ok: false, why: '간호사의 도움을 거절할 상황이 아니에요.'},
      {es: 'Trời nắng quá!', ko: '햇볕이 정말 강하네요!', ok: false, why: '감상이 아니라 행동이 필요해요.'}
    ]},
    {who: 'npc', es: 'Bình tĩnh! Xe cấp cứu đang đến rồi.', ko: '진정하세요! 구급차가 오고 있어요.'},
    {who: 'me', opts: [
      {es: 'Cháy! Cháy!', ko: '불이야! 불이야!', ok: false, why: '불이 난 게 아니에요. 잘못 외치면 혼란을 줘요.'},
      {es: 'Cảm ơn mọi người nhiều lắm!', ko: '모두 정말 감사합니다!', ok: true}
    ]}
  ]}
});

/* ===== 28. Công an ===== */
window.VAMOS.chapters.push({
  id: 'police', part: 'safe', no: 28, emoji: '👮',
  ko: '경찰서', es: 'Công an', en: 'Police',
  scene: '호찌민시 부이비엔 거리에서 오토바이 날치기에 휴대폰을 빼앗겼습니다. 관할 공안(công an phường)에 가서 신고하고 보험용 확인서(giấy xác nhận)를 받아 오는 미션입니다.',
  goals: ['분실·도난 사실을 경찰에 신고할 수 있다', '언제·어디서·어떻게 일어났는지 설명할 수 있다', '보험용 확인서와 통역·대사관 연락을 요청할 수 있다'],
  phrases: [
    {es: 'Đồn công an gần nhất ở đâu?', ko: '가장 가까운 경찰서가 어디예요?', pr: '돈 꽁 안 건 녓 어 더우'},
    {es: 'Tôi bị mất ví.', ko: '지갑을 잃어버렸어요.', pr: '또이 비 멋 비', mk: 'short'},
    {es: 'Tôi bị cướp giật điện thoại.', ko: '휴대폰을 날치기당했어요.', pr: '또이 비 끄업 젓 디엔 토아이'},
    {es: 'Hộ chiếu của tôi bị mất cắp.', ko: '여권을 도난당했어요.', pr: '호 찌에우 꾸어 또이 비 멋 깝'},
    {es: 'Tôi muốn trình báo.', ko: '신고하고 싶어요.', pr: '또이 무온 찐 바오', mk: 'short'},
    {es: 'Chuyện xảy ra lúc nào?', ko: '언제 일어난 일이에요?', pr: '쭈옌 싸이 자 룩 나오', mk: 'qa', ans: {es: 'Khoảng chín giờ tối hôm qua.', ko: '어젯밤 9시쯤이요.'}},
    {es: 'Bị mất ở đâu?', ko: '어디서 잃어버렸어요?', pr: '비 멋 어 더우', mk: 'qa', ans: {es: 'Trên phố Bùi Viện.', ko: '부이비엔 거리에서요.'}},
    {es: 'Tôi cần giấy xác nhận để làm bảo hiểm.', ko: '보험 처리용 확인서가 필요해요.', pr: '또이 껀 저이 싹 년 데 람 바오 히엠'},
    {es: 'Ở đây có ai nói tiếng Anh không?', ko: '여기 영어 하시는 분 있나요?', pr: '어 더이 꺼 아이 너이 띠엥 아인 콩'},
    {es: 'Tôi muốn liên lạc với Tổng Lãnh sự quán Hàn Quốc.', ko: '한국 총영사관에 연락하고 싶어요.', pr: '또이 무온 리엔 락 버이 똥 라인 스 꽌 한 꾸옥'},
    {es: 'Công an phường', ko: '동(phường) 관할 공안 (파출소 간판)', pr: '꽁 안 프엉', mk: 'look'},
    {es: 'Anh điền vào tờ khai này nhé.', ko: '이 신고서를 작성해 주세요.', pr: '아인 디엔 바오 떠 카이 나이 녜', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '호찌민 같은 대도시에서는 오토바이를 탄 날치기(cướp giật)가 종종 일어나요. 휴대폰은 도로 쪽이 아닌 안쪽 손으로 들고, 가방은 몸 앞쪽으로 메세요. 피해를 당하면 사건 장소 관할 공안(công an phường)에 신고하고 확인서를 받아 두어야 여행자 보험 청구가 쉬워요.'},
    {mk: 'lang', ko: '"bị + 동사"는 좋지 않은 일을 "당했다"는 뜻이에요: bị mất(잃어버리다), bị trộm(도둑맞다), bị cướp giật(날치기당하다). 아플 때도 같은 bị를 써요(Tôi bị sốt. 열이 나요).'},
    {mk: 'culture', ko: '여권을 잃어버리면 경찰 확인서를 받은 뒤 하노이의 주베트남 대한민국 대사관이나 호찌민·다낭 총영사관에서 여행증명서 등을 발급받아야 해요. 베트남은 출국할 때 출입국 관리 당국(xuất nhập cảnh)의 추가 절차도 필요하니 시간을 넉넉히 잡으세요.'}
  ],
  vocab: [
    {es: 'đồn công an', ko: '경찰서'}, {es: 'ví', ko: '지갑'}, {es: 'hộ chiếu', ko: '여권'},
    {es: 'điện thoại', ko: '휴대폰, 전화'}, {es: 'túi xách', ko: '가방, 핸드백'}, {es: 'kẻ trộm', ko: '도둑'},
    {es: 'giấy xác nhận', ko: '확인서'}, {es: 'bảo hiểm', ko: '보험'}, {es: 'phiên dịch', ko: '통역(사)'},
    {es: 'đại sứ quán', ko: '대사관'}, {es: 'tờ khai', ko: '신고서, 서식'}, {es: 'máy ảnh', ko: '카메라'}
  ],
  quiz: [
    {q: '"지갑을 잃어버렸어요"는?', opts: ['Tôi bị mất ví.', 'Tôi mua ví.', 'Tôi có ví.', 'Tôi tìm thấy ví.'], a: 0, ex: 'bị mất = 잃어버리다(당하다), ví = 지갑.'},
    {q: '"cướp giật"은 어떤 범죄일까요?', opts: ['소매치기 없는 분실', '날치기', '사기', '교통 위반'], a: 1, ex: '오토바이 등으로 물건을 낚아채 가는 날치기예요.'},
    {q: '보험 청구를 위해 경찰에 요청할 서류는?', opts: ['hộ chiếu', 'hóa đơn', 'giấy xác nhận', 'thực đơn'], a: 2, ex: 'Tôi cần giấy xác nhận để làm bảo hiểm.'},
    {q: '"Chuyện xảy ra lúc nào?"는 무엇을 묻나요?', opts: ['장소', '피해 금액', '범인의 생김새', '일이 일어난 시간'], a: 3, ex: 'lúc nào = 언제.'},
    {q: '"Anh điền vào tờ khai này nhé."라는 말을 들으면?', opts: ['신고서를 작성한다', '돈을 낸다', '사진을 찍는다', '집에 간다'], a: 0, ex: 'điền = 기입하다, tờ khai = 신고서.'}
  ],
  poll: {q: '여행 중 가장 잃어버리기 싫은 물건은?', opts: ['🛂 여권', '📱 휴대폰', '💳 지갑·카드', '📷 카메라', '🎒 배낭 전체']},
  write: {prompt: '무엇을 잃어버렸거나 도난당했는지 신고하는 문장을 써 보세요.', pattern: 'Tôi bị mất ___ ở ___.', hint: '물건(ví / điện thoại / hộ chiếu)과 장소(trên xe buýt / ở chợ / trên phố)를 넣어 보세요.', example: 'Tôi bị mất điện thoại ở chợ Bến Thành.'},
  dialog: {title: '경찰서에서 도난 신고하기', lines: [
    {who: 'npc', es: 'Chào anh. Anh cần gì?', ko: '안녕하세요. 무슨 일이세요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi hai vé.', ko: '표 두 장 주세요.', ok: false, why: '여기는 매표소가 아니라 경찰서예요.'},
      {es: 'Tôi muốn trình báo. Tôi bị cướp giật điện thoại.', ko: '신고하고 싶어요. 휴대폰을 날치기당했어요.', ok: true}
    ]},
    {who: 'npc', es: 'Chuyện xảy ra lúc nào và ở đâu?', ko: '언제, 어디서 일어난 일이에요?'},
    {who: 'me', opts: [
      {es: 'Tôi đến từ Hàn Quốc.', ko: '저는 한국에서 왔어요.', ok: false, why: '출신이 아니라 시간과 장소를 물었어요.'},
      {es: 'Rất vui được gặp anh.', ko: '만나서 반가워요.', ok: false, why: '신고 중에 할 인사가 아니에요.'},
      {es: 'Khoảng chín giờ tối hôm qua, trên phố Bùi Viện.', ko: '어젯밤 9시쯤, 부이비엔 거리에서요.', ok: true}
    ]},
    {who: 'npc', es: 'Anh có nhìn thấy người đó không?', ko: '그 사람을 보셨어요?'},
    {who: 'me', opts: [
      {es: 'Có, người đó đi xe máy, mặc áo đen.', ko: '네, 오토바이를 타고 있었고 검은 옷을 입었어요.', ok: true},
      {es: 'Điện thoại của tôi màu trắng đẹp lắm.', ko: '제 휴대폰은 하얀색이라 아주 예뻐요.', ok: false, why: '범인을 봤는지 물었어요. 범인의 특징을 말해요.'}
    ]},
    {who: 'npc', es: 'Được rồi. Anh điền vào tờ khai này nhé.', ko: '알겠습니다. 이 신고서를 작성해 주세요.'},
    {who: 'me', opts: [
      {es: 'Không cần, tạm biệt.', ko: '필요 없어요, 안녕히 계세요.', ok: false, why: '신고서를 써야 확인서를 받을 수 있어요.'},
      {es: 'Vâng. Tôi cần giấy xác nhận để làm bảo hiểm được không?', ko: '네. 보험 처리용 확인서를 받을 수 있을까요?', ok: true}
    ]},
    {who: 'npc', es: 'Được. Ngày mai anh quay lại lấy giấy nhé.', ko: '네. 내일 다시 와서 확인서를 받아 가세요.'}
  ]}
});

/* ===== 29. Sức khỏe ===== */
window.VAMOS.chapters.push({
  id: 'health', part: 'safe', no: 29, emoji: '🩺',
  ko: '건강·약국', es: 'Sức khỏe', en: 'Health',
  widget: 'body',
  scene: '후에(Huế) 여행 사흘째, 열이 나고 목이 아픕니다. 약국(nhà thuốc)에서 증상을 설명하고 필요하면 병원 진료를 받는 미션입니다.',
  goals: ['"Tôi bị + 증상"으로 아픈 곳과 증상을 설명할 수 있다', '알레르기와 복용 중인 약을 알릴 수 있다', '약 먹는 방법과 횟수를 이해할 수 있다'],
  phrases: [
    {es: 'Tôi bị sốt.', ko: '열이 나요.', pr: '또이 비 솟', mk: 'short'},
    {es: 'Tôi bị đau họng.', ko: '목이 아파요.', pr: '또이 비 다우 홍'},
    {es: 'Tôi bị đau bụng và tiêu chảy.', ko: '배가 아프고 설사를 해요.', pr: '또이 비 다우 붕 바 띠에우 짜이'},
    {es: 'Tôi bị dị ứng với penicillin.', ko: '페니실린 알레르기가 있어요.', pr: '또이 비 지 응 버이 페니실린'},
    {es: 'Có thuốc giảm đau không?', ko: '진통제 있나요?', pr: '꺼 투옥 잠 다우 콩', mk: 'qa', ans: {es: 'Có, đây là paracetamol.', ko: '네, 이건 파라세타몰이에요.'}},
    {es: 'Thuốc này uống thế nào?', ko: '이 약은 어떻게 먹어요?', pr: '투옥 나이 우옹 테 나오', mk: 'qa', ans: {es: 'Ngày uống ba lần, sau khi ăn.', ko: '하루 세 번, 식후에 드세요.'}},
    {es: 'Tôi cần gặp bác sĩ.', ko: '의사를 만나야 해요.', pr: '또이 껀 갑 박 시'},
    {es: 'Gần đây có bệnh viện quốc tế không?', ko: '근처에 국제병원 있나요?', pr: '건 더이 꺼 벤 비엔 꾸옥 떼 콩'},
    {es: 'Tôi có bảo hiểm du lịch.', ko: '여행자 보험이 있어요.', pr: '또이 꺼 바오 히엠 주 릭'},
    {es: 'Tôi bị say nắng.', ko: '더위를 먹었어요.', pr: '또이 비 싸이 낭', mk: 'short'},
    {es: 'Nhà thuốc', ko: '약국 (간판)', pr: '냐 투옥', mk: 'look'},
    {es: 'Chị bị như thế này từ bao giờ?', ko: '언제부터 이러셨어요?', pr: '찌 비 녀 테 나이 뜨 바오 저', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '증상은 "Tôi bị + 증상"으로 말해요: bị sốt(열), bị ho(기침), bị cảm(감기). 아픈 부위는 "bị đau + 부위": đau đầu(두통), đau răng(치통), đau lưng(요통).'},
    {mk: 'culture', ko: '베트남에는 골목마다 약국(nhà thuốc, hiệu thuốc)이 있고 대형 약국 체인도 많아요. 처방전 없이 항생제를 파는 곳도 있지만 함부로 먹지 말고, 증상이 심하면 큰 병원이나 국제병원에서 진료를 받으세요. 진료비 영수증과 진단서는 보험 청구용으로 꼭 챙기세요.'},
    {mk: 'culture', ko: '수돗물은 그냥 마시지 말고 생수를 사 드세요. 더운 낮에는 물을 자주 마시고, 그늘에서 쉬는 것이 더위 먹기(say nắng)를 막는 가장 좋은 방법이에요.'}
  ],
  vocab: [
    {es: 'nhà thuốc', ko: '약국'}, {es: 'thuốc', ko: '약'}, {es: 'bác sĩ', ko: '의사'},
    {es: 'bệnh viện', ko: '병원'}, {es: 'đơn thuốc', ko: '처방전'}, {es: 'sốt', ko: '열'},
    {es: 'ho', ko: '기침'}, {es: 'cảm', ko: '감기'}, {es: 'dị ứng', ko: '알레르기'},
    {es: 'thuốc giảm đau', ko: '진통제'}, {es: 'đau đầu', ko: '두통'}, {es: 'bảo hiểm', ko: '보험'}
  ],
  quiz: [
    {q: '"목이 아파요"는?', opts: ['Tôi bị đau đầu.', 'Tôi bị đau bụng.', 'Tôi bị đau răng.', 'Tôi bị đau họng.'], a: 3, ex: 'họng = 목(구멍), đầu = 머리, bụng = 배.'},
    {q: '"Ngày uống ba lần, sau khi ăn."의 뜻은?', opts: ['하루 세 번, 식후에 드세요.', '하루 세 번, 식전에 드세요.', '사흘 동안 드세요.', '세 알씩 드세요.'], a: 0, ex: 'sau khi ăn = 먹은 후에, trước khi ăn = 먹기 전에.'},
    {q: '"thuốc giảm đau"는?', opts: ['감기약', '진통제', '소화제', '해열제'], a: 1, ex: 'giảm = 줄이다, đau = 통증.'},
    {q: '증상을 말할 때 "Tôi ___ sốt."의 빈칸에 들어갈 말은?', opts: ['là', 'có', 'bị', 'được'], a: 2, ex: '아픈 증상은 bị로 말해요.'},
    {q: '"Chị bị như thế này từ bao giờ?"는 무엇을 묻나요?', opts: ['아픈 부위', '증상이 시작된 시점', '보험 여부', '알레르기'], a: 1, ex: 'từ bao giờ = 언제부터.'}
  ],
  poll: {q: '여행 갈 때 꼭 챙기는 상비약은?', opts: ['💊 진통·해열제', '🤢 소화제·지사제', '🤧 감기약', '🩹 반창고·연고', '🦟 모기 기피제']},
  write: {prompt: '약사에게 증상을 설명하는 문장을 써 보세요.', pattern: 'Tôi bị ___ từ ___.', hint: '증상(sốt / ho / đau bụng)과 시점(hôm qua / sáng nay / hai ngày trước)을 넣어 보세요.', example: 'Tôi bị ho từ hôm qua.'},
  dialog: {title: '약국에서 증상 설명하기', lines: [
    {who: 'npc', es: 'Chào chị, chị cần thuốc gì ạ?', ko: '안녕하세요, 어떤 약이 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Tôi muốn ăn phở.', ko: '쌀국수 먹고 싶어요.', ok: false, why: '여기는 식당이 아니라 약국이에요.'},
      {es: 'Tôi bị sốt và đau họng.', ko: '열이 나고 목이 아파요.', ok: true}
    ]},
    {who: 'npc', es: 'Chị bị như thế này từ bao giờ?', ko: '언제부터 이러셨어요?'},
    {who: 'me', opts: [
      {es: 'Ba lần một ngày.', ko: '하루에 세 번이요.', ok: false, why: '횟수가 아니라 언제부터인지 물었어요.'},
      {es: 'Ở khách sạn.', ko: '호텔에서요.', ok: false, why: '장소가 아니라 시점을 물었어요.'},
      {es: 'Từ tối hôm qua.', ko: '어젯밤부터요.', ok: true}
    ]},
    {who: 'npc', es: 'Chị có bị dị ứng thuốc gì không?', ko: '약 알레르기가 있으세요?'},
    {who: 'me', opts: [
      {es: 'Có, tôi bị dị ứng với penicillin.', ko: '네, 페니실린 알레르기가 있어요.', ok: true},
      {es: 'Tôi không đồng ý.', ko: '동의하지 않아요.', ok: false, why: '알레르기가 있는지 정확히 알려야 해요.'}
    ]},
    {who: 'npc', es: 'Vâng. Đây là thuốc hạ sốt và thuốc ngậm. Ngày uống ba lần, sau khi ăn.', ko: '네. 해열제와 목캔디형 약이에요. 하루 세 번, 식후에 드세요.'},
    {who: 'me', opts: [
      {es: 'Cho tôi thêm ớt.', ko: '고추 더 주세요.', ok: false, why: '목이 아픈데 매운 것을 찾는 건 엉뚱해요.'},
      {es: 'Cảm ơn chị. Nếu không đỡ, gần đây có bệnh viện quốc tế không?', ko: '감사합니다. 만약 낫지 않으면, 근처에 국제병원 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ, cách đây khoảng hai cây số. Chị nghỉ ngơi và uống nhiều nước nhé.', ko: '네, 여기서 2km쯤 떨어져 있어요. 푹 쉬시고 물을 많이 드세요.'}
  ]}
});

/* ===== 30. Ăn ngoài ===== */
window.VAMOS.chapters.push({
  id: 'eatingout', part: 'food', no: 30, emoji: '🍽️',
  ko: '레스토랑·바', es: 'Đi ăn ngoài', en: 'Eating Out',
  widget: 'menu',
  scene: '하노이 구시가지의 분짜 식당에서 점심을 먹고, 저녁엔 비아허이 집에서 안주와 맥주를 주문한 뒤 계산까지 마치는 미션입니다.',
  goals: ['직원을 부르고 메뉴판을 요청할 수 있다', '요리를 주문하고 고수·매운맛 등 취향을 말할 수 있다', '추천을 묻고 계산을 요청할 수 있다'],
  phrases: [
    {es: 'Em ơi!', ko: '여기요! (직원을 부를 때)', pr: '앰 어이', mk: 'short'},
    {es: 'Cho tôi xem thực đơn.', ko: '메뉴판 좀 보여 주세요.', pr: '쩌 또이 쌤 특 던'},
    {es: 'Cho tôi một bát phở bò.', ko: '소고기 쌀국수 한 그릇 주세요.', pr: '쩌 또이 못 밧 퍼 버'},
    {es: 'Món này là món gì?', ko: '이건 무슨 요리예요?', pr: '먼 나이 라 먼 지', mk: 'qa', ans: {es: 'Đây là bún chả, thịt nướng ăn với bún.', ko: '분짜예요, 숯불에 구운 고기를 쌀국수와 함께 먹어요.'}},
    {es: 'Quán mình có món gì ngon?', ko: '이 집은 뭐가 맛있어요?', pr: '꽌 민 꺼 먼 지 응온', mk: 'qa', ans: {es: 'Phở gà và nem rán đều ngon lắm ạ.', ko: '닭고기 쌀국수와 넴잔(튀긴 춘권) 둘 다 아주 맛있어요.'}},
    {es: 'Không cho rau mùi nhé.', ko: '고수는 빼 주세요.', pr: '콩 쩌 자우 무이 녜'},
    {es: 'Ít cay thôi.', ko: '조금만 맵게 해 주세요.', pr: '잇 까이 토이'},
    {es: 'Cho tôi thêm một cốc trà đá.', ko: '아이스티 한 잔 더 주세요.', pr: '쩌 또이 템 못 꼭 짜 다'},
    {es: 'Ngon quá!', ko: '정말 맛있어요!', pr: '응온 꽈', mk: 'short'},
    {es: 'Cho tôi thanh toán.', ko: '계산할게요.', pr: '쩌 또이 타인 또안'},
    {es: 'Món đặc biệt hôm nay', ko: '오늘의 특선 요리 (칠판 메뉴)', pr: '먼 닥 비엣 홈 나이', mk: 'look'},
    {es: 'Anh ăn ở đây hay mang về ạ?', ko: '드시고 가세요, 포장하세요?', pr: '아인 안 어 더이 하이 망 베 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남 식당에서는 직원을 "Em ơi!"(비슷하거나 어린 직원), "Anh ơi! / Chị ơi!"(나이가 있어 보이는 직원)라고 불러요. 손을 들고 소리 내어 부르는 게 전혀 무례하지 않아요. 테이블 위 물수건(khăn lạnh)이나 땅콩 등은 쓰면 소액이 계산서에 붙는 경우가 있어요.'},
    {mk: 'lang', ko: '그릇·잔을 부르는 말이 남북이 달라요: 그릇은 북부 bát / 남부 tô, 잔은 북부 cốc / 남부 ly. 고수도 북부 rau mùi, 남부 ngò라고 해요. 하노이에서는 bát과 cốc, 호찌민에서는 tô와 ly를 쓰면 자연스러워요.'},
    {mk: 'culture', ko: '하노이 사람들은 아침에 퍼(phở)를 즐겨 먹어서 인기 퍼집은 아침에 붐비고 재료가 떨어지면 일찍 문을 닫기도 해요. 분짜(bún chả)는 점심 메뉴로 특히 사랑받아요.'}
  ],
  vocab: [
    {es: 'thực đơn', ko: '메뉴판'}, {es: 'bát / tô', ko: '그릇 (북부 / 남부)'}, {es: 'đũa', ko: '젓가락'},
    {es: 'thìa / muỗng', ko: '숟가락 (북부 / 남부)'}, {es: 'cốc / ly', ko: '잔, 컵 (북부 / 남부)'}, {es: 'trà đá', ko: '차가운 녹차 (아이스티)'},
    {es: 'bia', ko: '맥주'}, {es: 'đồ uống', ko: '음료'}, {es: 'món chính', ko: '메인 요리'},
    {es: 'nước mắm', ko: '피시소스'}, {es: 'quán ăn', ko: '식당'}, {es: 'mang về', ko: '포장 (가져가기)'}
  ],
  quiz: [
    {q: '식당에서 젊은 직원을 부를 때 가장 자연스러운 말은?', opts: ['Ông ơi!', 'Em ơi!', 'Cứu tôi với!', 'Cẩn thận!'], a: 1, ex: '나보다 어리거나 비슷한 직원은 em으로 불러요.'},
    {q: '"고수는 빼 주세요"는?', opts: ['Cho tôi thêm rau mùi.', 'Rau mùi ngon quá.', 'Không cho rau mùi nhé.', 'Rau mùi là gì?'], a: 2, ex: 'Không cho + 재료 = ~ 넣지 마세요.'},
    {q: '호찌민(남부)에서 "쌀국수 한 그릇"을 주문할 때 그릇 단위는?', opts: ['tô', 'bát', 'cốc', 'đĩa'], a: 0, ex: '남부는 tô, 북부는 bát이에요.'},
    {q: '"Anh ăn ở đây hay mang về ạ?"라고 물으면?', opts: ['맛이 어떤지', '몇 명인지', '얼마인지', '먹고 갈지 포장할지'], a: 3, ex: 'ăn ở đây = 여기서 먹다, mang về = 가져가다.'},
    {q: '"Ít cay thôi."의 뜻은?', opts: ['아주 맵게요.', '조금만 맵게요.', '맵지 않아요?', '매운 걸 못 먹어요.'], a: 1, ex: 'ít = 조금, cay = 매운.'}
  ],
  poll: {q: '베트남 식당에서 제일 먼저 먹어 보고 싶은 요리는?', opts: ['🍜 phở bò', '🥢 bún chả', '🥖 bánh mì', '🥞 bánh xèo', '🍚 cơm tấm', '🌶️ bún bò Huế']},
  write: {prompt: '요리를 주문하면서 빼고 싶은 재료도 말해 보세요.', pattern: 'Cho tôi ___, không cho ___ nhé.', hint: '요리(một bát phở gà / một suất bún chả)와 뺄 재료(hành / ớt / rau mùi)를 넣어 보세요.', example: 'Cho tôi một bát phở gà, không cho hành nhé.'},
  dialog: {title: '분짜 식당에서 점심 주문하기', lines: [
    {who: 'npc', es: 'Mời anh vào! Anh đi mấy người ạ?', ko: '어서 오세요! 몇 분이세요?'},
    {who: 'me', opts: [
      {es: 'Tôi bị mất ví.', ko: '지갑을 잃어버렸어요.', ok: false, why: '여기는 경찰서가 아니라 식당이에요.'},
      {es: 'Một người thôi. Cho tôi xem thực đơn.', ko: '혼자예요. 메뉴판 좀 보여 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Đây ạ. Quán em có bún chả và nem rán.', ko: '여기 있습니다. 저희 가게는 분짜와 넴잔이 있어요.'},
    {who: 'me', opts: [
      {es: 'Cho tôi thanh toán.', ko: '계산할게요.', ok: false, why: '아직 주문도 안 했어요.'},
      {es: 'Tạm biệt!', ko: '안녕히 계세요!', ok: false, why: '방금 들어왔어요. 메뉴를 물어보세요.'},
      {es: 'Bún chả là món gì?', ko: '분짜는 무슨 요리예요?', ok: true}
    ]},
    {who: 'npc', es: 'Thịt lợn nướng than, ăn với bún và nước chấm chua ngọt ạ.', ko: '숯불에 구운 돼지고기를 쌀국수와 새콤달콤한 소스에 찍어 먹는 거예요.'},
    {who: 'me', opts: [
      {es: 'Hay quá! Cho tôi một suất bún chả và một phần nem rán.', ko: '좋네요! 분짜 1인분이랑 넴잔 하나 주세요.', ok: true},
      {es: 'Tôi không ăn được.', ko: '저는 못 먹어요.', ok: false, why: '알레르기나 식단 제한이 없는 상황이에요. 주문해 보세요.'}
    ]},
    {who: 'npc', es: 'Vâng. Anh uống gì ạ?', ko: '네. 음료는 뭘로 하시겠어요?'},
    {who: 'me', opts: [
      {es: 'Ba mươi tuổi.', ko: '서른 살이요.', ok: false, why: '나이가 아니라 음료를 물었어요.'},
      {es: 'Cho tôi một cốc trà đá. Ít cay thôi nhé.', ko: '아이스티 한 잔 주세요. 그리고 조금만 맵게 해 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Dạ, có ngay ạ!', ko: '네, 바로 나옵니다!'}
  ]}
});

/* ===== 31. Đi chợ ===== */
window.VAMOS.chapters.push({
  id: 'selfcatering', part: 'food', no: 31, emoji: '🛒',
  ko: '장보기·요리', es: 'Đi chợ nấu ăn', en: 'Self-Catering',
  scene: '다낭의 숙소에 머물며 직접 저녁을 해 먹기로 했습니다. 한시장(Chợ Hàn)에서 원하는 양만큼 재료를 사고, 흥정하고, 조리법을 물어보는 미션입니다.',
  goals: ['cân(kg)·lạng(100g) 단위로 원하는 양을 주문할 수 있다', '가격을 묻고 부드럽게 흥정할 수 있다', '재료의 신선도와 조리법을 물어볼 수 있다'],
  phrases: [
    {es: 'Cái này bao nhiêu tiền một cân?', ko: '이거 1kg에 얼마예요?', pr: '까이 나이 바오 니에우 띠엔 못 껀', mk: 'qa', ans: {es: 'Tám mươi nghìn một cân.', ko: '1kg에 8만 동이에요.'}},
    {es: 'Cho tôi nửa cân thịt bò.', ko: '소고기 500그램 주세요.', pr: '쩌 또이 느어 껀 팃 버'},
    {es: 'Cho tôi ba lạng tôm.', ko: '새우 300그램 주세요.', pr: '쩌 또이 바 랑 똠'},
    {es: 'Đắt quá!', ko: '너무 비싸요!', pr: '닷 꽈', mk: 'short'},
    {es: 'Bớt cho tôi một chút được không?', ko: '조금 깎아 주실 수 있어요?', pr: '벗 쩌 또이 못 쭛 드억 콩'},
    {es: 'Cá này có tươi không?', ko: '이 생선 신선한가요?', pr: '까 나이 꺼 뜨어이 콩'},
    {es: 'Món này nấu thế nào?', ko: '이건 어떻게 요리해요?', pr: '먼 나이 너우 테 나오', mk: 'qa', ans: {es: 'Chị chỉ cần luộc mười phút thôi.', ko: '10분만 삶으면 돼요.'}},
    {es: 'Cho tôi một ít rau thơm.', ko: '향채(허브) 조금 주세요.', pr: '쩌 또이 못 잇 자우 텀'},
    {es: 'Gần đây có siêu thị không?', ko: '근처에 마트 있나요?', pr: '건 더이 꺼 시에우 티 콩'},
    {es: 'Cho tôi một cái túi.', ko: '봉투 하나 주세요.', pr: '쩌 또이 못 까이 뚜이', mk: 'short'},
    {es: 'Hàng tươi mỗi ngày', ko: '매일 들어오는 신선한 상품 (안내문)', pr: '항 뜨어이 모이 응아이', mk: 'look'},
    {es: 'Chị lấy bao nhiêu?', ko: '얼마나 드릴까요?', pr: '찌 러이 바오 니에우', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '시장에서는 무게 단위로 "cân"(1kg, 남부에서는 ký)과 "lạng"(100g, 특히 북부)을 많이 써요. nửa cân = 500g, hai lạng = 200g이에요. 개수로 살 때는 "quả"(과일 한 개), "bó"(채소 한 단)를 써요.'},
    {mk: 'culture', ko: '재래시장에서는 가격표가 없는 곳이 많아 흥정(mặc cả)이 자연스러워요. 웃으며 "Bớt chút được không?"이라고 물어보되 지나치게 깎지는 마세요. 가격표가 붙은 대형 마트나 편의점은 정찰제예요.'},
    {mk: 'culture', ko: '베트남 가정식 맛의 핵심은 피시소스(nước mắm)와 신선한 허브(rau thơm)예요. 시장에서 고기나 생선을 사면 허브나 고추를 덤으로 조금 얹어 주는 경우도 많아요.'}
  ],
  vocab: [
    {es: 'chợ', ko: '시장'}, {es: 'siêu thị', ko: '마트, 슈퍼마켓'}, {es: 'thịt bò', ko: '소고기'},
    {es: 'thịt lợn / thịt heo', ko: '돼지고기 (북부 / 남부)'}, {es: 'thịt gà', ko: '닭고기'}, {es: 'tôm', ko: '새우'},
    {es: 'cá', ko: '생선'}, {es: 'rau', ko: '채소'}, {es: 'trứng', ko: '달걀'},
    {es: 'gạo', ko: '쌀'}, {es: 'cân / ký', ko: '킬로그램 (북부 / 남부)'}, {es: 'rau thơm', ko: '향채, 허브'}
  ],
  quiz: [
    {q: '"소고기 500그램 주세요"는?', opts: ['Cho tôi năm cân thịt bò.', 'Cho tôi nửa cân thịt bò.', 'Cho tôi một lạng thịt bò.', 'Cho tôi hai cân thịt bò.'], a: 1, ex: 'nửa cân = 반 킬로그램 = 500g. năm cân은 5kg, một lạng은 100g이에요.'},
    {q: '"lạng"은 몇 그램일까요?', opts: ['10g', '1kg', '500g', '100g'], a: 3, ex: 'ba lạng = 300g.'},
    {q: '"좀 깎아 주실 수 있어요?"는?', opts: ['Bớt cho tôi một chút được không?', 'Cho tôi thêm một chút.', 'Đắt quá!', 'Bao nhiêu tiền?'], a: 0, ex: 'bớt = 줄이다, 깎다.'},
    {q: '"Cá này có tươi không?"는 무엇을 묻나요?', opts: ['생선 가격', '생선 요리법', '생선의 신선도', '생선 원산지'], a: 2, ex: 'tươi = 신선한.'},
    {q: '호찌민(남부) 시장에서 1kg을 말할 때 더 흔한 단어는?', opts: ['lạng', 'ký', 'bó', 'quả'], a: 1, ex: '북부는 cân, 남부는 ký를 많이 써요.'}
  ],
  poll: {q: '베트남 숙소에서 직접 요리한다면 무엇을 만들고 싶나요?', opts: ['🍜 쌀국수(phở)', '🌯 월남쌈(gỏi cuốn)', '🍤 마늘 새우볶음', '🍳 달걀볶음밥', '🥭 망고 샐러드']},
  write: {prompt: '시장에서 원하는 양만큼 재료를 주문해 보세요.', pattern: 'Cho tôi ___ cân ___.', hint: '양(một / nửa / hai)과 재료(xoài / thịt bò / tôm / cà chua)를 넣어 보세요.', example: 'Cho tôi một cân xoài.'},
  dialog: {title: '시장에서 재료 사기', lines: [
    {who: 'npc', es: 'Chị ơi, tôm tươi lắm! Chị mua gì?', ko: '손님, 새우 아주 싱싱해요! 뭐 사세요?'},
    {who: 'me', opts: [
      {es: 'Tôi bị sốt.', ko: '열이 나요.', ok: false, why: '여기는 약국이 아니라 시장이에요.'},
      {es: 'Tôm này bao nhiêu tiền một cân?', ko: '이 새우 1kg에 얼마예요?', ok: true}
    ]},
    {who: 'npc', es: 'Hai trăm năm mươi nghìn một cân ạ.', ko: '1kg에 25만 동이에요.'},
    {who: 'me', opts: [
      {es: 'Cho tôi mười cân.', ko: '10kg 주세요.', ok: false, why: '하룻저녁 요리에 10kg은 너무 많아요.'},
      {es: 'Ngon quá!', ko: '정말 맛있어요!', ok: false, why: '아직 먹어 보지도 않았어요.'},
      {es: 'Đắt quá! Bớt cho tôi một chút được không?', ko: '너무 비싸요! 조금 깎아 주실 수 있어요?', ok: true}
    ]},
    {who: 'npc', es: 'Thôi được, hai trăm hai mươi nghìn nhé. Chị lấy bao nhiêu?', ko: '좋아요, 22만 동에 드릴게요. 얼마나 드릴까요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi ba lạng. Món này nấu thế nào ngon?', ko: '300그램 주세요. 어떻게 요리하면 맛있어요?', ok: true},
      {es: 'Tôi không theo tôn giáo nào.', ko: '저는 종교가 없어요.', ok: false, why: '대화와 상관없는 말이에요.'}
    ]},
    {who: 'npc', es: 'Chị hấp với sả hoặc rang muối là ngon nhất. Em cho chị thêm ít rau thơm nhé.', ko: '레몬그라스와 쪄 먹거나 소금에 볶으면 제일 맛있어요. 허브도 조금 더 넣어 드릴게요.'},
    {who: 'me', opts: [
      {es: 'Không, tôi không thích rau.', ko: '아니요, 채소 싫어요.', ok: false, why: '덤으로 주는 호의는 감사히 받는 게 좋아요.'},
      {es: 'Tuyệt quá! Cảm ơn em nhiều.', ko: '정말 좋아요! 고마워요.', ok: true}
    ]}
  ]}
});

/* ===== 32. Ăn chay ===== */
window.VAMOS.chapters.push({
  id: 'vegetarian', part: 'food', no: 32, emoji: '🥗',
  ko: '채식·알레르기', es: 'Ăn chay và dị ứng', en: 'Vegetarian & Special Meals',
  scene: '함께 여행하는 동료는 채식주의자이고, 나는 땅콩 알레르기가 있습니다. 호찌민시의 식당에서 식단 조건을 정확히 전달하고 안전한 메뉴를 고르는 미션입니다.',
  goals: ['채식 여부와 먹지 못하는 재료를 말할 수 있다', '피시소스·땅콩 등 숨은 재료가 들어가는지 물어볼 수 있다', '알레르기의 심각성을 분명히 전달할 수 있다'],
  phrases: [
    {es: 'Tôi ăn chay.', ko: '저는 채식해요.', pr: '또이 안 짜이', mk: 'short'},
    {es: 'Ở đây có món chay không?', ko: '여기 채식 메뉴 있나요?', pr: '어 더이 꺼 먼 짜이 콩', mk: 'qa', ans: {es: 'Có, có đậu phụ sốt cà chua và rau xào.', ko: '네, 토마토소스 두부와 채소볶음이 있어요.'}},
    {es: 'Món này có thịt không?', ko: '이 요리에 고기 들어가요?', pr: '먼 나이 꺼 팃 콩', mk: 'qa', ans: {es: 'Không có thịt, nhưng có nước mắm.', ko: '고기는 없지만 피시소스가 들어가요.'}},
    {es: 'Đừng cho nước mắm nhé.', ko: '피시소스는 넣지 말아 주세요.', pr: '등 쩌 느억 맘 녜'},
    {es: 'Tôi bị dị ứng đậu phộng.', ko: '땅콩 알레르기가 있어요. (남부식 표현)', pr: '또이 비 지 응 더우 퐁'},
    {es: 'Tôi không ăn được hải sản.', ko: '해산물을 못 먹어요.', pr: '또이 콩 안 드억 하이 산'},
    {es: 'Món này có trứng hay sữa không?', ko: '이 요리에 달걀이나 우유가 들어가요?', pr: '먼 나이 꺼 쯩 하이 스어 콩'},
    {es: 'Nấu bằng dầu thực vật được không?', ko: '식물성 기름으로 요리해 주실 수 있나요?', pr: '너우 방 저우 특 벗 드억 콩'},
    {es: 'Không cho bột ngọt nhé.', ko: '조미료(MSG)는 넣지 말아 주세요.', pr: '콩 쩌 봇 응옷 녜'},
    {es: 'Tôi bị dị ứng nặng, có thể phải đi cấp cứu.', ko: '알레르기가 심해서 응급실에 가야 할 수도 있어요.', pr: '또이 비 지 응 낭, 꺼 테 파이 디 껍 끄우', mk: 'short'},
    {es: 'Cơm chay', ko: '채식 밥집 (간판)', pr: '껌 짜이', mk: 'look'},
    {es: 'Món này có đậu phộng, anh ăn được không?', ko: '이 요리에 땅콩이 들어가는데, 드실 수 있어요?', pr: '먼 나이 꺼 더우 퐁, 아인 안 드억 콩', mk: 'listen'}
  ],
  tips: [
    {mk: 'culture', ko: '베트남 요리는 고기가 안 보여도 피시소스(nước mắm), 새우 발효 소스(mắm tôm), 고기 육수가 들어가는 경우가 많아요. 확실한 채식을 원하면 채식 전문점(quán chay, cơm chay)을 찾으세요. 불교 신자들은 음력 초하루(mùng một)와 보름(rằm)에 채식을 하기도 해서 그날은 채식 식당이 붐벼요.'},
    {mk: 'lang', ko: '땅콩은 북부에서 "lạc", 남부에서 "đậu phộng"이고, 조미료(MSG)는 북부 "mì chính", 남부 "bột ngọt"이에요. 땅콩은 반찬·소스·고명으로 자주 뿌려지니, 알레르기 내용을 베트남어로 적은 카드를 보여 주는 게 가장 확실해요.'},
    {mk: 'lang', ko: '"Đừng + 동사"는 "~하지 마세요", "Không cho + 재료"는 "~은 넣지 말아 주세요"예요. 주문 끝에 nhé를 붙이면 부드럽게 들려요: Đừng cho lạc nhé.(땅콩 넣지 마세요)'}
  ],
  vocab: [
    {es: 'món chay', ko: '채식 요리'}, {es: 'đậu phụ / đậu hũ', ko: '두부 (북부 / 남부)'}, {es: 'rau', ko: '채소'},
    {es: 'nấm', ko: '버섯'}, {es: 'thịt', ko: '고기'}, {es: 'hải sản', ko: '해산물'},
    {es: 'trứng', ko: '달걀'}, {es: 'sữa', ko: '우유'}, {es: 'lạc / đậu phộng', ko: '땅콩 (북부 / 남부)'},
    {es: 'nước mắm', ko: '피시소스'}, {es: 'dị ứng', ko: '알레르기'}, {es: 'mì chính / bột ngọt', ko: '조미료 MSG (북부 / 남부)'}
  ],
  quiz: [
    {q: '"저는 채식해요"는?', opts: ['Tôi ăn chay.', 'Tôi ăn thịt.', 'Tôi ăn no rồi.', 'Tôi không đói.'], a: 0, ex: 'ăn chay = 채식하다.'},
    {q: '고기가 없어 보이는 베트남 요리에 흔히 숨어 있는 재료는?', opts: ['치즈', '버터', '간장', '피시소스(nước mắm)'], a: 3, ex: '채식이라면 nước mắm이 들어가는지 꼭 물어보세요.'},
    {q: '하노이(북부)에서 "땅콩"을 가장 흔히 이르는 말은?', opts: ['đậu phộng', 'lạc', 'đậu phụ', 'nấm'], a: 1, ex: '북부 lạc, 남부 đậu phộng. đậu phụ는 두부예요.'},
    {q: '"Đừng cho nước mắm nhé."의 뜻은?', opts: ['피시소스 더 주세요.', '피시소스가 어디 있어요?', '피시소스는 넣지 마세요.', '피시소스가 맛있네요.'], a: 2, ex: 'Đừng + 동사 = ~하지 마세요.'},
    {q: '"Món này có trứng hay sữa không?"는 무엇을 확인하나요?', opts: ['달걀·우유 포함 여부', '요리 가격', '조리 시간', '매운 정도'], a: 0, ex: 'trứng = 달걀, sữa = 우유, hay = 또는.'}
  ],
  poll: {q: '해외 식당에서 식단 요청을 해 본 적이 있나요?', opts: ['🙋 자주 해요', '🙂 한두 번', '😅 말하기 어려워 그냥 먹었어요', '🤷 필요 없었어요', '📝 카드나 번역 앱을 보여 줘요']},
  write: {prompt: '내가 먹지 못하는 재료를 알리는 문장을 써 보세요.', pattern: 'Tôi bị dị ứng ___, đừng cho ___ nhé.', hint: '알레르기 재료(lạc / tôm / trứng / sữa)를 두 빈칸에 넣어 보세요.', example: 'Tôi bị dị ứng tôm, đừng cho tôm nhé.'},
  dialog: {title: '채식·알레르기 조건으로 주문하기', lines: [
    {who: 'npc', es: 'Chào anh chị, anh chị dùng gì ạ?', ko: '안녕하세요, 뭘 드시겠어요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi hai cân thịt bò.', ko: '소고기 2kg 주세요.', ok: false, why: '시장이 아니라 식당이고, 동료는 채식주의자예요.'},
      {es: 'Bạn tôi ăn chay. Ở đây có món chay không?', ko: '제 동료가 채식을 해요. 여기 채식 메뉴 있나요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ. Có đậu phụ sốt cà chua và gỏi cuốn chay.', ko: '있어요. 토마토소스 두부와 채식 월남쌈이 있어요.'},
    {who: 'me', opts: [
      {es: 'Ngon quá!', ko: '정말 맛있어요!', ok: false, why: '아직 먹지도 않았어요. 숨은 재료부터 확인해요.'},
      {es: 'Món này có thịt không?', ko: '이 요리에 고기 들어가요?', ok: false, why: '이미 채식 메뉴라고 했어요. 피시소스 같은 숨은 재료를 물어봐야 해요.'},
      {es: 'Có nước mắm không ạ? Đừng cho nước mắm nhé.', ko: '피시소스 들어가나요? 피시소스는 넣지 말아 주세요.', ok: true}
    ]},
    {who: 'npc', es: 'Vâng, em dùng nước tương thay nước mắm ạ.', ko: '네, 피시소스 대신 간장을 쓸게요.'},
    {who: 'me', opts: [
      {es: 'Cảm ơn em. Còn tôi bị dị ứng đậu phộng. Nước chấm gỏi cuốn có đậu phộng không?', ko: '고마워요. 그리고 저는 땅콩 알레르기가 있어요. 월남쌈 소스에 땅콩이 들어가요?', ok: true},
      {es: 'Cho tôi thêm đậu phộng.', ko: '땅콩 더 주세요.', ok: false, why: '땅콩 알레르기가 있는데 위험해요!'}
    ]},
    {who: 'npc', es: 'Dạ có. Em đổi sang nước chấm khác cho anh nhé.', ko: '네, 들어가요. 다른 소스로 바꿔 드릴게요.'},
    {who: 'me', opts: [
      {es: 'Không sao, có một chút cũng được.', ko: '괜찮아요, 조금은 들어가도 돼요.', ok: false, why: '심한 알레르기는 아주 적은 양도 위험해요. 분명히 말해야 해요.'},
      {es: 'Cảm ơn em. Tôi bị dị ứng nặng, nhờ em cẩn thận giúp nhé.', ko: '고마워요. 알레르기가 심하니 꼭 주의해 주세요.', ok: true}
    ]}
  ]}
});

/* ===== 33. Đọc thực đơn ===== */
window.VAMOS.chapters.push({
  id: 'decoder', part: 'food', no: 33, emoji: '📜',
  ko: '메뉴판 해독', es: 'Đọc thực đơn', en: 'Menu Decoder',
  scene: '사진 하나 없이 베트남어로만 적힌 메뉴판을 받았습니다. 요리 이름과 조리법 단어를 해독해서 하노이·후에·호이안·호찌민의 대표 요리를 골라 보는 미션입니다.',
  goals: ['대표 요리 이름을 보고 어떤 음식인지 알 수 있다', '조리법 단어(nướng·chiên·xào·luộc 등)로 메뉴를 추측할 수 있다', '면 종류와 고기 익힘 정도를 골라 주문할 수 있다'],
  phrases: [
    {es: 'phở bò tái', ko: '살짝 익힌 소고기를 올린 쌀국수', pr: '퍼 버 따이', mk: 'look'},
    {es: 'bún chả', ko: '숯불 돼지고기 + 쌀국수 + 새콤달콤한 소스 (하노이)', pr: '분 짜', mk: 'look'},
    {es: 'bánh mì thịt', ko: '고기 반미 (베트남식 바게트 샌드위치)', pr: '바인 미 팃'},
    {es: 'gỏi cuốn', ko: '새우·채소를 라이스페이퍼로 만 생 월남쌈', pr: '고이 꾸온'},
    {es: 'bánh xèo', ko: '바삭한 베트남식 부침개', pr: '바인 쌔오'},
    {es: 'cơm tấm sườn', ko: '부서진 쌀밥과 숯불 돼지갈비 (호찌민)', pr: '껌 떰 스언'},
    {es: 'bún bò Huế', ko: '레몬그라스 향의 매콤한 후에식 소고기 쌀국수', pr: '분 버 후에'},
    {es: 'cao lầu', ko: '두툼한 면에 고기·허브를 올린 호이안 국수', pr: '까오 러우'},
    {es: 'cà phê sữa đá', ko: '연유를 넣은 아이스커피', pr: '까 페 스어 다', mk: 'short'},
    {es: 'chè', ko: '콩·과일·젤리 등을 넣은 달콤한 디저트', pr: '째', mk: 'short'},
    {es: 'Món này nướng hay chiên?', ko: '이건 구운 거예요, 튀긴 거예요?', pr: '먼 나이 느엉 하이 찌엔', mk: 'qa', ans: {es: 'Nướng than ạ, không chiên.', ko: '숯불에 구운 거예요, 튀긴 게 아니에요.'}},
    {es: 'Anh ăn phở tái hay phở chín ạ?', ko: '고기를 살짝 익힌 퍼로 드릴까요, 완전히 익힌 퍼로 드릴까요?', pr: '아인 안 퍼 따이 하이 퍼 찐 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '조리법 단어만 알아도 메뉴판의 절반이 풀려요: nướng(구이), chiên·rán(튀김, 남부 chiên / 북부 rán), xào(볶음), luộc(삶음), hấp(찜), kho(조림). 고기 익힘은 tái(살짝 익힘), chín(완전히 익힘)이에요.'},
    {mk: 'lang', ko: '면과 밥 구분: phở(납작한 쌀국수), bún(둥글고 가는 쌀국수), miến(당면), mì(밀가루·달걀면), cơm(밥). bánh은 쌀가루나 밀가루로 만든 빵·떡·전 종류를 폭넓게 가리켜서 bánh mì(빵), bánh xèo(부침개), bánh cuốn(쌀전병)처럼 쓰여요.'},
    {mk: 'culture', ko: '지역마다 대표 요리가 달라요: 하노이는 phở와 bún chả, 후에는 bún bò Huế, 호이안은 cao lầu, 호찌민은 cơm tấm. 그 지역에 갔다면 꼭 현지 대표 요리를 맛보세요.'}
  ],
  vocab: [
    {es: 'nướng', ko: '구운'}, {es: 'chiên / rán', ko: '튀긴 (남부 / 북부)'}, {es: 'xào', ko: '볶은'},
    {es: 'luộc', ko: '삶은'}, {es: 'hấp', ko: '찐'}, {es: 'kho', ko: '조린'},
    {es: 'tái', ko: '살짝 익힌'}, {es: 'cay', ko: '매운'}, {es: 'ngọt', ko: '단'},
    {es: 'chua', ko: '신'}, {es: 'mặn', ko: '짠'}, {es: 'rau sống', ko: '생채소, 쌈 채소'}
  ],
  quiz: [
    {q: '메뉴의 "gà nướng"은 어떤 요리일까요?', opts: ['닭 볶음', '닭 튀김', '닭구이', '닭 삶음'], a: 2, ex: 'gà = 닭, nướng = 구운.'},
    {q: '"phở bò tái"의 소고기 상태는?', opts: ['살짝 익힘', '완전히 익힘', '튀김', '조림'], a: 0, ex: 'tái = 살짝 익힌, chín = 완전히 익힌.'},
    {q: '후에(Huế)의 대표 요리로 매콤한 소고기 쌀국수는?', opts: ['cơm tấm', 'cao lầu', 'bún chả', 'bún bò Huế'], a: 3, ex: '이름에 지역명 Huế가 들어 있어요.'},
    {q: '"cà phê sữa đá"는?', opts: ['따뜻한 블랙커피', '연유 아이스커피', '코코넛 커피', '달걀 커피'], a: 1, ex: 'sữa = 연유(우유), đá = 얼음.'},
    {q: '"rau xào"는 어떤 요리일까요?', opts: ['생채소', '채소 수프', '채소볶음', '채소 튀김'], a: 2, ex: 'rau = 채소, xào = 볶은.'}
  ],
  poll: {q: '메뉴판에서 가장 먹어 보고 싶은 요리는?', opts: ['🍜 phở bò', '🥢 bún chả', '🌶️ bún bò Huế', '🍝 cao lầu', '🥞 bánh xèo', '🍧 chè']},
  write: {prompt: '조리법과 맛 단어를 이용해 원하는 요리를 주문해 보세요.', pattern: 'Cho tôi một đĩa ___ ___.', hint: '재료(gà / tôm / rau / cá)와 조리법(nướng / chiên / xào / hấp)을 넣어 보세요.', example: 'Cho tôi một đĩa tôm nướng.'},
  dialog: {title: '낯선 메뉴판 해독하기', lines: [
    {who: 'npc', es: 'Mời anh xem thực đơn. Anh chọn món gì ạ?', ko: '메뉴판 보세요. 어떤 요리로 하시겠어요?'},
    {who: 'me', opts: [
      {es: 'Tôi bị mất hộ chiếu.', ko: '여권을 잃어버렸어요.', ok: false, why: '여기는 경찰서가 아니라 식당이에요.'},
      {es: 'Món này là món gì? Bún bò Huế có cay không?', ko: '이건 무슨 요리예요? 분보후에는 매워요?', ok: true}
    ]},
    {who: 'npc', es: 'Hơi cay ạ. Bún bò Huế có thịt bò, chả và sả, thơm lắm.', ko: '조금 매워요. 소고기와 베트남식 햄(chả), 레몬그라스가 들어가서 향이 아주 좋아요.'},
    {who: 'me', opts: [
      {es: 'Tôi đồng ý.', ko: '동의해요.', ok: false, why: '의견이 아니라 주문할 차례예요.'},
      {es: 'Mấy giờ rồi?', ko: '몇 시예요?', ok: false, why: '대화와 상관없는 질문이에요.'},
      {es: 'Được, cho tôi một bát bún bò Huế, ít cay thôi.', ko: '좋아요, 분보후에 한 그릇 주세요. 조금만 맵게요.', ok: true}
    ]},
    {who: 'npc', es: 'Vâng. Anh có muốn gọi thêm món ăn kèm không? Có nem rán và bánh xèo.', ko: '네. 곁들일 요리도 더 주문하시겠어요? 넴잔과 반쎄오가 있어요.'},
    {who: 'me', opts: [
      {es: 'Nem rán là chiên hay hấp?', ko: '넴잔은 튀긴 거예요, 찐 거예요?', ok: true},
      {es: 'Tôi muốn đổi tiền.', ko: '환전하고 싶어요.', ok: false, why: '식당에서 환전은 하지 않아요.'}
    ]},
    {who: 'npc', es: 'Chiên giòn ạ, ăn với rau sống và nước mắm chua ngọt.', ko: '바삭하게 튀긴 거예요. 쌈 채소와 새콤달콤한 피시소스에 곁들여 드세요.'},
    {who: 'me', opts: [
      {es: 'Đừng cho nước mắm vào cà phê nhé.', ko: '커피에 피시소스는 넣지 마세요.', ok: false, why: '커피에 피시소스를 넣는 일은 없어요. 원하는 걸 주문해요.'},
      {es: 'Nghe ngon quá! Cho tôi một phần nem rán và một cốc cà phê sữa đá.', ko: '맛있겠네요! 넴잔 하나랑 연유 아이스커피 한 잔 주세요.', ok: true}
    ]}
  ]}
});
