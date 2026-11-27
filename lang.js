/* Language pack — Vietnamese (standard northern / Hà Nội) */
(function(){
const D=['không','một','hai','ba','bốn','năm','sáu','bảy','tám','chín'];
/* 0–99 */
function two(n){
  if(n<10) return D[n];
  const t=Math.floor(n/10), u=n%10;
  if(t===1) return 'mười'+(u?' '+(u===5?'lăm':D[u]):'');
  return D[t]+' mươi'+(u?' '+(u===1?'mốt':u===5?'lăm':D[u]):'');
}
/* 0–999; full=true → hundreds always spoken (after nghìn/triệu: không trăm …) */
function three(n,full){
  const h=Math.floor(n/100), r=n%100; let s='';
  if(h||full) s=D[h]+' trăm';
  if(r===0) return s||D[0];
  if(!s) return two(r);
  return r<10 ? s+' linh '+D[r] : s+' '+two(r);
}
function num(n){
  if(n<1000) return three(n,false);
  const k=Math.floor(n/1000), r=n%1000;
  return three(k,false)+' nghìn'+(r?' '+three(r,true):'');
}
const cap=s=>s[0].toUpperCase()+s.slice(1);
/* prices: k = amount in thousands of đồng */
const kWords=k=>{ if(k>=1000){ const m=Math.floor(k/1000), r=k%1000; return num(m)+' triệu'+(r?' '+three(r,true)+' nghìn':''); } return num(k)+' nghìn'; };
const fmt=k=>String(k*1000).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' đ';
function time(h,m){
  const H=x=>num(x)+' giờ';
  if(m===0) return cap(H(h)+' đúng');
  if(m===30) return cap(H(h)+' rưỡi');
  if(m>30) return cap(H(h%12+1)+' kém '+num(60-m));
  return cap(H(h)+' '+num(m)+' phút');
}
const blocks=n=>['','một','hai','ba','bốn'][n]+' dãy nhà';

window.LANG = {
  site:'travel_vietnamese', code:'vi', ko:'베트남어', en:'Vietnamese', ttsBase:'vi',
  voices:[{code:'vi-VN',label:'🇻🇳 베트남 발음',hello:'Xin chào!'}],
  notice:{ checked:'2026-11-27', items:[
    {ico:'🛂', title:'입국·비자', ko:'한국 여권 소지자는 입국일부터 최대 45일까지 무비자로 머물 수 있어요(2025년 3월 15일~2028년 3월 14일 적용). 더 오래 머물려면 출입국관리국 공식 포털에서 전자비자(e-visa)를 받으면 최대 90일, 단수 25달러·복수 50달러이고 처리에 보통 3~5영업일이 걸려요.', src:[['VnExpress(무비자 연장)','https://e.vnexpress.net/news/travel/visa/vietnam-extends-visa-waiver-for-citizens-of-12-countries-until-2028-4858311.html'],['베트남 정부 포털(전자비자)','https://en.baochinhphu.vn/understanding-viet-nams-e-visa-111250218154519057.htm'],['Vietnam Briefing 전자비자 안내','https://www.vietnam-briefing.com/news/vietnam-visa-application.html']]},
    {ico:'📝', title:'사전입국신고(PAI)', ko:'베트남 출입국관리국의 사전입국정보 시스템(PAI)이 2026년 4월 15일 떤선녓 공항에서 시작돼 노이바이·다낭·나트랑·푸꾸옥 등 주요 공항으로 넓어졌어요. 도착 3일 전부터(또는 도착 후 QR로) prearrival.immigration.gov.vn에서 작성하고 받은 QR을 심사 때 보여 주면 대기가 줄어요. 가짜 사이트에 주의하세요.', src:[['베트남 공안부','https://en.mps.gov.vn/article/immigration-department-launches-pre-arrival-information-system-1778670404'],['주베트남 싱가포르 대사관 안내','https://hanoi.mfa.gov.sg/mission-updates/pre-arrival-declaration-for-foreign-travellers-entering-vietnam/']]},
    {ico:'💵', title:'지폐 헷갈림 주의', ko:'베트남에는 동전이 없고 지폐는 1만~50만 동이에요. 2만 동과 50만 동이 둘 다 푸른빛이라 잘못 내기 쉬우니 0의 개수를 꼭 세세요. 큰 금액은 뒤의 0 세 개를 빼고 계산하면 편해요.', src:[['베트남 관광청(Vietnam Travel)','https://vietnam.travel/things-to-do/currency-and-payments-vietnam']]},
    {ico:'📱', title:'QR·카드 결제', ko:'2026년 4월 23일부터 한국 은행·간편결제 앱 일부로 가게의 VietQR Global 코드를 스캔해 원화로 결제할 수 있어요(하나은행·BIDV·GLN 연계). 앱마다 지원 여부가 다르니 미리 확인하세요. 호텔·식당은 비자 등 카드를 대부분 받지만, 노점은 현금이 기본이에요.', src:[['베트남 관광청(한국어)','https://vietnam.travel/kr/node/1831'],['Tuoi Tre News(2026.4.24)','https://news.tuoitre.vn/skorean-tourists-can-now-pay-via-qr-codes-across-vietnam-103260424144345329.htm'],['베트남 관광청 결제 안내','https://vietnam.travel/things-to-do/currency-and-payments-vietnam']]},
    {ico:'📶', title:'유심·eSIM', ko:'현지 유심을 살 때는 여권을 보여 주고 본인 등록을 해야 개통돼요. Viettel 등 통신사와 해외 업체의 eSIM은 매장 방문 없이 앱으로 바로 설치할 수 있어요.', src:[['Lonely Planet(2026.4)','https://www.lonelyplanet.com/articles/get-connected-vietnam']]},
    {ico:'📞', title:'긴급 연락처', ko:'경찰 113, 화재 114, 구급차 115(베트남어 위주). 외국인 진료가 되는 국제병원 번호를 미리 저장해 두세요. 외교부 영사콜센터 +82-2-3210-0404(24시간).', src:[['뉴질랜드 외교부 베트남 긴급번호','https://mfat.govt.nz/en/countries-and-regions/asia/viet-nam/new-zealand-embassy/essential-numbers'],['외교부 해외안전여행','https://www.0404.go.kr']]}
  ]},
  ui:{ name:'Hộ chiếu', accentName:'Đi thôi!', heroFromTo:'노이바이 공항에서 길거리 쌀국수집까지',
    parts:['Trước chuyến đi','Kiến thức cơ bản','Trên đường đi','Giao lưu','Du lịch an toàn','Ăn thôi!'],
    icons:'Biểu tượng trong bài', map:'Bản đồ hành trình', vocab:'Từ vựng', wall:'Bức tường của lớp', myPassport:'Hộ chiếu của tôi',
    panel:'Bảng điều khiển lớp học', dict:'Từ điển', roomCode:'Mã lớp học', dictEx:'nhà vệ sinh', stamp:'NHẬP CẢNH', passport:'HỘ CHIẾU', mrz:'DITHOI',
    like:'Tuyệt!', welcome:'Chào mừng', askName:'Nhập tên của bạn:', cheers:['Tuyệt vời!','Giỏi lắm!','Cố lên!'],
    chars:'ă â đ ê ô ơ ư á à ả ã ạ ấ ầ ế ề ố ồ ớ ờ ứ ừ',
    footer:'다인원격평생교육직업학원 HR 성인 외국어 프로그램', book:'베트남어 여행회화 33개 장면 — 연습 문장·설명은 다인에듀 수업용으로 새로 작성되었습니다.' },
  w:{
    world:{ title:'🗺️ 베트남 여행 지도 — 가고 싶은 여행지 투표 & 명소 퀴즈', voteQ:'이번 과정에서 가장 가 보고 싶은 베트남 여행지를 눌러 투표하세요', quizQ:'명소 퀴즈 — 이 여행지의 대표 명소는?', quizLabel:'명소 퀴즈 순위', topLabel:'가고 싶은 여행지 TOP',
      regions:{bac:'북부 (Miền Bắc)',trung:'중부·고원 (Miền Trung)',nam:'남부 (Miền Nam)'},
      places:[
        ['HN','🏛️','Hà Nội','하노이 (수도)','Hồ Hoàn Kiếm','bac'],
        ['HL','⛵','Hạ Long','하롱','Vịnh Hạ Long','bac'],
        ['NB','🛶','Ninh Bình','닌빈','Tràng An','bac'],
        ['SP','⛰️','Sa Pa','사파','Đỉnh Fansipan','bac'],
        ['HG','🏍️','Hà Giang','하장',null,'bac'],
        ['HUE','👑','Huế','후에 (옛 왕도)','Đại Nội','trung'],
        ['DN','🌉','Đà Nẵng','다낭','Cầu Rồng','trung'],
        ['HA','🏮','Hội An','호이안','Chùa Cầu','trung'],
        ['PN','🦇','Phong Nha','퐁냐 (동굴 국립공원)','Động Sơn Đoòng','trung'],
        ['NT','🏖️','Nha Trang','나트랑','Tháp Bà Ponagar','trung'],
        ['DL','🌲','Đà Lạt','달랏 (고원 도시)','Hồ Xuân Hương','trung'],
        ['HCM','🏙️','TP. Hồ Chí Minh','호찌민시 (사이공)','Chợ Bến Thành','nam'],
        ['CT','🛥️','Cần Thơ','껀터 (메콩 델타)','Chợ nổi Cái Răng','nam'],
        ['MN','🏜️','Mũi Né','무이네','Đồi cát bay','nam'],
        ['PQ','🐚','Phú Quốc','푸꾸옥 (섬)','Bãi Sao','nam'],
        ['CD','🐢','Côn Đảo','꼰다오 (섬)',null,'nam']],
      stat:{title:'베트남어 사용 인구 (어림값)', pct:85, big:'약 9천만', lines:['<b style="color:#c8553d">■</b> 모국어 화자 약 8,500만 명 이상','<b style="color:#e3a03a">■</b> 베트남 인구 약 1억 명 중 다수민족(낀족) 비율 약 85%','<span class="muted">해외 동포 수백만 명 · 한국에도 베트남 출신 주민이 많아요</span>']} },
    pron:{ chart:[
        ['ngang (a)','ma','평평하게 높이 — 귀신'],['huyền (à)','mà','낮게 내려가며 — 그런데'],['sắc (á)','má','쭉 올라가며 — 엄마(남부)·뺨'],
        ['hỏi (ả)','mả','내려갔다 살짝 올라감 — 무덤'],['ngã (ã)','mã','목을 꺾듯 올라감 — 말(馬)·코드'],['nặng (ạ)','mạ','짧고 낮게 뚝 — 모(벼)'],
        ['đ','đi','ㄷ (혀를 누르는 d)'],['d / gi','da','북부 ㅈ · 남부 이(y)'],['r','rau','북부 ㅈ · 남부 ㄹ'],['x','xin','ㅆ'],
        ['nh','nhà','냐·녀 (ㄴ+ㅣ)'],['ng / ngh','ngon','받침 ㅇ으로 시작'],['kh','không','목을 긁는 ㅋ/ㅎ'],['ph','phở','f (윗니+입술)'],
        ['th','thịt','ㅌ (거센 t)'],['t','tôi','ㄸ (된소리)'],['tr / ch','trà','ㅉ'],['ư','sữa','으'],['ơ','phở','어 (길게)'],['ă / â','ăn','짧은 아 / 짧은 어']],
      note:'성조 6개: <b>a à á ả ã ạ</b> — 같은 철자라도 성조가 바뀌면 전혀 다른 단어예요. 남부에서는 hỏi와 ngã를 거의 같게 발음해요.',
      pairQ:'듣고 고르기 — 어떤 성조·소리였나요?',
      pairs:[['ma','mà','má','mả'],['mả','mã','mạ'],['bán','bạn','bàn'],['tôi','tối','tỏi'],['mua','múa','mưa'],['nam','năm','nằm'],['cá','cà','ca'],['gà','ga'],['bún','bùn'],['tôi','thôi'],['nhà','na'],['phở','phố']] },
    grammar:{ title:'🧩 시제 표지어 & 호칭 — 빈칸 채우기', q:'빈칸에 알맞은 말은?',
      table:{head:['호칭 (주어)','đã (과거)','đang (진행)','sẽ (미래)'], rows:[
        ['tôi (나)','tôi đã ăn','tôi đang ăn','tôi sẽ ăn'],
        ['anh / chị (형·오빠 / 누나·언니뻘 상대)','anh đã đi','anh đang đi','anh sẽ đi'],
        ['em (동생뻘 상대 · 나를 낮춰)','em đã mua','em đang mua','em sẽ mua'],
        ['bạn (친구·또래)','bạn đã uống','bạn đang uống','bạn sẽ uống'],
        ['chúng tôi (우리 — 듣는 사람 제외)','chúng tôi đã đến','chúng tôi đang đến','chúng tôi sẽ đến'],
        ['họ (그들)','họ đã ngủ','họ đang ngủ','họ sẽ ngủ']]},
      note:'베트남어 동사는 <b>절대 변하지 않아요</b>. 시제는 đã·đang·sẽ, 부정은 <b>không</b>, 의문은 문장 끝 <b>không?</b>/<b>chưa?</b> 또는 의문사(<b>gì</b> 무엇, <b>đâu</b> 어디, <b>mấy</b> 몇, <b>bao nhiêu</b> 얼마)를 붙여요. 셀 때는 숫자 + <b>분류사</b>(con 동물, cái·chiếc 물건, cốc 잔, bát 그릇) + 명사.',
      qs:[
        {s:'Tôi ___ ăn phở rồi.',a:'đã',w:['đang','sẽ','đừng'],ko:'저는 쌀국수를 이미 먹었어요.',tag:'đã'},
        {s:'Ngày mai tôi ___ đi Hội An.',a:'sẽ',w:['đã','đang','rồi'],ko:'내일 저는 호이안에 갈 거예요.',tag:'sẽ'},
        {s:'Bây giờ chúng tôi ___ ăn trưa.',a:'đang',w:['đã','sẽ','chưa'],ko:'지금 우리는 점심을 먹고 있어요.',tag:'đang'},
        {s:'Nhà vệ sinh ở ___?',a:'đâu',w:['gì','ai','mấy'],ko:'화장실이 어디에 있어요?',tag:'đâu'},
        {s:'Anh tên là ___?',a:'gì',w:['đâu','mấy','ai'],ko:'(형뻘 남성에게) 이름이 뭐예요?',tag:'gì'},
        {s:'Cái áo này bao ___ tiền?',a:'nhiêu',w:['giờ','lâu','xa'],ko:'이 옷 얼마예요?',tag:'bao nhiêu'},
        {s:'Đi Huế mất ___ tiếng?',a:'mấy',w:['đâu','gì','ai'],ko:'후에까지 몇 시간 걸려요?',tag:'mấy'},
        {s:'Cho tôi hai ___ cà phê sữa đá.',a:'cốc',w:['con','quyển','tờ'],ko:'아이스 밀크커피 두 잔 주세요. (남부는 ly)',tag:'분류사'},
        {s:'Ở chợ, tôi thấy hai ___ mèo.',a:'con',w:['cái','quyển','tờ'],ko:'시장에서 고양이 두 마리를 봤어요.',tag:'분류사'},
        {s:'Tôi muốn mua một ___ nón lá.',a:'chiếc',w:['con','quyển','cốc'],ko:'논라(삿갓) 하나 사고 싶어요.',tag:'분류사'},
        {s:'Chào ___, cho em một bát phở. (언니뻘 여성 직원에게)',a:'chị',w:['anh','em','ông'],ko:'안녕하세요(누나·언니), 쌀국수 한 그릇 주세요.',tag:'호칭'},
        {s:'Cảm ơn ___ ạ! (할머니에게)',a:'bà',w:['em','bạn','anh'],ko:'할머니, 감사합니다!',tag:'호칭'},
        {s:'Anh ___ ăn cơm chưa?',a:'đã',w:['sẽ','đang','đừng'],ko:'밥 먹었어요? (인사)',tag:'đã…chưa'},
        {s:'Xin lỗi, tôi ___ hiểu.',a:'không',w:['rất','của','những'],ko:'죄송해요, 이해 못 했어요.',tag:'không'}] },
    numbers:{ num, ref:[0,1,2,3,4,5,6,7,8,9,10,11,14,15,20,21,24,25,30,45,50,55,100,101,105,110,200,500,1000,2026],
      note:'21 hai mươi <b>mốt</b> · 25 hai mươi <b>lăm</b> (북부 구어 nhăm) · 15 mười <b>lăm</b> · 20부터는 <b>mươi</b> · 105 một trăm <b>linh</b> năm (남부 lẻ) · 1000 một <b>nghìn</b> (남부 ngàn)' },
    clock:{ time, h24:false, q:'Mấy giờ rồi?', note:'30분은 <b>rưỡi</b>, 40분 이후는 "다음 시 + <b>kém</b> + 모자란 분"으로 말할 수 있어요: 4시 45분 = năm giờ kém mười lăm.',
      days:[['월','thứ Hai'],['화','thứ Ba'],['수','thứ Tư'],['목','thứ Năm'],['금','thứ Sáu'],['토','thứ Bảy'],['일','Chủ nhật']] },
    timetable:{ title:'🚉 출발 안내판 읽기 — Giờ tàu chạy', board:'GIỜ TÀU ĐI · Ga Hà Nội', head:['GIỜ ĐI','GA ĐẾN','SÂN GA','TÌNH TRẠNG'], st:{ok:'Đúng giờ',late:'Chậm giờ',cancel:'Đã hủy'},
      cities:['Huế','Đà Nẵng','Vinh','Hải Phòng','Lào Cai','Ninh Bình','Thanh Hóa','Đồng Hới','Quy Nhơn','Nha Trang','Sài Gòn'],
      qTime:c=>({q:`Tàu đi ${c} chạy lúc mấy giờ?`,ko:`${c}행 기차는 몇 시에 출발해요?`}), qPlat:c=>({q:`Tàu đi ${c} ở sân ga số mấy?`,ko:`${c}행 기차는 몇 번 승강장이에요?`}), qStat:c=>({q:`Tàu đi ${c} thế nào rồi?`,ko:`${c}행 기차의 상태는?`}),
      sayTime:(c,hm,h,m)=>`Tàu đi ${c} chạy lúc ${h!=null?num(h)+' giờ'+(m?' '+num(m):''):hm}.`, sayPlat:n=>`Tàu ở sân ga số ${num(n)}.`, plat:n=>`Sân ga ${n}`,
      look:'<b class="notranslate">Giờ đi</b> 출발 시각 · <b class="notranslate">Giờ đến</b> 도착 시각 · <b class="notranslate">Sân ga</b> 승강장 · <b class="notranslate">Chậm giờ</b> 지연' },
    map:{ here:'Bạn đang ở đây', instrTitle:'Chỉ đường', straight:n=>`Đi thẳng qua ${blocks(n)}.`, turn:left=>`Rẽ ${left?'trái':'phải'}.`, more:n=>`Đi tiếp ${blocks(n)} nữa.`, arrived:'Bạn đến nơi rồi!',
      places:['bảo tàng','ngân hàng','hiệu thuốc','khách sạn','chùa','chợ','nhà ga','nhà hàng','bưu điện','công viên','quán cà phê','bệnh viện'],
      hints:[['đi thẳng','직진'],['rẽ trái','좌회전'],['rẽ phải','우회전'],['dãy nhà','블록']] },
    price:{ titleQ:'Bao nhiêu tiền?', items:[['👕','cái áo phông',80,250,10],['👘','bộ áo dài',600,1800,100],['👒','chiếc nón lá',30,120,5],['☕','gói cà phê',100,300,10],['🧣','chiếc khăn lụa',150,450,10],['👜','cái túi xách',150,600,50],['🧲','cái nam châm',15,50,5],['🥢','đôi đũa',20,120,5],['🏮','cái đèn lồng',40,250,10],['🩴','đôi dép',50,200,10]],
      round(it){ const [,name,lo,hi,st]=it; const k=lo+st*Math.floor(Math.random()*(Math.floor((hi-lo)/st)+1));
        const o=mkOpts(fmt(k),()=>{ const v=k+st*[1,-1,2,-2,5,-3][Math.floor(Math.random()*6)]; return v>0?fmt(v):null; });
        return {q:`${cap(name)} này bao nhiêu tiền?`, line:`${cap(name)} này giá ${kWords(k)} đồng.`, opts:o.opts, a:o.a}; } },
    feelings:{ q:'Hôm nay bạn thấy thế nào?', note:'(rất = 아주 · hơi = 조금)', feels:['Tôi rất vui','Tôi háo hức quá','Tôi hơi mệt','Tôi hồi hộp','Tôi thấy thư thái','Tôi hơi bối rối','Tôi đói rồi','Tôi yêu Việt Nam mất rồi'],
      opinQ:'Bạn nghĩ sao?', opins:[['Ngủ trưa là một thói quen tuyệt vời.','낮잠은 훌륭한 습관이다.'],['Ăn phở vào buổi sáng là ý hay.','아침에 쌀국수를 먹는 건 좋은 생각이다.'],['Đi xe máy là cách hay nhất để khám phá thành phố.','오토바이를 타는 게 도시를 둘러보는 가장 좋은 방법이다.']], agree:['Tôi đồng ý.','Còn tùy.','Tôi không đồng ý.'] },
    weather:{ q:'Thời tiết thế nào?', items:['Trời nắng.','Trời nóng.','Trời lạnh.','Trời đang mưa.','Trời có tuyết.','Trời có gió to.','Trời nhiều mây.','Có bão.','Có sương mù.'], cities:['Hà Nội','TP. Hồ Chí Minh','Đà Nẵng','Huế','Sa Pa','Đà Lạt','Hạ Long'] },
    signs:{ items:['Lối thoát hiểm','Nguy hiểm','Cấm vào','Cấp cứu','Công an','Nhà vệ sinh','Cấm hút thuốc','Đẩy','Kéo','Nhà thuốc 24 giờ','Đóng cửa','Mở cửa','Đồ thất lạc','Quầy thông tin'] },
    body:{ q:'Anh chị đau ở đâu?', patient:'Bệnh nhân', pattern:'Tôi bị đau + 신체 부위', parts:[['đầu','Tôi bị đau đầu.'],['họng','Tôi bị đau họng.'],['ngực','Tôi bị đau ngực.'],['bụng','Tôi bị đau bụng.'],['cánh tay','Tôi bị đau cánh tay.'],['bàn tay','Tôi bị đau bàn tay.'],['chân','Tôi bị đau chân.'],['đầu gối','Tôi bị đau đầu gối.'],['bàn chân','Tôi bị đau bàn chân.'],['mắt cá chân','Tôi bị đau mắt cá chân.']] },
    menu:{ wtitle:'베트남 식당 세트 메뉴(Thực đơn hôm nay) 주문하기', title:'THỰC ĐƠN HÔM NAY', sub:'Miễn phí trà đá', price:150000, priceLabel:'150.000 đ', cur:n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')+' đ',
      courses:[{key:'Khai vị',ko:'전채'},{key:'Món chính',ko:'메인 요리'},{key:'Tráng miệng',ko:'디저트'},{key:'Đồ uống',ko:'음료'}],
      items:{'Khai vị':[['Gỏi cuốn','새우·채소 생 라이스페이퍼 롤'],['Nem rán','튀긴 스프링롤 (남부: chả giò)'],['Nộm đu đủ','그린 파파야 샐러드'],['Bánh cuốn','얇은 쌀피 고기말이 찜']],
        'Món chính':[['Phở bò','소고기 쌀국수'],['Bún chả','숯불 돼지고기와 쌀국수 (하노이식)'],['Cơm tấm','싸라기밥과 돼지갈비 (남부식)'],['Bún bò Huế','매콤한 후에식 소고기 국수']],
        'Tráng miệng':[['Chè ba màu','삼색 콩·젤리 디저트'],['Bánh flan','캐러멜 푸딩'],['Sữa chua nếp cẩm','흑찹쌀 요거트'],['Trái cây theo mùa','제철 과일']],
        'Đồ uống':[['Cà phê sữa đá','연유 아이스커피'],['Trà đá','아이스 녹차'],['Nước mía','사탕수수 주스'],['Sinh tố bơ','아보카도 스무디']]},
      order:(ci,name)=>`${['Khai vị','Món chính','Tráng miệng','Đồ uống'][ci]}, cho tôi ${name[0].toLowerCase()+name.slice(1)}.`, thanks:'Cảm ơn.',
      waiter:[['Anh chị dùng gì ạ?','뭘 드시겠어요?'],['Em ơi, tính tiền!','(직원을 부르며) 계산해 주세요!']] }
  }
};
})();
