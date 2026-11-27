var VAMOS = window.VAMOS = window.VAMOS || {chapters: []};

/* ───────── 8. Giao thông ───────── */
VAMOS.chapters.push({
  id: 'transport', part: 'practical', no: 8, emoji: '🚆',
  ko: '교통', es: 'Giao thông', en: 'Transport',
  widget: 'timetable',
  scene: '하노이역(Ga Hà Nội)에 도착했습니다. 오늘 오후 "육지의 하롱베이" 닌빈행 기차표를 사고, 승강장과 출발 시간을 확인해 무사히 탑승하는 것이 미션입니다.',
  goals: ['목적지·시간을 말하며 표 구입하기', '승강장·출발 시간·지연 여부 묻기', '버스·택시·그랩에서 필요한 표현 쓰기'],
  phrases: [
    {es: 'Cho tôi một vé đi Ninh Bình.', ko: '닌빈행 표 한 장 주세요.', pr: '쪼 또이 못 베 디 닌 빈', mk: 'short'},
    {es: 'Chuyến tàu tiếp theo chạy lúc mấy giờ?', ko: '다음 기차는 몇 시에 출발해요?', pr: '쭈옌 따우 띠엡 테오 짜이 룩 머이 저', mk: 'qa', ans: {es: 'Lúc ba giờ rưỡi.', ko: '3시 반이에요.'}},
    {es: 'Tàu ở sân ga số mấy?', ko: '기차는 몇 번 승강장이에요?', pr: '따우 어 썬 가 쏘 머이', mk: 'qa', ans: {es: 'Sân ga số bốn.', ko: '4번 승강장이요.'}},
    {es: 'Cho tôi vé khứ hồi.', ko: '왕복표로 주세요.', pr: '쪼 또이 베 크 호이'},
    {es: 'Đi mất bao lâu?', ko: '가는 데 얼마나 걸려요?', pr: '디 멋 바오 러우'},
    {es: 'Xe buýt này có đi vào trung tâm không?', ko: '이 버스 시내 가나요?', pr: '쌔 부잇 나이 꺼 디 바오 쭝 떰 콩'},
    {es: 'Đến nơi thì báo tôi nhé.', ko: '도착하면 알려 주세요.', pr: '덴 너이 티 바오 또이 녜'},
    {es: 'Cho tôi đến địa chỉ này.', ko: '이 주소로 가 주세요. (택시)', pr: '쪼 또이 덴 디어 찌 나이', mk: 'short'},
    {es: 'Cho tôi xuống đây.', ko: '여기서 내려 주세요.', pr: '쪼 또이 쑤옹 더이'},
    {es: 'Giờ đi / Giờ đến', ko: '출발 시각 / 도착 시각 (전광판)', pr: '저 디 / 저 덴', mk: 'look'},
    {es: 'Tàu bị chậm giờ.', ko: '기차가 지연되고 있습니다.', pr: '따우 비 쩜 저', mk: 'listen'},
    {es: 'Hết vé rồi.', ko: '표가 매진됐어요.', pr: '헷 베 조이', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"편도"는 một chiều(한 방향), "왕복"은 khứ hồi(去回)예요. 기차는 tàu (hỏa), 버스는 xe buýt, 장거리 버스는 xe khách, 침대 버스는 xe giường nằm이라고 해요. 오토바이 택시는 xe ôm(껴안는 차)이라는 재미있는 이름입니다.'},
    {mk: 'culture', ko: '도시 안에서는 Grab이나 전기 택시 Xanh SM 같은 호출 앱이 가장 편해요. 요금이 미리 정해져 흥정할 필요가 없습니다. 하노이~호찌민시를 잇는 남북 철도(약 1,700km)는 직통 열차로 30시간이 넘게 걸리니 구간을 나눠 타는 여행자가 많아요.'},
    {mk: 'lang', ko: '택시에서 "여기 세워 주세요"는 북부 Cho tôi xuống đây, 남부에서는 Cho tôi xuống ở đây hoặc Dừng ở đây도 많이 써요. "좌회전/우회전"은 북부 rẽ, 남부 quẹo라고 해요.'}
  ],
  vocab: [
    {es: 'vé', ko: '표'}, {es: 'sân ga', ko: '승강장'}, {es: 'quầy bán vé', ko: '매표소'},
    {es: 'lịch chạy tàu', ko: '열차 시간표'}, {es: 'nhà ga', ko: '역'}, {es: 'bến xe', ko: '버스 터미널'},
    {es: 'điểm dừng xe buýt', ko: '버스 정류장'}, {es: 'ghế', ko: '좌석'}, {es: 'va li', ko: '여행 가방'},
    {es: 'chậm giờ', ko: '지연'}, {es: 'toa', ko: '(열차) 객차'}
  ],
  quiz: [
    {q: '"왕복표"를 베트남어로?', opts: ['vé một chiều', 'vé khứ hồi', 'vé tàu chậm', 'vé đến'], a: 1, ex: 'khứ(가다) + hồi(돌아오다) = 왕복. 편도는 một chiều.'},
    {q: '전광판의 "Giờ đi"는?', opts: ['도착 시각', '환승', '출발 시각', '취소'], a: 2, ex: 'đi = 가다·떠나다, đến = 도착하다.'},
    {q: '"Tàu ở sân ga số mấy?"에 알맞은 대답은?', opts: ['Lúc năm giờ.', 'Hai trăm nghìn.', 'Hai tiếng.', 'Sân ga số bảy.'], a: 3, ex: 'sân ga = 승강장. 번호로 답해요.'},
    {q: '택시에서 "여기서 내려 주세요"는?', opts: ['Cho tôi xuống đây.', 'Đi thẳng nhé.', 'Nhanh lên!', 'Mở cửa ra.'], a: 0, ex: 'xuống = 내리다.'},
    {q: '"Hết vé rồi."의 뜻은?', opts: ['표가 싸요.', '표가 매진됐어요.', '표를 잃어버렸어요.', '표를 확인하세요.'], a: 1, ex: 'hết = 다 떨어지다. Hết phòng(만실), hết hàng(품절)에도 써요.'}
  ],
  poll: {q: '베트남에서 도시 간 이동, 어떤 수단을 가장 선호하세요?', opts: ['🚆 남북 철도 침대칸', '🚌 침대 버스', '✈️ 국내선 비행기', '🚗 기사 딸린 차량', '🛵 오토바이 투어']},
  write: {prompt: '가고 싶은 도시와 원하는 조건을 넣어 표를 사는 문장을 만들어 보세요.', pattern: 'Cho tôi một vé ___ đi ___.', hint: 'một chiều / khứ hồi + 도시 이름', example: 'Cho tôi một vé khứ hồi đi Hải Phòng.'},
  dialog: { title: '하노이역 매표소에서 닌빈행 표 사기', lines: [
    {who: 'npc', es: 'Chào anh. Anh đi đâu ạ?', ko: '안녕하세요. 어디 가세요?'},
    {who: 'me', opts: [
      {es: 'Tôi khỏe, cảm ơn chị.', ko: '잘 지내요, 고마워요.', ok: false, why: '안부가 아니라 목적지를 물었어요.'},
      {es: 'Đi Ninh Bình. Cho tôi một vé ạ.', ko: '닌빈이요. 표 한 장 주세요.', ok: true},
      {es: 'Bây giờ là hai giờ.', ko: '지금 2시예요.', ok: false, why: '시간이 아니라 행선지를 말해야 해요.'}
    ]},
    {who: 'npc', es: 'Anh mua vé một chiều hay khứ hồi?', ko: '편도로 사세요, 왕복으로 사세요?'},
    {who: 'me', opts: [
      {es: 'Vé khứ hồi ạ. Tối nay tôi về Hà Nội.', ko: '왕복이요. 오늘 밤에 하노이로 돌아와요.', ok: true},
      {es: 'Ở sân ga ạ.', ko: '승강장에서요.', ok: false, why: '편도/왕복 중 하나를 골라야 해요.'}
    ]},
    {who: 'npc', es: 'Dạ. Tất cả là ba trăm hai mươi nghìn. Tàu chạy lúc ba giờ mười.', ko: '네. 모두 32만 동이에요. 기차는 3시 10분에 출발해요.'},
    {who: 'me', opts: [
      {es: 'Chị bao nhiêu tuổi?', ko: '몇 살이세요?', ok: false, why: '상황과 무관한 질문이에요.'},
      {es: 'Tôi không thích tàu.', ko: '저는 기차가 싫어요.', ok: false, why: '표를 사는 중이니 승강장을 확인해야죠.'},
      {es: 'Được rồi. Tàu ở sân ga số mấy ạ?', ko: '알겠어요. 기차는 몇 번 승강장이에요?', ok: true}
    ]},
    {who: 'npc', es: 'Sân ga số hai. Anh xem bảng giờ tàu cho chắc nhé.', ko: '2번 승강장이요. 혹시 모르니 열차 안내판도 확인하세요.'},
    {who: 'me', opts: [
      {es: 'Cảm ơn chị nhiều. Chào chị!', ko: '정말 감사합니다. 안녕히 계세요!', ok: true},
      {es: 'Xin lỗi, tôi không đói.', ko: '미안해요, 배 안 고파요.', ok: false, why: '감사 인사로 마무리하면 돼요.'}
    ]}
  ]}
});

/* ───────── 9. Nhập cảnh ───────── */
VAMOS.chapters.push({
  id: 'border', part: 'practical', no: 9, emoji: '🛂',
  ko: '입국 심사', es: 'Nhập cảnh', en: 'Border Crossing',
  scene: '하노이 노이바이 국제공항에 막 착륙했습니다. 입국 심사관의 질문에 차분히 답하고, 세관 신고까지 통과하는 것이 미션입니다.',
  goals: ['방문 목적·체류 기간 말하기', '숙소·동행 여부에 답하기', '세관에서 신고할 물건 유무 말하기'],
  phrases: [
    {es: 'Cho xem hộ chiếu.', ko: '여권 보여 주세요.', pr: '쪼 쌤 호 찌에우', mk: 'listen'},
    {es: 'Anh đến Việt Nam để làm gì?', ko: '베트남에 무슨 목적으로 오셨어요?', pr: '아잉 덴 비엣 남 데 람 지', mk: 'qa', ans: {es: 'Tôi đi du lịch.', ko: '여행하러 왔어요.'}},
    {es: 'Anh ở lại bao lâu?', ko: '얼마나 머무를 예정이에요?', pr: '아잉 어 라이 바오 러우', mk: 'qa', ans: {es: 'Hai tuần.', ko: '2주요.'}},
    {es: 'Tôi đi du lịch.', ko: '여행하러 왔어요.', pr: '또이 디 주 릭', mk: 'short'},
    {es: 'Tôi đi công tác.', ko: '출장으로 왔어요.', pr: '또이 디 꽁 딱'},
    {es: 'Tôi ở khách sạn Hoa Sen.', ko: '호아센 호텔에 묵어요.', pr: '또이 어 카익 산 호아 쌘'},
    {es: 'Tôi đi một mình.', ko: '혼자 여행해요.', pr: '또이 디 못 밍'},
    {es: 'Tôi đi cùng gia đình.', ko: '가족과 함께 여행해요.', pr: '또이 디 꿍 자 딩'},
    {es: 'Tôi không có gì phải khai báo.', ko: '신고할 물건이 없습니다.', pr: '또이 콩 꺼 지 파이 카이 바오', mk: 'short'},
    {es: 'Đây là đồ dùng cá nhân.', ko: '개인 용품이에요.', pr: '더이 라 도 중 까 년'},
    {es: 'Hải quan', ko: '세관', pr: '하이 꽌', mk: 'look'},
    {es: 'Nhập cảnh', ko: '입국 (심사)', pr: '녑 까잉', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '심사관은 나를 anh(남성)이나 chị(여성)로 부르며 질문해요. Anh ở lại bao lâu?의 anh은 "당신"이라는 뜻이니, 대답할 때는 tôi(저)로 시작하면 됩니다. 정중한 "네"는 Vâng(북부)·Dạ(남부)예요.'},
    {mk: 'culture', ko: '한국 여권 소지자는 현재 베트남에 45일까지 무비자로 머물 수 있고, 더 길게 머물려면 전자비자(e-visa)를 미리 받아요. 제도는 바뀔 수 있으니 출국 전 대사관 공지를 확인하고, 귀국 항공권과 숙소 주소를 휴대폰에 바로 열 수 있게 준비해 두세요.'}
  ],
  vocab: [
    {es: 'hộ chiếu', ko: '여권'}, {es: 'thị thực', ko: '비자 (구어: visa)'}, {es: 'hải quan', ko: '세관'},
    {es: 'hành lý', ko: '수하물'}, {es: 'tờ khai', ko: '신고서'}, {es: 'biên giới', ko: '국경'},
    {es: 'mục đích', ko: '목적'}, {es: 'lưu trú', ko: '체류'}, {es: 'chuyến bay', ko: '항공편'},
    {es: 'vé máy bay khứ hồi', ko: '왕복 항공권'}
  ],
  quiz: [
    {q: '"Anh đến Việt Nam để làm gì?"에 맞는 대답은?', opts: ['Ở khách sạn.', 'Mười ngày.', 'Tôi đi du lịch.', 'Với vợ tôi.'], a: 2, ex: 'để làm gì = 무엇을 하러(목적). 여행·출장 등으로 답해요.'},
    {q: '"신고할 물건이 없습니다"는?', opts: ['Tôi không có gì phải khai báo.', 'Tôi không có hộ chiếu.', 'Tôi không nói tiếng Việt.', 'Tôi không có va li.'], a: 0, ex: 'khai báo = 신고하다.'},
    {q: '심사관이 "Anh ở lại bao lâu?"라고 물을 때 anh의 뜻은?', opts: ['형(가족)', '당신(남성 여행자)', '나(심사관 자신)', '그 사람'], a: 1, ex: 'anh은 상대 남성을 부르는 호칭이자 "당신"이에요. 여성 여행자에게는 chị.'},
    {q: '"Hải quan" 표지판은 무엇을 뜻할까요?', opts: ['환전소', '출구', '수하물 찾는 곳', '세관'], a: 3, ex: 'hải quan(海關) = 세관.'},
    {q: '"Anh ở lại bao lâu?"에서 묻는 것은?', opts: ['체류 기간', '숙소', '여행 비용', '직업'], a: 0, ex: 'bao lâu = 얼마 동안.'}
  ],
  poll: {q: '입국 심사대 앞, 가장 긴장되는 순간은?', opts: ['😰 질문을 못 알아들을 때', '📄 서류를 찾을 때', '🧳 세관 검사', '⏳ 긴 줄', '😎 전혀 긴장 안 돼요']},
  write: {prompt: '자신의 실제(또는 꿈의) 여행에 맞게 방문 목적과 기간을 한 문장으로 말해 보세요.', pattern: 'Tôi đi ___ và ở lại ___.', hint: 'du lịch / công tác / thăm bạn + 기간(một tuần, mười ngày…)', example: 'Tôi đi du lịch và ở lại mười ngày.'},
  dialog: { title: '노이바이 공항 입국 심사', lines: [
    {who: 'npc', es: 'Chào anh. Cho xem hộ chiếu.', ko: '안녕하세요. 여권 보여 주세요.'},
    {who: 'me', opts: [
      {es: 'Không, cảm ơn.', ko: '아니요, 괜찮아요.', ok: false, why: '여권 제시는 거절할 수 없어요!'},
      {es: 'Chào anh. Đây ạ.', ko: '안녕하세요. 여기 있습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Anh đến Việt Nam để làm gì?', ko: '베트남에 무슨 목적으로 오셨어요?'},
    {who: 'me', opts: [
      {es: 'Tôi tên là Minsu.', ko: '제 이름은 민수예요.', ok: false, why: '이름이 아니라 목적을 물었어요.'},
      {es: 'Bằng máy bay.', ko: '비행기로요.', ok: false, why: '교통수단이 아니라 방문 목적을 답해야 해요.'},
      {es: 'Tôi đi du lịch ạ.', ko: '여행하러 왔습니다.', ok: true}
    ]},
    {who: 'npc', es: 'Anh ở lại Việt Nam bao lâu?', ko: '베트남에 얼마나 머무르세요?'},
    {who: 'me', opts: [
      {es: 'Hai tuần ạ. Ngày hai mươi tôi về Seoul.', ko: '2주요. 20일에 서울로 돌아가요.', ok: true},
      {es: 'Tôi ba mươi tuổi.', ko: '저는 서른 살이에요.', ok: false, why: '나이가 아니라 체류 기간을 물었어요.'}
    ]},
    {who: 'npc', es: 'Anh ở đâu?', ko: '어디에 묵으세요?'},
    {who: 'me', opts: [
      {es: 'Tôi thích lắm.', ko: '아주 좋아요.', ok: false, why: '숙소 이름이나 주소를 말해야 해요.'},
      {es: 'Ở khách sạn Hoa Sen, phố Hàng Bạc.', ko: '항박 거리에 있는 호아센 호텔이요.', ok: true}
    ]},
    {who: 'npc', es: 'Được rồi. Chào mừng anh đến Việt Nam.', ko: '좋습니다. 베트남에 오신 것을 환영합니다.'}
  ]}
});

/* ───────── 10. Hỏi đường ───────── */
VAMOS.chapters.push({
  id: 'directions', part: 'practical', no: 10, emoji: '🧭',
  ko: '길 찾기', es: 'Hỏi đường', en: 'Directions',
  widget: 'map',
  scene: '등불이 켜진 호이안 구시가지 골목에서 휴대폰 배터리가 꺼졌어요! 현지인에게 길을 묻고, 들은 설명대로 내원교(Chùa Cầu)까지 찾아가는 것이 미션입니다.',
  goals: ['장소 위치 묻기 (… ở đâu?)', '방향 지시(직진·좌회전·우회전) 알아듣기', '거리·소요 시간 묻기'],
  phrases: [
    {es: 'Xin lỗi, Chùa Cầu ở đâu ạ?', ko: '실례합니다, 내원교(Chùa Cầu)가 어디예요?', pr: '씬 로이, 쭈어 꺼우 어 더우 아', mk: 'qa', ans: {es: 'Gần lắm, đi bộ hai phút thôi.', ko: '아주 가까워요, 걸어서 2분이면 돼요.'}},
    {es: 'Đến nhà ga đi thế nào?', ko: '역에는 어떻게 가요?', pr: '덴 냐 가 디 테 나오'},
    {es: 'Có xa không?', ko: '멀어요?', pr: '꺼 싸 콩', mk: 'short'},
    {es: 'Đi bộ được không?', ko: '걸어서 갈 수 있어요?', pr: '디 보 드억 콩'},
    {es: 'Chỉ trên bản đồ giúp tôi được không?', ko: '지도에서 보여 주실 수 있어요?', pr: '찌 쩬 반 도 줍 또이 드억 콩', mk: 'short'},
    {es: 'Đi thẳng.', ko: '직진하세요.', pr: '디 탕', mk: 'listen'},
    {es: 'Rẽ trái.', ko: '왼쪽으로 도세요.', pr: '제 짜이', mk: 'listen'},
    {es: 'Rẽ phải.', ko: '오른쪽으로 도세요.', pr: '제 파이', mk: 'listen'},
    {es: 'Ở góc đường.', ko: '길모퉁이에 있어요.', pr: '어 곡 드엉'},
    {es: 'Ở đối diện ngân hàng.', ko: '은행 맞은편에 있어요.', pr: '어 도이 지엔 응언 항'},
    {es: 'Đi bộ khoảng mười phút.', ko: '걸어서 10분쯤이에요.', pr: '디 보 쾅 므어이 풋'},
    {es: 'Đường / Phố / Ngã tư', ko: '길 / 거리 / 사거리 (표지판)', pr: '드엉 / 포 / 응아 뜨', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '"왼쪽"은 trái, "오른쪽"은 phải예요. 북부는 rẽ trái/rẽ phải, 남부는 quẹo trái/quẹo phải라고 해요. 골목은 북부 ngõ, 남부 hẻm이라 주소에 "ngõ 12"나 "hẻm 45"가 보이면 큰길에서 그 번호 골목으로 들어가면 됩니다.'},
    {mk: 'culture', ko: '오토바이가 끊임없이 흐르는 길을 건널 때는 뛰거나 갑자기 멈추지 말고, 일정한 속도로 천천히 걸으세요. 운전자들이 내 움직임을 예측해 피해 갑니다. 손을 살짝 들어 신호를 보내는 것도 도움이 돼요.'}
  ],
  vocab: [
    {es: 'đường', ko: '길·도로'}, {es: 'góc đường', ko: '길모퉁이'}, {es: 'đèn giao thông', ko: '신호등'},
    {es: 'quảng trường', ko: '광장'}, {es: 'ngã tư', ko: '사거리'}, {es: 'ngõ', ko: '골목 (북부)'},
    {es: 'hẻm', ko: '골목 (남부)'}, {es: 'bản đồ', ko: '지도'}, {es: 'cầu', ko: '다리'},
    {es: 'phía bắc', ko: '북쪽'}, {es: 'phía nam', ko: '남쪽'}
  ],
  quiz: [
    {q: '"Rẽ trái."의 뜻은?', opts: ['오른쪽으로 도세요', '직진하세요', '왼쪽으로 도세요', '돌아가세요'], a: 2, ex: 'trái = 왼쪽, phải = 오른쪽.'},
    {q: '"걸어서 갈 수 있어요?"는?', opts: ['Có xa không?', 'Đi bộ được không?', 'Ở đâu?', 'Bao nhiêu tiền?'], a: 1, ex: 'đi bộ = 걸어가다, được không? = 가능해요?'},
    {q: '"đối diện"의 뜻은?', opts: ['~옆에', '~뒤에', '~안에', '~맞은편에'], a: 3, ex: 'đối diện ngân hàng = 은행 맞은편 (對面).'},
    {q: '"Đi thẳng."을 들었다면?', opts: ['쭉 직진한다', '멈춘다', '오른쪽으로 돈다', '길을 건넌다'], a: 0, ex: 'thẳng = 곧은, 똑바로.'},
    {q: '호찌민시에서 "오른쪽으로 도세요"를 흔히 어떻게 말할까요?', opts: ['Rẽ trái.', 'Đi thẳng.', 'Quẹo phải.', 'Dừng lại.'], a: 2, ex: '남부는 quẹo, 북부는 rẽ를 주로 써요.'}
  ],
  poll: {q: '처음 가는 도시에서 길을 찾을 때 나는?', opts: ['📱 무조건 지도 앱', '🙋 현지인에게 묻기', '🗺️ 종이 지도', '🚶 일단 걷고 본다', '🛵 그랩 부른다']},
  write: {prompt: '가고 싶은 장소를 넣어 길을 묻는 문장을 만들어 보세요.', pattern: 'Xin lỗi, ___ ở đâu ạ?', hint: 'bảo tàng, nhà ga, hiệu thuốc, chợ, khách sạn … 등', example: 'Xin lỗi, chợ Hội An ở đâu ạ?'},
  dialog: { title: '호이안 골목에서 내원교 가는 길 묻기', lines: [
    {who: 'me', opts: [
      {es: 'Tạm biệt! Chùa Cầu?', ko: '안녕히 가세요! 내원교?', ok: false, why: '대화를 시작할 때는 Xin lỗi(실례합니다)가 자연스러워요.'},
      {es: 'Xin lỗi chị, Chùa Cầu ở đâu ạ?', ko: '실례합니다, 내원교가 어디예요?', ok: true}
    ]},
    {who: 'npc', es: 'Chùa Cầu à... Gần thôi. Em đi thẳng đường này nhé.', ko: '내원교요… 가까워요. 이 길로 쭉 직진하세요.'},
    {who: 'me', opts: [
      {es: 'Tôi thích bóng đá.', ko: '저는 축구를 좋아해요.', ok: false, why: '길 안내 중이에요. 거리를 묻는 게 자연스러워요.'},
      {es: 'Dạ. Có xa không ạ?', ko: '네. 멀어요?', ok: true},
      {es: 'Trời nóng quá.', ko: '날씨가 너무 덥네요.', ok: false, why: '설명을 더 듣기 위한 질문이 필요해요.'}
    ]},
    {who: 'npc', es: 'Không xa, đi bộ năm phút. Đến ngã tư thì rẽ phải.', ko: '안 멀어요, 걸어서 5분이에요. 사거리에서 오른쪽으로 도세요.'},
    {who: 'me', opts: [
      {es: 'Đến ngã tư thì rẽ trái ạ? Cảm ơn chị.', ko: '사거리에서 왼쪽이요? 감사해요.', ok: false, why: 'phải는 오른쪽이에요. 잘못 알아들었네요.'},
      {es: 'Đến ngã tư thì rẽ phải, phải không ạ?', ko: '사거리에서 오른쪽, 맞죠?', ok: true}
    ]},
    {who: 'npc', es: 'Đúng rồi. Chùa Cầu ở cuối phố, đối diện quán cà phê. Dễ tìm lắm.', ko: '맞아요. 내원교는 거리 끝, 카페 맞은편에 있어요. 찾기 쉬워요.'},
    {who: 'me', opts: [
      {es: 'Cảm ơn chị nhiều, chị tốt quá!', ko: '정말 감사합니다, 친절하시네요!', ok: true},
      {es: 'Xin lỗi chị nhiều.', ko: '정말 죄송합니다.', ok: false, why: '사과할 상황이 아니라 감사할 상황이에요.'}
    ]}
  ]}
});

/* ───────── 11. Chỗ ở ───────── */
VAMOS.chapters.push({
  id: 'accommodation', part: 'practical', no: 11, emoji: '🏨',
  ko: '숙소', es: 'Chỗ ở', en: 'Accommodation',
  scene: '다낭 미케 해변 근처의 작은 호텔에 밤늦게 도착했습니다. 예약을 확인해 체크인하고, 방에 문제가 생기면 요청하고, 다음 날 체크아웃까지 마치는 것이 미션입니다.',
  goals: ['예약 확인·체크인 하기', '방 조건·편의시설 묻고 요청하기', '불편 사항 말하고 체크아웃하기'],
  phrases: [
    {es: 'Tôi đã đặt phòng, tên là Kim.', ko: '김(Kim) 이름으로 예약했어요.', pr: '또이 다 닷 퐁, 뗀 라 낌', mk: 'short'},
    {es: 'Còn phòng trống không?', ko: '빈방 있어요?', pr: '꼰 퐁 쫑 콩', mk: 'qa', ans: {es: 'Còn ạ. Anh ở mấy đêm?', ko: '있어요. 몇 박 하실 거예요?'}},
    {es: 'Một phòng đôi, hai đêm.', ko: '더블룸 2박이요.', pr: '못 퐁 도이, 하이 뎀'},
    {es: 'Một đêm bao nhiêu tiền?', ko: '1박에 얼마예요?', pr: '못 뎀 바오 니에우 띠엔'},
    {es: 'Có bao gồm bữa sáng không?', ko: '조식 포함인가요?', pr: '꺼 바오 곰 브어 쌍 콩', mk: 'qa', ans: {es: 'Có ạ, từ sáu giờ đến mười giờ.', ko: '네, 6시부터 10시까지예요.'}},
    {es: 'Mật khẩu wifi là gì?', ko: '와이파이 비밀번호가 뭐예요?', pr: '멋 커우 와이파이 라 지'},
    {es: 'Tôi gửi hành lý ở đây được không?', ko: '여기에 짐 맡겨도 돼요?', pr: '또이 그이 하잉 리 어 더이 드억 콩'},
    {es: 'Điều hòa bị hỏng.', ko: '에어컨이 고장 났어요.', pr: '디에우 화 비 홍'},
    {es: 'Không có nước nóng.', ko: '뜨거운 물이 안 나와요.', pr: '콩 꺼 느억 농'},
    {es: 'Mấy giờ phải trả phòng?', ko: '몇 시까지 체크아웃해야 해요?', pr: '머이 저 파이 짜 퐁'},
    {es: 'Hết phòng', ko: '만실', pr: '헷 퐁', mk: 'look'},
    {es: 'Anh ký vào đây ạ.', ko: '여기에 서명해 주세요.', pr: '아잉 끼 바오 더이 아', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '1인실은 phòng đơn, 더블룸은 phòng đôi, 트윈은 phòng hai giường이라고 요청하면 정확해요. "고장 났다"는 bị hỏng(남부 bị hư)이라 무엇이든 붙여 쓸 수 있어요: Vòi sen bị hỏng(샤워기가 고장 났어요).'},
    {mk: 'culture', ko: '베트남 숙소는 외국인 투숙객을 관할 기관에 신고(임시 거주 등록)해야 해서 체크인 때 여권을 보여 달라고 하거나 잠시 맡아 두기도 해요. 돌려받는 시간을 꼭 확인하세요.'},
    {mk: 'culture', ko: '욕실의 온수기(bình nóng lạnh)는 벽 스위치를 켜고 10~20분 기다려야 뜨거운 물이 나오는 경우가 많아요. "뜨거운 물이 안 나와요" 신고 전에 욕실 밖 스위치부터 찾아보세요.'}
  ],
  vocab: [
    {es: 'phòng', ko: '방'}, {es: 'đặt phòng', ko: '예약(하다)'}, {es: 'chìa khóa', ko: '열쇠'},
    {es: 'lễ tân', ko: '프런트·리셉션'}, {es: 'bữa sáng', ko: '아침 식사'}, {es: 'khăn tắm', ko: '목욕 수건'},
    {es: 'giường', ko: '침대'}, {es: 'vòi sen', ko: '샤워기'}, {es: 'thang máy', ko: '엘리베이터'},
    {es: 'gối', ko: '베개'}, {es: 'hóa đơn', ko: '계산서·영수증'}
  ],
  quiz: [
    {q: '"Tôi đã đặt phòng."의 뜻은?', opts: ['방이 있나요?', '예약했어요.', '취소하고 싶어요.', '열쇠를 잃어버렸어요.'], a: 1, ex: 'đặt phòng = 방을 예약하다, đã = 이미 (과거).'},
    {q: '"조식 포함인가요?"는?', opts: ['Bữa sáng ở đâu?', 'Có thang máy không?', 'Có bao gồm bữa sáng không?', 'Có khăn tắm không?'], a: 2, ex: 'bao gồm = 포함하다.'},
    {q: '뜨거운 물이 안 나올 때 가장 먼저 확인해 볼 것은?', opts: ['온수기(bình nóng lạnh) 스위치', '와이파이 비밀번호', '방 열쇠', '조식 시간'], a: 0, ex: '베트남 욕실 온수기는 스위치를 켜고 잠시 기다려야 하는 경우가 많아요.'},
    {q: '"Điều hòa bị hỏng."은 어떤 상황?', opts: ['와이파이가 안 돼요', '물이 안 나와요', '방이 시끄러워요', '에어컨이 고장 났어요'], a: 3, ex: 'điều hòa = 에어컨, bị hỏng = 고장 나다.'},
    {q: '숙소 문 앞의 "Hết phòng"은?', opts: ['영업 중', '만실', '할인', '조식 제공'], a: 1, ex: 'hết = 다 떨어지다 → 방이 다 찼다.'}
  ],
  poll: {q: '여행 숙소를 고를 때 가장 중요한 기준은?', opts: ['📍 위치', '💵 가격', '🧼 청결', '🍳 조식', '🏊 수영장', '⭐ 후기 평점']},
  write: {prompt: '호텔 프런트에 요청하는 문장을 만들어 보세요.', pattern: 'Cho tôi thêm ___ được không?', hint: 'một cái khăn tắm, một cái gối, hai chai nước…', example: 'Cho tôi thêm một cái khăn tắm được không?'},
  dialog: { title: '다낭 호텔 체크인', lines: [
    {who: 'npc', es: 'Chào chị. Em có thể giúp gì ạ?', ko: '안녕하세요. 무엇을 도와드릴까요?'},
    {who: 'me', opts: [
      {es: 'Chào em. Chị đã đặt phòng, tên là Lee.', ko: '안녕하세요. 이(Lee) 이름으로 예약했어요.', ok: true},
      {es: 'Cho chị một cốc cà phê sữa.', ko: '밀크커피 한 잔 줘요.', ok: false, why: '여기는 카페가 아니라 호텔 프런트예요.'}
    ]},
    {who: 'npc', es: 'Dạ, có rồi ạ. Phòng đôi, ba đêm. Chị cho em xem hộ chiếu nhé.', ko: '네, 있습니다. 더블룸 3박이요. 여권 좀 보여 주세요.'},
    {who: 'me', opts: [
      {es: 'Hai đêm thôi.', ko: '2박만요.', ok: false, why: '이미 3박으로 예약되어 있고, 여권을 달라고 했어요.'},
      {es: 'Không biết.', ko: '몰라요.', ok: false, why: '체크인에는 여권 제시가 필요해요.'},
      {es: 'Đây em. Có bao gồm bữa sáng không?', ko: '여기요. 조식 포함인가요?', ok: true}
    ]},
    {who: 'npc', es: 'Có ạ, từ sáu giờ đến mười giờ, ở tầng hai.', ko: '네, 6시부터 10시까지 2층에서요.'},
    {who: 'me', opts: [
      {es: 'Tốt quá. Còn mật khẩu wifi là gì?', ko: '좋네요. 그리고 와이파이 비밀번호는요?', ok: true},
      {es: 'Chùa Cầu ở đâu?', ko: '내원교는 어디예요?', ok: false, why: '틀린 말은 아니지만, 체크인 흐름에 맞는 질문이 아니에요. 게다가 내원교는 호이안에 있어요.'}
    ]},
    {who: 'npc', es: 'Mật khẩu ở trên thẻ phòng ạ. Phòng ba không năm. Chúc chị ngủ ngon!', ko: '비밀번호는 객실 카드에 있어요. 305호입니다. 편히 주무세요!'},
    {who: 'me', opts: [
      {es: 'Chúc ăn ngon!', ko: '맛있게 드세요!', ok: false, why: '식사 인사예요. 감사 인사가 맞아요.'},
      {es: 'Cảm ơn em. Chúc em ngủ ngon!', ko: '고마워요. 잘 자요!', ok: true}
    ]}
  ]}
});

/* ───────── 12. Mua sắm ───────── */
VAMOS.chapters.push({
  id: 'shopping', part: 'practical', no: 12, emoji: '🛍️',
  ko: '쇼핑', es: 'Mua sắm', en: 'Shopping',
  widget: 'price',
  scene: '호찌민시 벤탄 시장(Chợ Bến Thành)과 주변 옷가게를 돌아봅니다. 가격을 묻고, 옷을 입어 보고, 시장에서는 웃으며 흥정까지 해서 기념품을 사는 것이 미션입니다.',
  goals: ['가격 묻고 숫자 알아듣기', '사이즈·색상 말하고 입어 보기', '결제 수단 묻고 흥정하기'],
  phrases: [
    {es: 'Cái này bao nhiêu tiền?', ko: '이거 얼마예요?', pr: '까이 나이 바오 니에우 띠엔', mk: 'short'},
    {es: 'Tôi chỉ xem thôi, cảm ơn.', ko: '그냥 구경하는 중이에요, 고마워요.', pr: '또이 찌 쌤 토이, 깜 언'},
    {es: 'Tôi mặc thử được không?', ko: '입어 봐도 돼요?', pr: '또이 막 트 드억 콩', mk: 'qa', ans: {es: 'Được ạ, phòng thử đồ ở đằng kia.', ko: '네, 탈의실은 저쪽이에요.'}},
    {es: 'Có cỡ khác không?', ko: '다른 사이즈 있어요?', pr: '꺼 꺼 칵 콩'},
    {es: 'Có màu xanh dương không?', ko: '파란색 있어요?', pr: '꺼 마우 싸잉 즈엉 콩'},
    {es: 'Hơi rộng / Hơi chật.', ko: '좀 커요 / 좀 끼어요.', pr: '허이 종 / 허이 쩟'},
    {es: 'Tôi lấy cái này.', ko: '이걸로 살게요.', pr: '또이 러이 까이 나이', mk: 'short'},
    {es: 'Có nhận thẻ không?', ko: '카드 돼요?', pr: '꺼 년 테 콩', mk: 'qa', ans: {es: 'Có ạ, hoặc chuyển khoản bằng mã QR.', ko: '네, 아니면 QR 계좌이체도 돼요.'}},
    {es: 'Đắt quá! Bớt cho tôi một chút được không?', ko: '너무 비싸요! 조금 깎아 주실 수 있어요?', pr: '닷 꽈! 벗 쪼 또이 못 쭛 드억 콩'},
    {es: 'Chị viết giá ra giúp tôi được không?', ko: '가격을 적어 주실 수 있어요?', pr: '찌 비엣 자 자 줍 또이 드억 콩'},
    {es: 'Giảm giá', ko: '세일·할인', pr: '잠 자', mk: 'look'},
    {es: 'Anh lấy gì nữa không?', ko: '더 필요한 거 있으세요?', pr: '아잉 러이 지 느어 콩', mk: 'listen'}
  ],
  tips: [
    {mk: 'lang', ko: '"비싸다"는 북부 đắt, 남부 mắc이에요. 벤탄 시장에서는 "Mắc quá!"가 더 자연스럽게 들려요. 또 xanh은 파랑과 초록을 모두 가리키니 xanh dương(파랑)·xanh lá(초록)로 구분해 말하세요.'},
    {mk: 'culture', ko: '관광객이 많은 시장에서는 흥정이 자연스러워요. 웃으면서 여러 개를 사겠다고 하면(Tôi mua hai cái, bớt nhé?) 잘 깎아 줍니다. 가격표가 붙은 상점·마트에서는 흥정하지 않아요.'},
    {mk: 'culture', ko: '베트남 지폐는 모두 비슷한 크기의 플라스틱 지폐라, 색이 비슷한 2만 동(파랑)과 50만 동(청록)을 헷갈리는 여행자가 많아요. 계산할 때 0의 개수를 꼭 세어 보세요. 요즘은 노점에서도 QR 계좌이체를 많이 받아요.'}
  ],
  vocab: [
    {es: 'cửa hàng', ko: '가게'}, {es: 'giá', ko: '가격'}, {es: 'cỡ (size)', ko: '사이즈'},
    {es: 'phòng thử đồ', ko: '탈의실'}, {es: 'hóa đơn', ko: '영수증'}, {es: 'thẻ', ko: '카드'},
    {es: 'tiền mặt', ko: '현금'}, {es: 'giảm giá', ko: '할인'}, {es: 'quà lưu niệm', ko: '기념품'},
    {es: 'túi', ko: '봉투·가방'}, {es: 'chợ', ko: '시장'}
  ],
  quiz: [
    {q: '"이걸로 살게요."는?', opts: ['Tôi chỉ xem thôi.', 'Tôi lấy cái này.', 'Đắt quá.', 'Anh lấy gì nữa không?'], a: 1, ex: 'lấy = 가지다·사다. cái này = 이것.'},
    {q: '"Hơi chật."의 뜻은?', opts: ['좀 끼어요(작아요)', '좀 커요', '잘 어울려요', '마음에 들어요'], a: 0, ex: 'chật = 꽉 끼는, rộng = 헐렁한.'},
    {q: '가게 창문에 "Giảm giá"가 붙어 있다면?', opts: ['임시 휴업', '신상품', '현금만 가능', '세일 중'], a: 3, ex: 'giảm(줄이다) + giá(가격) = 할인.'},
    {q: '호찌민시 시장에서 "너무 비싸요!"를 가장 남부답게 말하면?', opts: ['Rẻ quá!', 'Ngon quá!', 'Mắc quá!', 'Đẹp quá!'], a: 2, ex: '남부는 mắc, 북부는 đắt. rẻ는 "싸다"예요.'},
    {q: '"tiền mặt"는?', opts: ['카드', '현금', '영수증', '거스름돈'], a: 1, ex: 'trả bằng tiền mặt = 현금으로 내다.'}
  ],
  poll: {q: '베트남에서 꼭 사 오고 싶은 기념품은?', opts: ['☕ 베트남 커피·핀', '👒 논라(삿갓)', '👘 맞춤 아오자이', '🧣 실크 스카프', '🥜 캐슈너트·말린 과일', '🏮 호이안 등불']},
  write: {prompt: '가게에서 원하는 색이나 사이즈를 묻는 문장을 만들어 보세요.', pattern: 'Có ___ không?', hint: '색(màu đen, màu đỏ, màu xanh lá…) 또는 사이즈(cỡ M, cỡ lớn hơn…)', example: 'Có màu đen cỡ M không?'},
  dialog: { title: '벤탄 시장에서 실크 스카프 사기', lines: [
    {who: 'npc', es: 'Chào em! Em mua gì? Vào xem đi em!', ko: '안녕하세요! 뭐 사요? 들어와서 구경해요!'},
    {who: 'me', opts: [
      {es: 'Chào chị. Khăn lụa này bao nhiêu tiền?', ko: '안녕하세요. 이 실크 스카프 얼마예요?', ok: true},
      {es: 'Chào chị. Nhà vệ sinh ở đâu?', ko: '안녕하세요. 화장실 어디예요?', ok: false, why: '쇼핑 중이니 가격을 먼저 물어보세요.'}
    ]},
    {who: 'npc', es: 'Cái này ba trăm nghìn. Lụa thật đó em.', ko: '이건 30만 동이에요. 진짜 실크예요.'},
    {who: 'me', opts: [
      {es: 'Hơi rộng.', ko: '좀 커요.', ok: false, why: '스카프는 사이즈를 따질 물건이 아니에요. 가격 흥정이 자연스러워요.'},
      {es: 'Ba trăm, cảm ơn. Tạm biệt.', ko: '30만이요, 감사해요. 안녕히.', ok: false, why: '사지도 않고 대화를 끝내 버렸어요.'},
      {es: 'Đẹp quá, nhưng hơi mắc. Bớt cho em một chút được không?', ko: '정말 예쁜데 좀 비싸요. 조금 깎아 주실 수 있어요?', ok: true}
    ]},
    {who: 'npc', es: 'Ừm... Em lấy hai cái thì chị để năm trăm nghìn.', ko: '음… 두 개 사면 50만 동에 줄게요.'},
    {who: 'me', opts: [
      {es: 'Được, em lấy hai cái. Có nhận thẻ không chị?', ko: '좋아요, 두 개 살게요. 카드 돼요?', ok: true},
      {es: 'Tôi không nói tiếng Anh.', ko: '영어 못해요.', ok: false, why: '상인은 베트남어로 말하고 있어요.'}
    ]},
    {who: 'npc', es: 'Không nhận thẻ em ơi. Tiền mặt hoặc chuyển khoản nhé.', ko: '카드는 안 받아요. 현금이나 계좌이체로 해 줘요.'},
    {who: 'me', opts: [
      {es: 'Tôi mặc thử được không?', ko: '입어 봐도 돼요?', ok: false, why: '결제 단계예요. 현금을 건네며 인사하면 돼요.'},
      {es: 'Dạ, em gửi chị tiền mặt. Cảm ơn chị!', ko: '네, 현금으로 드릴게요. 감사합니다!', ok: true}
    ]}
  ]}
});

/* ───────── 13. Liên lạc ───────── */
VAMOS.chapters.push({
  id: 'communications', part: 'practical', no: 13, emoji: '📱',
  ko: '통신·인터넷', es: 'Liên lạc', en: 'Communications',
  scene: '호찌민시에 도착해 현지 유심(SIM)이 필요합니다. 통신사 매장에서 데이터 요금제를 고르고, 카페에서 와이파이를 연결하고, 홈스테이에 전화로 도착 시간을 알리는 것이 미션입니다.',
  goals: ['유심·데이터 요금제 구입하기', '와이파이·충전 관련 질문하기', '전화 통화의 기본 표현 쓰기'],
  phrases: [
    {es: 'Cho tôi mua một cái sim.', ko: '유심을 하나 사고 싶어요.', pr: '쪼 또이 무어 못 까이 씸', mk: 'short'},
    {es: 'Gói này được bao nhiêu GB?', ko: '이 요금제는 데이터가 몇 기가예요?', pr: '고이 나이 드억 바오 니에우 지가'},
    {es: 'Ở đây có wifi không?', ko: '여기 와이파이 있어요?', pr: '어 더이 꺼 와이파이 콩', mk: 'qa', ans: {es: 'Có, mật khẩu ở trên hóa đơn.', ko: '네, 비밀번호는 영수증에 있어요.'}},
    {es: 'Tôi không vào mạng được.', ko: '인터넷 연결이 안 돼요.', pr: '또이 콩 바오 망 드억'},
    {es: 'Tôi sạc điện thoại ở đâu được?', ko: '휴대폰은 어디서 충전할 수 있어요?', pr: '또이 싹 디엔 토아이 어 더우 드억'},
    {es: 'Điện thoại tôi hết pin rồi.', ko: '휴대폰 배터리가 다 됐어요.', pr: '디엔 토아이 또이 헷 삔 조이'},
    {es: 'A lô?', ko: '여보세요?', pr: '알로', mk: 'listen'},
    {es: 'Cho tôi gặp chị Lan được không?', ko: '란 씨와 통화할 수 있을까요?', pr: '쪼 또이 갑 찌 란 드억 콩', mk: 'qa', ans: {es: 'Anh chờ một chút nhé.', ko: '잠시만 기다리세요.'}},
    {es: 'Lát nữa tôi gọi lại.', ko: '조금 있다가 다시 전화할게요.', pr: '랏 느어 또이 고이 라이'},
    {es: 'Chị nói chậm một chút được không?', ko: '조금만 천천히 말씀해 주시겠어요?', pr: '찌 노이 쩜 못 쭛 드억 콩', mk: 'short'},
    {es: 'Bị mất sóng rồi.', ko: '신호가 끊겼어요.', pr: '비 멋 쏭 조이'},
    {es: 'Đang bảo trì', ko: '점검 중 / 사용 불가', pr: '당 바오 찌', mk: 'look'}
  ],
  tips: [
    {mk: 'lang', ko: '전화를 받을 때는 전국 어디서나 "A lô?"라고 해요. 휴대폰은 điện thoại (di động), 배터리는 pin, 충전기는 sạc예요. 통화를 끊으며 "Chào anh/chị nhé"라고 인사하면 자연스럽습니다.'},
    {mk: 'culture', ko: '베트남의 국민 메신저는 Zalo예요. 숙소·투어·식당 예약도 Zalo로 하는 경우가 많으니 앱을 설치해 두면 편해요. 현지 유심은 Viettel·Vinaphone·MobiFone 매장에서 여권을 보여 주고 본인 등록을 해야 개통돼요.'}
  ],
  vocab: [
    {es: 'điện thoại di động', ko: '휴대폰'}, {es: 'sim', ko: '유심'}, {es: 'cục sạc', ko: '충전기'},
    {es: 'pin', ko: '배터리'}, {es: 'mật khẩu', ko: '비밀번호'}, {es: 'cuộc gọi', ko: '통화'},
    {es: 'tin nhắn', ko: '메시지'}, {es: 'sóng', ko: '(통신) 신호'}, {es: 'ổ cắm', ko: '콘센트'},
    {es: 'dữ liệu (data)', ko: '데이터'}, {es: 'email', ko: '이메일'}
  ],
  quiz: [
    {q: '"Điện thoại tôi hết pin rồi."는 어떤 상황?', opts: ['와이파이가 없어요', '배터리가 다 됐어요', '충전기를 잃어버렸어요', '전화가 끊겼어요'], a: 1, ex: 'hết pin = 배터리가 다 떨어지다.'},
    {q: '베트남 사람들이 가장 많이 쓰는 메신저는?', opts: ['KakaoTalk', 'LINE', 'Zalo', 'WeChat'], a: 2, ex: 'Zalo는 베트남에서 만든 국민 메신저예요.'},
    {q: '"조금만 천천히 말씀해 주시겠어요?"는?', opts: ['Chị nói chậm một chút được không?', 'Chị nói to hơn được không?', 'Cho tôi gặp chị Lan.', 'Lát nữa tôi gọi lại.'], a: 0, ex: 'chậm = 천천히, to hơn = 더 크게.'},
    {q: 'ATM 화면에 "Đang bảo trì"라고 떠 있다면?', opts: ['무료', '카드 전용', '국제카드 가능', '점검 중(사용 불가)'], a: 3, ex: 'bảo trì = 유지보수 → 점검 중.'},
    {q: '"mật khẩu"의 뜻은?', opts: ['요금제', '비밀번호', '충전기', '메시지'], a: 1, ex: 'mật khẩu wifi = 와이파이 비밀번호.'}
  ],
  poll: {q: '해외여행 중 인터넷, 어떻게 쓰세요?', opts: ['📶 현지 유심', '🌐 eSIM', '📡 포켓 와이파이', '💳 통신사 로밍', '☕ 무료 와이파이만']},
  write: {prompt: '카페나 숙소에서 필요한 것을 묻는 문장을 만들어 보세요.', pattern: 'Tôi ___ ở đâu được?', hint: 'sạc điện thoại, mua sim, in vé (표를 인쇄하다)…', example: 'Tôi mua sim ở đâu được?'},
  dialog: { title: '호찌민시 통신사 매장에서 유심 사기', lines: [
    {who: 'npc', es: 'Dạ, chào anh. Anh cần gì ạ?', ko: '네, 안녕하세요. 무엇이 필요하세요?'},
    {who: 'me', opts: [
      {es: 'Cho tôi một tô phở.', ko: '쌀국수 한 그릇 주세요.', ok: false, why: '통신사 매장이에요! (tô는 남부식 "그릇")'},
      {es: 'Chào em. Cho anh mua một cái sim có data.', ko: '안녕하세요. 데이터 되는 유심 하나 살게요.', ok: true}
    ]},
    {who: 'npc', es: 'Dạ. Bên em có gói ba mươi ngày, mỗi ngày năm GB.', ko: '네. 저희는 30일짜리, 하루 5기가 요금제가 있어요.'},
    {who: 'me', opts: [
      {es: 'Hơi chật.', ko: '좀 끼어요.', ok: false, why: '옷 사이즈 표현이에요. 가격이나 조건을 물어보세요.'},
      {es: 'Bao nhiêu tiền? Có gọi điện được không?', ko: '얼마예요? 통화도 돼요?', ok: true},
      {es: 'Đi thẳng.', ko: '직진하세요.', ok: false, why: '길 안내 표현이에요.'}
    ]},
    {who: 'npc', es: 'Hai trăm nghìn, có gọi trong nước. Anh cho em xem hộ chiếu để đăng ký nhé.', ko: '20만 동이고 국내 통화 포함이에요. 등록하려면 여권을 보여 주세요.'},
    {who: 'me', opts: [
      {es: 'Tôi không có gì phải khai báo.', ko: '신고할 물건이 없어요.', ok: false, why: '세관에서 쓰는 표현이에요.'},
      {es: 'Được. Hộ chiếu của anh đây.', ko: '좋아요. 제 여권 여기 있어요.', ok: true}
    ]},
    {who: 'npc', es: 'Xong rồi ạ. Anh khởi động lại điện thoại nhé.', ko: '다 됐습니다. 휴대폰을 재부팅해 주세요.'},
    {who: 'me', opts: [
      {es: 'A lô?', ko: '여보세요?', ok: false, why: '전화를 받는 표현이에요. 감사 인사로 마무리하세요.'},
      {es: 'Được rồi! Cảm ơn em nhiều.', ko: '돼요! 정말 고마워요.', ok: true}
    ]}
  ]}
});
