/* Travel conversation engine — special mission widgets, driven by window.LANG.w */
(function(){
'use strict';
const W = window.WIDGETS = {};
const LW = (window.LANG && window.LANG.w) || {};
const C = (window.LANG && window.LANG.ui && window.LANG.ui.cheers) || ['Perfect!','Great!','Keep going!'];
const cap = s => s ? s[0].toUpperCase()+s.slice(1) : s;

/* helper for language packs: build 4 unique option labels */
window.mkOpts = function(correct, makeWrong, n=4){
  const set=new Set([correct]); let guard=0;
  while(set.size<n && guard++<200){ const w=makeWrong(); if(w!=null && w!=='') set.add(w); }
  const opts=shuffle([...set]); return {opts, a:opts.indexOf(correct)};
};

/* generic round-based game runner */
function game(el, {rounds, renderRound, onFinish, intro=''}){
  let i=0, score=0;
  const go=()=>{
    if(i>=rounds.length){ onFinish(score, rounds.length); return; }
    el.innerHTML = `${intro}<div class="q-progress">${rounds.map((_,k)=>`<i class="${k<i?(rounds[k]._ok?'ok':'bad'):k===i?'cur':''}"></i>`).join('')}</div><div class="game-body"></div>`;
    renderRound(el.querySelector('.game-body'), rounds[i], ok=>{ rounds[i]._ok=ok; if(ok) score++; i++; setTimeout(go, ok?650:1500); });
  };
  go();
}
function finishCard(score,total){
  return `<div class="result-big"><div class="score">${score}/${total}</div><p><span class="notranslate">${score===total?esc(C[0]):score>=total*0.6?esc(C[1]):esc(C[2])}</span> ${score===total?'완벽해요 🎉':score>=total*0.6?'잘했어요 👏':'한 번 더 도전해 볼까요? 💪'}</p><button class="btn ghost small" data-again>다시 하기</button></div>`;
}
function optButtons(opts, correctIdx, done, cls='opt', fmt=o=>o){
  const wrap=document.createElement('div'); wrap.className= cls==='price-tag'?'price-tags':'opts';
  wrap.innerHTML = opts.map((o,k)=>`<button class="${cls}" data-k="${k}">${fmt(o)}</button>`).join('');
  wrap.onclick=e=>{ const b=e.target.closest('button'); if(!b||b.disabled) return; const k=+b.dataset.k; const ok=k===correctIdx;
    [...wrap.children].forEach((c,j)=>{ c.disabled=true; if(j===correctIdx) c.classList.add('ok'); else if(j===k) c.classList.add('bad'); }); done(ok); };
  return wrap;
}
function scoreLive(ch){
  const rs=RT.results(ch.id,'w').filter(r=>r.total);
  const avg = rs.length? Math.round(rs.reduce((a,r)=>a+((r.score||0)/(r.total||1)),0)/rs.length*100):0;
  return `<div class="kpis"><div class="kpi"><b>${rs.length}</b><span>참여 인원</span></div><div class="kpi"><b>${avg}%</b><span>평균 정답률</span></div><div class="kpi"><b>${rs.filter(r=>r.score===r.total).length}</b><span>만점자</span></div></div>
  <div style="margin-top:12px">${leaderboard(rs.map(r=>({uid:r.uid,name:r.n,score:`${r.score}/${r.total}`,ts:r.ts, _s:r.score})).sort((a,b)=>b._s-a._s), {empty:'첫 도전자를 기다리고 있어요!'})}</div>`;
}
function simpleGame(key, title, buildRounds, renderRound, intro=''){
  W[key] = {
    title,
    render(el, ch, submit){
      const start=()=>game(el,{intro, rounds:buildRounds(), renderRound, onFinish:(s,t)=>{ submit({score:s,total:t}); el.innerHTML=finishCard(s,t); el.querySelector('[data-again]').onclick=start; }});
      start();
    },
    live: ch => scoreLive(ch)
  };
}

/* ---------- 1. world: where the language takes you — vote + quiz ---------- */
if(LW.world){ const D=LW.world;
W.world = {
  title: D.title,
  render(el, ch){
    const draw=()=>{
      const rs=RT.results(ch.id,'w'); const cnt={}; rs.forEach(r=>{ if(r.pick) cnt[r.pick]=(cnt[r.pick]||0)+1; });
      const max=Math.max(1,...Object.values(cnt)); const mine=(RT.my(ch.id,'w')||{}).pick;
      let html=`<div class="wg-q">① ${esc(D.voteQ)} <span class="tag">실시간 집계</span></div><div class="tile-map">`;
      for(const r of Object.keys(D.regions)){ html+=`<div class="region-lbl">${esc(D.regions[r])}</div>`;
        D.places.filter(c=>c[5]===r).forEach(c=>{ const n=cnt[c[0]]||0; const a=n/max;
          html+=`<button class="ctry ${mine===c[0]?'on':''}" data-c="${c[0]}" style="background:rgba(200,85,61,${(a*0.55).toFixed(2)})"><span class="f">${c[1]}</span>${es(c[2])}<br><small>${esc(c[3])}</small>${n?`<span class="cnt">${n}</span>`:''}</button>`; }); }
      html+=`</div><div class="wg-q" style="margin-top:8px">② ${esc(D.quizQ)} (5문제)</div><div class="cap-game"></div>`;
      el.innerHTML=html;
      el.querySelector('.tile-map').onclick=e=>{ const b=e.target.closest('.ctry'); if(!b) return; const cur=RT.my(ch.id,'w')||{};
        if(!prof.nick && !window.requireNickW()) return;
        RT.submit(ch.id,'w',{...cur, pick:b.dataset.c, score:cur.score||0, total:cur.total||5}); Voice.say(D.places.find(c=>c[0]===b.dataset.c)[2]); toast('투표 완료! 🗳'); };
      capGame(el.querySelector('.cap-game'));
    };
    const capGame=box=>{
      const pool=D.places.filter(c=>c[4]);
      const rounds=shuffle(pool).slice(0,5).map(c=>{ const o=mkOpts(c[4],()=>pick(pool)[4]); return {c,opts:o.opts,a:o.a}; });
      game(box,{rounds, renderRound:(b,r,done)=>{ b.innerHTML=`<div class="wg-q">${r.c[1]} ${es(r.c[2])} <small class="muted">${esc(r.c[3])}</small></div>`; b.appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.c[4]); done(ok); },'opt',o=>es(o))); },
        onFinish:(s,t)=>{ const cur=RT.my(ch.id,'w')||{}; if(prof.nick) RT.submit(ch.id,'w',{...cur,score:s,total:t}); box.innerHTML=finishCard(s,t); box.querySelector('[data-again]').onclick=()=>capGame(box); }});
    };
    draw();
    W.world._redraw = () => { const tm=el.querySelector('.tile-map'); if(!tm||!document.body.contains(tm)) return; const rs=RT.results(ch.id,'w'); const cnt={}; rs.forEach(r=>{ if(r.pick) cnt[r.pick]=(cnt[r.pick]||0)+1; }); const max=Math.max(1,...Object.values(cnt)); const mine=(RT.my(ch.id,'w')||{}).pick;
      tm.querySelectorAll('.ctry').forEach(b=>{ const n=cnt[b.dataset.c]||0; b.style.background=`rgba(200,85,61,${(n/max*0.55).toFixed(2)})`; b.classList.toggle('on',mine===b.dataset.c); let s=b.querySelector('.cnt'); if(n){ if(!s){ s=document.createElement('span'); s.className='cnt'; b.appendChild(s);} s.textContent=n; } else if(s) s.remove(); }); };
  },
  live(ch){
    const rs=RT.results(ch.id,'w'); const cnt={}; rs.forEach(r=>{ if(r.pick) cnt[r.pick]=(cnt[r.pick]||0)+1; });
    const mine=(RT.my(ch.id,'w')||{}).pick;
    W.world._redraw && W.world._redraw();
    const items=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>{ const c=D.places.find(x=>x[0]===k)||['','','',k]; return {label:`${c[1]} ${esc(c[3])}`, value:v, mine:k===mine}; });
    return `<h4 style="margin:0 0 8px">${esc(D.topLabel||'가고 싶은 곳 TOP')}</h4>${bars(items,{share:true,unit:'표'})}
      ${D.stat?`<h4 style="margin:16px 0 8px">${esc(D.stat.title)}</h4><div style="display:flex;gap:14px;align-items:center">${donut(D.stat.pct,'#c8553d',esc(D.stat.big))}<div style="font-size:13px">${D.stat.lines.join('<br>')}</div></div>`:''}
      <h4 style="margin:16px 0 8px">${esc(D.quizLabel||'퀴즈 순위')}</h4>${leaderboard(rs.filter(r=>r.total&&r.score!=null).map(r=>({uid:r.uid,name:r.n,score:r.score,ts:r.ts})),{unit:'/5'})}`;
  }
};}

/* ---------- 2. pron: sound chart + listening pairs ---------- */
if(LW.pron){ const D=LW.pron;
W.pron = {
  title: D.title || '🔤 발음 도표 — 눌러 듣고, 듣고 고르기',
  render(el,ch,submit){
    el.innerHTML=`<div class="wg-q">발음 도표 <small class="muted">카드를 누르면 예시 단어를 들려줘요</small></div>
      <div class="pron-table">${D.chart.map(p=>`<button class="pron-cell" data-w="${esc(p[1])}"><b class="notranslate">${esc(p[0])}</b>${es(p[1])} <small class="muted">· ${esc(p[2])}</small></button>`).join('')}</div>
      ${D.note?`<p class="muted" style="margin:0;font-size:13px">💡 ${D.note}</p>`:''}
      <div class="wg-q" style="margin-top:10px">🎧 ${esc(D.pairQ||'듣고 고르기 — 들리는 단어는?')} (6문제)</div><div class="pg"></div>`;
    el.querySelector('.pron-table').onclick=e=>{ const b=e.target.closest('.pron-cell'); if(b) Voice.say(b.dataset.w, .8); };
    const start=()=>{ const box=el.querySelector('.pg');
      const rounds=shuffle(D.pairs).slice(0,6).map(p=>({p, a:Math.floor(Math.random()*p.length)}));
      game(box,{rounds, renderRound:(b,r,done)=>{ b.innerHTML=`<div class="wg-q"><button class="btn small" data-play>🔊 다시 듣기</button></div>`; const play=()=>Voice.say(r.p[r.a], .75); b.querySelector('[data-play]').onclick=play; play();
        b.appendChild(optButtons(r.p,r.a,done,'opt',o=>es(o))); },
        onFinish:(s,t)=>{ submit({score:s,total:t}); box.innerHTML=finishCard(s,t); box.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 3. grammar table + fill the blank ---------- */
if(LW.grammar){ const D=LW.grammar;
W.conjugate = {
  title: D.title,
  render(el,ch,submit){
    const t=D.table;
    el.innerHTML=`<div style="overflow:auto"><table class="conj notranslate" translate="no"><tr>${t.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${t.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}</tr>`).join('')}</table></div>
      ${D.note?`<p class="muted" style="margin:0;font-size:13px">💡 ${D.note}</p>`:''}
      <div class="wg-q">${esc(D.q||'빈칸에 알맞은 형태는?')} (8문제)</div><div class="cg"></div>`;
    const start=()=>{ const box=el.querySelector('.cg');
      const rounds=shuffle(D.qs).slice(0,8).map(q=>{ const opts=shuffle([q.a,...q.w.slice(0,3)]); return {q,opts,a:opts.indexOf(q.a)}; });
      game(box,{rounds, renderRound:(b,r,done)=>{ b.innerHTML=`<div class="wg-q">${es(r.q.s)} ${r.q.tag?`<span class="tag notranslate">${esc(r.q.tag)}</span>`:''}</div><p class="muted" style="margin:-6px 0 0">${esc(r.q.ko)}</p>`;
        b.appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.q.s.replace('___',r.q.a).replace(/\(.*?\)\s?/g,'')); done(ok); },'opt',o=>es(o))); },
        onFinish:(s,t)=>{ submit({score:s,total:t}); box.innerHTML=finishCard(s,t); box.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 4. numbers ---------- */
if(LW.numbers){ const D=LW.numbers;
W.numbers = {
  title:'🔢 숫자 받아쓰기 — 듣고 숫자로 입력',
  render(el,ch,submit){
    const ref=D.ref||[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,20,21,30,40,50,60,70,80,90,100,101,200,500,1000];
    el.innerHTML=`<div class="wg-q">숫자 도표 <small class="muted">눌러서 들어보세요</small></div>
      <div class="vocab">${ref.map(n=>`<button data-n="${n}"><b>${n}</b> ${es(D.num(n))}</button>`).join('')}</div>
      ${D.note?`<p class="muted" style="margin:0;font-size:13px">💡 ${D.note}</p>`:''}
      <div class="wg-q" style="margin-top:6px">🎧 들리는 숫자를 숫자로 입력하세요 (8문제)</div><div class="ng"></div>`;
    el.querySelector('.vocab').onclick=e=>{ const b=e.target.closest('button'); if(b) Voice.say(D.num(+b.dataset.n)); };
    const start=()=>{ const box=el.querySelector('.ng');
      const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
      const gen=[()=>R(0,20),()=>R(21,99),()=>R(21,99),()=>R(100,999),()=>R(100,999),()=>R(1000,9999),()=>R(0,20),()=>R(21,99)];
      const rounds=gen.map(g=>({n:g()}));
      game(box,{rounds, renderRound:(b,r,done)=>{ const w=D.num(r.n);
        b.innerHTML=`<div class="wg-q"><button class="btn small" data-play>🔊 듣기</button><button class="btn ghost small" data-slow>🐢 천천히</button></div>
          <div style="display:flex;gap:8px"><input class="num-in" inputmode="numeric" style="flex:1;border:1.5px solid var(--line);border-radius:12px;padding:12px;font-size:22px" placeholder="예: 47"><button class="btn alt" data-ok>확인</button></div><div class="fb"></div>`;
        b.querySelector('[data-play]').onclick=()=>Voice.say(w); b.querySelector('[data-slow]').onclick=()=>Voice.say(w,.55); Voice.say(w);
        const inp=b.querySelector('.num-in'); inp.focus();
        const check=()=>{ if(inp.disabled) return; const ok=inp.value!=='' && +inp.value.replace(/\D/g,'')===r.n; inp.disabled=true; b.querySelector('[data-ok]').disabled=true;
          b.querySelector('.fb').innerHTML=`<div class="explain">${ok?'✅ 정답!':'❌'} <b>${r.n}</b> = ${es(w)}</div>`; done(ok); };
        b.querySelector('[data-ok]').onclick=check; inp.onkeydown=e=>{ if(e.key==='Enter') check(); }; },
        onFinish:(s,t)=>{ submit({score:s,total:t}); box.innerHTML=finishCard(s,t); box.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 5. clock ---------- */
function clockSvg(h,m,size=170){
  const a=(m/60)*360, ha=((h%12)+m/60)/12*360; const r=size/2;
  const hand=(ang,len,w,c)=>{ const x=r+len*Math.sin(ang*Math.PI/180), y=r-len*Math.cos(ang*Math.PI/180); return `<line x1="${r}" y1="${r}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
  let ticks=''; for(let i=1;i<=12;i++){ const an=i*30*Math.PI/180; ticks+=`<text x="${r+(r-22)*Math.sin(an)}" y="${r-(r-22)*Math.cos(an)+5}" text-anchor="middle" font-size="14" font-weight="700" fill="#1d2a4b">${i}</text>`; }
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="clock"><circle cx="${r}" cy="${r}" r="${r-4}" fill="#fffaf1" stroke="#1d2a4b" stroke-width="4"/>${ticks}${hand(ha,r*0.48,6,'#1d2a4b')}${hand(a,r*0.72,4,'#c8553d')}<circle cx="${r}" cy="${r}" r="5" fill="#c8553d"/></svg>`;
}
if(LW.clock){ const D=LW.clock;
W.clock = {
  title:`🕰️ 시계 읽기 — 지금 몇 시예요? ${D.q||''}`,
  render(el,ch,submit){
    el.innerHTML=`<div class="wg-q">요일 도표</div><div class="vocab">${D.days.map(d=>`<button data-w="${esc(d[1])}"><b>${esc(d[0])}</b> ${es(d[1])}</button>`).join('')}</div>
      ${D.note?`<p class="muted" style="margin:0;font-size:13px">💡 ${D.note}</p>`:''}
      <div class="wg-q" style="margin-top:6px">시계를 보고 알맞은 표현을 고르세요 (8문제)</div><div class="kg"></div>`;
    el.querySelector('.vocab').onclick=e=>{ const b=e.target.closest('button'); if(b) Voice.say(b.dataset.w); };
    const MINS=[0,5,10,15,20,30,40,45,50,55];
    const randH=()=>D.h24?Math.floor(Math.random()*24):1+Math.floor(Math.random()*12);
    const start=()=>{ const box=el.querySelector('.kg');
      const rounds=Array.from({length:8},()=>{ const h=randH(), m=pick(MINS); const right=D.time(h,m);
        const o=mkOpts(right,()=>{ const h2=pick([h,(h+1)%(D.h24?24:13)||1,randH(),randH()]); return D.time(h2,pick(MINS)); });
        return {h,m,opts:o.opts,a:o.a}; });
      game(box,{rounds, renderRound:(b,r,done)=>{ const dl=D.h24?`<div style="text-align:center;font-weight:800;color:var(--navy)">${r.h<12?'오전':'오후'} ${((r.h+11)%12)+1}:${String(r.m).padStart(2,'0')} <small class="muted">(${String(r.h).padStart(2,'0')}:${String(r.m).padStart(2,'0')})</small></div>`:'';
        b.innerHTML=`<div class="clock-wrap"><div>${clockSvg(r.h,r.m)}${dl}</div><div style="flex:1;min-width:240px" class="ck"></div></div>`;
        b.querySelector('.ck').appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.opts[r.a]); done(ok); },'opt',o=>es(o))); },
        onFinish:(s,t)=>{ submit({score:s,total:t}); box.innerHTML=finishCard(s,t); box.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 6. timetable (departure board) ---------- */
if(LW.timetable){ const D=LW.timetable;
W.timetable = {
  title: D.title,
  render(el,ch,submit){
    const start=()=>{
      const rows=shuffle(D.cities).slice(0,6).map((c,i)=>({c, h:7+i*2+Math.floor(Math.random()*2), m:pick([0,10,15,25,30,40,45,55]), and:1+Math.floor(Math.random()*12), st:pick(['ok','ok','ok','late','cancel'])}));
      const hhmm=r=>`${String(r.h).padStart(2,'0')}:${String(r.m).padStart(2,'0')}`;
      const qs=shuffle(rows).slice(0,5).map((r,i)=>{ const t=i%3;
        if(t===0){ const qq=D.qTime(r.c); const o=mkOpts(hhmm(r),()=>hhmm(pick(rows))); return {...qq, opts:o.opts, a:o.a, say:D.sayTime(r.c,hhmm(r),r.h,r.m)}; }
        if(t===1){ const qq=D.qPlat(r.c); const o=mkOpts(D.plat(r.and),()=>D.plat(1+Math.floor(Math.random()*12))); return {...qq, opts:o.opts, a:o.a, say:D.sayPlat(r.and)}; }
        const qq=D.qStat(r.c); const opts=[D.st.ok,D.st.late,D.st.cancel]; return {...qq, opts, a:opts.indexOf(D.st[r.st]), say:D.st[r.st]};
      });
      el.innerHTML=`<div class="board notranslate" translate="no"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><b>🚆 ${esc(D.board)}</b><span>${new Date().toLocaleDateString()}</span></div>
        <table><tr>${D.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr>${rows.sort((a,b)=>a.h*60+a.m-b.h*60-b.m).map(r=>`<tr><td>${hhmm(r)}</td><td>${esc(r.c)}</td><td>${r.and}</td><td class="st-${r.st}">${esc(D.st[r.st])}</td></tr>`).join('')}</table></div>
        <p class="muted" style="margin:0;font-size:13px">👁 Look For: ${D.look}</p><div class="tg"></div>`;
      const box=el.querySelector('.tg');
      game(box,{rounds:qs, renderRound:(b,r,done)=>{ b.innerHTML=`<div class="wg-q">${es(r.q)} <button class="icon-btn" data-p>🔊</button></div><p class="muted" style="margin:-6px 0 0">${esc(r.ko)}</p>`; b.querySelector('[data-p]').onclick=()=>Voice.say(r.q);
        b.appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.say); done(ok); },'opt',o=>es(o))); },
        onFinish:(s,t)=>{ submit({score:s,total:t}); box.innerHTML=finishCard(s,t)+'<p class="muted" style="text-align:center;font-size:13px">다시 하기를 누르면 새 안내판이 나와요.</p>'; box.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 7. map (directions) ---------- */
const PLACE_IC=[['🏛️','박물관'],['🏦','은행'],['💊','약국'],['🏨','호텔'],['⛪','성당·사원'],['🛒','시장'],['🚉','역'],['🍽️','식당'],['📮','우체국'],['🌳','공원'],['☕','카페'],['🏥','병원']];
if(LW.map){ const D=LW.map;
W.map = {
  title:'🧭 길 찾기 미션 — 안내를 따라가 도착지를 클릭',
  render(el,ch,submit){
    const N=5, start={x:2,y:4};
    const PL=PLACE_IC.map((p,i)=>[p[0], D.places[i], p[1]]);
    const build=()=>{
      const cells=[];
      const spots=shuffle(Array.from({length:N*N},(_,i)=>({x:i%N,y:Math.floor(i/N)})).filter(p=>!(p.x===start.x&&p.y===start.y)));
      const pls=shuffle(PL).slice(0,10); spots.slice(0,10).forEach((p,i)=>cells.push({...p,pl:pls[i]}));
      const tgt=pick(cells.filter(c=>c.y<start.y));
      const up=start.y-tgt.y, dx=tgt.x-start.x; const steps=[D.straight(up)];
      if(dx!==0){ steps.push(D.turn(dx<0)); steps.push(D.more(Math.abs(dx))); }
      steps.push(D.arrived);
      return {cells,tgt,steps};
    };
    const startGame=()=>{
      const rounds=Array.from({length:5},build);
      game(el,{intro:`<p class="muted" style="margin:0 0 6px;font-size:13px">⭐ = 지금 위치(<b class="notranslate">${esc(D.here)}</b>), 북쪽(위)을 보고 서 있어요. ${L.ko} 안내를 읽고 도착할 장소를 클릭하세요.</p>`, rounds, renderRound:(b,r,done)=>{
        const grid=[]; for(let y=0;y<N;y++) for(let x=0;x<N;x++){ grid.push({x,y,c:r.cells.find(c=>c.x===x&&c.y===y)}); }
        b.innerHTML=`<div style="display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start"><div class="town">${grid.map(g=> (g.x===start.x&&g.y===start.y)?`<div class="cell start"><span class="ic">⭐</span>${es(D.here)}</div>`: g.c?`<div class="cell" data-x="${g.x}" data-y="${g.y}"><span class="ic">${g.c.pl[0]}</span>${es(g.c.pl[1])}</div>`:`<div class="cell blank"></div>`).join('')}</div>
          <div class="instr" style="flex:1;min-width:230px"><b>📍 안내 (<span class="notranslate">${esc(D.instrTitle||'')}</span>)</b> <button class="icon-btn" data-p>🔊</button><ol>${r.steps.map(s=>`<li>${es(s)}</li>`).join('')}</ol>
          <div class="muted" style="font-size:12.5px;margin-top:8px">${(D.hints||[]).map(h=>`${es(h[0])} ${esc(h[1])}`).join(' · ')}</div></div></div>`;
        b.querySelector('[data-p]').onclick=()=>Voice.say(r.steps.join(' '));
        b.querySelector('.town').onclick=e=>{ const c=e.target.closest('.cell[data-x]'); if(!c||b._done) return; b._done=1; const ok=+c.dataset.x===r.tgt.x&&+c.dataset.y===r.tgt.y;
          c.classList.add(ok?'ok':'bad'); if(!ok) b.querySelector(`.cell[data-x="${r.tgt.x}"][data-y="${r.tgt.y}"]`).classList.add('ok'); Voice.say(r.tgt.pl[1]); done(ok); };
      }, onFinish:(s,t)=>{ submit({score:s,total:t}); el.innerHTML=finishCard(s,t); el.querySelector('[data-again]').onclick=startGame; }});
    }; startGame();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 8. price ---------- */
if(LW.price){ const D=LW.price;
W.price = {
  title:`🏷️ 가격 듣기 — ${D.titleQ||''}`,
  render(el,ch,submit){
    const start=()=>{
      const rounds=shuffle(D.items).slice(0,6).map(it=>({it, ...D.round(it)}));
      game(el,{intro:'<div class="wg-q">점원이 말하는 가격을 듣고 가격표를 고르세요 (6문제)</div>', rounds, renderRound:(b,r,done)=>{
        b.innerHTML=`<div class="wg-q"><span style="font-size:40px">${r.it[0]}</span> ${es(r.q)} <button class="btn small" data-p>🔊 점원 대답 듣기</button></div>`;
        const play=()=>Voice.say(r.line); b.querySelector('[data-p]').onclick=play; play();
        b.appendChild(optButtons(r.opts,r.a,ok=>{ const ex=document.createElement('div'); ex.className='explain'; ex.innerHTML=es(r.line); b.appendChild(ex); done(ok); },'price-tag',o=>esc(o))); },
        onFinish:(s,t)=>{ submit({score:s,total:t}); el.innerHTML=finishCard(s,t); el.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 9. feelings (shared mood + opinions) ---------- */
const FEEL_KO=[['😊','기뻐요'],['🤩','설레요'],['😴','피곤해요'],['😬','긴장돼요'],['😌','편안해요'],['🤔','헷갈려요'],['😋','배고파요'],['🥰','이 나라에 반했어요']];
const AG_KO=[['동의해요','#25897d'],['상황에 따라','#e3a03a'],['반대해요','#c8553d']];
if(LW.feelings){ const D=LW.feelings;
W.feelings = {
  title:'🌡️ 감정 온도계 & 의견 나누기',
  render(el,ch,submit){
    const draw=()=>{ const my=RT.my(ch.id,'w')||{op:[]};
      el.innerHTML=`<div class="wg-q">${es(D.q)} 오늘 기분은? ${D.note?`<small class="muted">${esc(D.note)}</small>`:''}</div>
        <div class="feel-grid">${D.feels.map((f,i)=>`<button class="feel ${my.f===i?'on':''}" data-f="${i}"><span class="e">${FEEL_KO[i][0]}</span>${es(f)}<br><small class="muted">${FEEL_KO[i][1]}</small></button>`).join('')}</div>
        <div class="wg-q" style="margin-top:6px">의견 말하기 — ${es(D.opinQ)}</div>
        ${D.opins.map((o,i)=>`<div class="card" style="padding:12px"><div><b>${es(o[0])}</b> <button class="icon-btn" data-say="${i}">🔊</button><br><small class="muted">${esc(o[1])}</small></div><div class="agree" style="margin-top:8px">${D.agree.map((a,j)=>`<button class="${(my.op||[])[i]===j?'on':''}" data-o="${i}" data-a="${j}">${es(a)} <small>${AG_KO[j][0]}</small></button>`).join('')}</div></div>`).join('')}`;
    };
    draw();
    el.onclick=e=>{ const f=e.target.closest('[data-f]'), o=e.target.closest('[data-o]'), s=e.target.closest('[data-say]'); const cur=RT.my(ch.id,'w')||{}; const my={...cur, op:[...(cur.op||[])]};
      if(s){ Voice.say(D.opins[+s.dataset.say][0]); return; }
      if(f){ my.f=+f.dataset.f; Voice.say(D.say?D.say(D.feels[my.f]):D.feels[my.f]); }
      else if(o){ my.op[+o.dataset.o]=+o.dataset.a; Voice.say(D.agree[+o.dataset.a]); } else return;
      const answered=(my.f!=null?1:0)+my.op.filter(x=>x!=null).length; my.score=answered; my.total=4; submit(my); draw(); };
  },
  live(ch){ const rs=RT.results(ch.id,'w'); const my=RT.my(ch.id,'w')||{};
    const fc=D.feels.map((f,i)=>({label:`${FEEL_KO[i][0]} ${FEEL_KO[i][1]}`, value:rs.filter(r=>r.f===i).length, mine:my.f===i})).filter(x=>x.value).sort((a,b)=>b.value-a.value);
    return `<h4 style="margin:0 0 8px">우리반 기분 분포 (${rs.filter(r=>r.f!=null).length}명)</h4>${bars(fc,{share:true,unit:'명',empty:'아직 응답이 없어요'})}
      <h4 style="margin:16px 0 8px">의견 분포</h4>${D.opins.map((o,i)=>{ const c=AG_KO.map((_,j)=>rs.filter(r=>(r.op||[])[i]===j).length); const t=c.reduce((a,b)=>a+b,0)||1;
        return `<div style="font-size:12.5px;margin-bottom:8px"><div style="margin-bottom:3px">${esc(o[1])}</div><div class="stack">${c.map((v,j)=>`<i style="width:${v/t*100}%;background:${AG_KO[j][1]}" title="${AG_KO[j][0]} ${v}명"></i>`).join('')}</div><div class="muted" style="font-size:11.5px">${AG_KO.map((a,j)=>`<span style="color:${a[1]}">■</span> ${a[0]} ${c[j]}`).join(' · ')}</div></div>`; }).join('')}`; }
};}

/* ---------- 10. weather ---------- */
const WEA=[['☀️','해가 나요',22],['🥵','더워요',36],['🥶','추워요',-2],['🌧️','비가 와요',14],['🌨️','눈이 와요',-3],['💨','바람이 불어요',12],['☁️','흐려요',16],['⛈️','폭풍우가 쳐요',19],['🌫️','안개가 꼈어요',9]];
if(LW.weather){ const D=LW.weather;
simpleGame('weather',`🌦️ 날씨 예보 읽기 — ${D.q}`,
  ()=>shuffle(WEA.map((w,i)=>[...w,D.items[i]])).slice(0,6).map((w,_,arr)=>{ const all=WEA.map((x,i)=>[...x,D.items[i]]); const opts=shuffle([w,...shuffle(all.filter(x=>x[0]!==w[0])).slice(0,3)]); return {w,opts,a:opts.indexOf(w), city:pick(D.cities)}; }),
  (b,r,done)=>{ b.innerHTML=`<div class="weather-card"><span class="w">${r.w[0]}</span><div><b class="notranslate">${esc(r.city)}</b><br><span style="font-size:28px;font-weight:800">${r.w[2]}°C</span><br><span class="muted">${es(D.q)}</span></div></div>`;
    b.appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.w[3].split(' / ')[0]); done(ok); },'opt',o=>`${es(o[3])}`)); });
}

/* ---------- 11. signs (Look For) ---------- */
const SIGN_ST=[['비상구','#1a8f4c','#fff','🏃'],['위험','#f2c230','#111','⚠️'],['출입 금지','#c8302c','#fff','⛔'],['응급실','#c8302c','#fff','🚑'],['경찰서','#1d3f8f','#fff','👮'],['화장실','#1d2a4b','#fff','🚻'],['금연','#fff','#c8302c','🚭'],['미세요','#eee','#111','👐'],['당기세요','#eee','#111','🤏'],['약국 (야간·당번)','#1a8f4c','#fff','✚'],['영업 종료','#444','#fff','🔒'],['영업 중','#25897d','#fff','🔓'],['분실물 센터','#7a4c93','#fff','🧳'],['안내소','#3f86bd','#fff','ℹ️']];
if(LW.signs){ const D=LW.signs; const SG=SIGN_ST.map((s,i)=>[D.items[i], ...s]);
simpleGame('signs','🪧 표지판 해독 — Look For',
  ()=>shuffle(SG).slice(0,8).map(s=>{ const opts=shuffle([s,...shuffle(SG.filter(x=>x!==s)).slice(0,3)]); return {s,opts,a:opts.indexOf(s)}; }),
  (b,r,done)=>{ const up = D.upper===false ? r.s[0] : r.s[0].toUpperCase();
    b.innerHTML=`<div class="wg-q">이 표지판의 뜻은?</div><div style="text-align:center;padding:10px"><span class="sign notranslate" translate="no" style="background:${r.s[2]};color:${r.s[3]};border:2px solid ${r.s[3]==='#c8302c'?'#c8302c':'rgba(0,0,0,.1)'}">${r.s[4]} ${esc(up)}</span></div>`;
    b.appendChild(optButtons(r.opts,r.a,ok=>{ Voice.say(r.s[0]); done(ok); },'opt',o=>esc(o[1]))); });
}

/* ---------- 12. body ---------- */
const BODY=[['머리','<circle class="zone" data-z="0" cx="100" cy="40" r="28"/>'],['목(목구멍)','<rect class="zone" data-z="1" x="88" y="70" width="24" height="16" rx="5"/>'],['가슴','<rect class="zone" data-z="2" x="68" y="90" width="64" height="40" rx="10"/>'],['배(위)','<rect class="zone" data-z="3" x="72" y="132" width="56" height="40" rx="10"/>'],['팔','<rect class="zone" data-z="4" x="36" y="92" width="26" height="80" rx="12"/><rect class="zone" data-z="4" x="138" y="92" width="26" height="80" rx="12"/>'],['손','<circle class="zone" data-z="5" cx="46" cy="188" r="13"/><circle class="zone" data-z="5" cx="154" cy="188" r="13"/>'],['다리','<rect class="zone" data-z="6" x="74" y="176" width="22" height="58" rx="10"/><rect class="zone" data-z="6" x="104" y="176" width="22" height="58" rx="10"/>'],['무릎','<circle class="zone" data-z="7" cx="85" cy="244" r="11"/><circle class="zone" data-z="7" cx="115" cy="244" r="11"/>'],['발','<ellipse class="zone" data-z="8" cx="82" cy="312" rx="16" ry="9"/><ellipse class="zone" data-z="8" cx="118" cy="312" rx="16" ry="9"/>'],['발목','<circle class="zone" data-z="9" cx="85" cy="296" r="8"/><circle class="zone" data-z="9" cx="115" cy="296" r="8"/>']];
const bodySvg=()=>`<svg class="body-svg" viewBox="0 0 200 330" width="210" role="img" aria-label="body"><g fill="#f3e3cf" stroke="#c9b293" stroke-width="2"><circle cx="100" cy="40" r="28"/><rect x="66" y="84" width="68" height="92" rx="18"/><rect x="36" y="90" width="26" height="86" rx="12"/><rect x="138" y="90" width="26" height="86" rx="12"/><rect x="74" y="172" width="22" height="130" rx="10"/><rect x="104" y="172" width="22" height="130" rx="10"/></g>${BODY.map(b=>b[1]).join('')}</svg>`;
if(LW.body){ const D=LW.body;
W.body = {
  title:`🩺 진료실 미션 — 어디가 아프세요? ${D.q||''}`,
  render(el,ch,submit){
    const start=()=>{
      const rounds=shuffle(D.parts.map((p,i)=>({i,word:p[0],line:p[1]}))).slice(0,6);
      game(el,{intro:'<div class="wg-q">환자의 말을 듣고 아픈 부위를 그림에서 클릭하세요 (6문제)</div>', rounds, renderRound:(box,r,done)=>{
        box.innerHTML=`<div class="body-wrap">${bodySvg()}<div style="flex:1;min-width:220px"><div class="bub npc"><span class="who">🧑 <span class="notranslate">${esc(D.patient)}</span></span>${es(r.line)} <button class="icon-btn" data-p>🔊</button></div><p class="muted" style="font-size:13px">💡 ${es(D.pattern)} = ~가 아파요</p><div class="fb"></div></div></div>`;
        box.querySelector('[data-p]').onclick=()=>Voice.say(r.line); Voice.say(r.line);
        box.querySelector('svg').onclick=e=>{ const z=e.target.closest('.zone'); if(!z||box._d) return; box._d=1; const zi=+z.dataset.z; const ok=zi===r.i;
          box.querySelectorAll(`.zone[data-z="${r.i}"]`).forEach(x=>x.classList.add('ok')); if(!ok) box.querySelectorAll(`.zone[data-z="${zi}"]`).forEach(x=>x.classList.add('bad'));
          box.querySelector('.fb').innerHTML=`<div class="explain">${ok?'✅':'❌'} ${es(r.word)} = ${BODY[r.i][0]}${ok?'':` <span class="muted">(누른 곳: ${es(D.parts[zi][0])} = ${BODY[zi][0]})</span>`}</div>`; done(ok); };
      }, onFinish:(s,t)=>{ submit({score:s,total:t}); el.innerHTML=finishCard(s,t); el.querySelector('[data-again]').onclick=start; }});
    }; start();
  },
  live: ch=>scoreLive(ch)
};}

/* ---------- 13. menu (order & shared popularity) ---------- */
if(LW.menu){ const D=LW.menu;
W.menu = {
  title:`🍽️ ${D.wtitle||'오늘의 메뉴 주문하기'}`,
  render(el,ch,submit){
    const sel={...((RT.my(ch.id,'w')||{}).o || {})};
    const draw=()=>{
      const order = D.courses.map((c,ci)=>sel[c.key]!=null ? D.order(ci, D.items[c.key][sel[c.key]][0]) : null).filter(Boolean);
      el.innerHTML=`<div class="grid g2"><div class="menu-card notranslate" translate="no"><h4>${esc(D.title)}</h4><div style="text-align:center;font-size:13px">${esc(D.sub)} · <b>${esc(D.priceLabel)}</b></div>
        ${D.courses.map(c=>`<div class="course">${esc(c.key)} <span style="letter-spacing:0;text-transform:none;opacity:.6">· ${esc(c.ko)}</span></div>${D.items[c.key].map((it,i)=>`<div class="menu-item ${sel[c.key]===i?'on':''}" data-k="${esc(c.key)}" data-i="${i}"><span>${esc(it[0])}</span><span class="dots"></span><small>${esc(it[1])}</small></div>`).join('')}`).join('')}</div>
        <div><div class="order-slip"><b>🧾 나의 주문</b><ol style="padding-left:18px">${order.map(o=>`<li>${es(o)}</li>`).join('')||'<li class="muted">왼쪽 메뉴에서 코스마다 하나씩 고르세요</li>'}</ol>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-say ${order.length?'':'disabled'}>🔊 주문 문장 듣기</button><button class="btn alt small" data-send ${Object.keys(sel).length===D.courses.length?'':'disabled'}>주문 완료 & 공유</button></div>
        <p class="muted" style="font-size:12.5px;margin:10px 0 0">${D.waiter.map(w=>`💬 ${es(w[0])} ${esc(w[1])}`).join('<br>')}</p></div></div></div>`;
      el.querySelector('.menu-card').onclick=e=>{ const it=e.target.closest('.menu-item'); if(!it) return; sel[it.dataset.k]=+it.dataset.i; Voice.say(D.items[it.dataset.k][+it.dataset.i][0]); draw(); };
      const sb=el.querySelector('[data-say]'); if(sb) sb.onclick=()=>Voice.say(order.join(' ')+' '+(D.thanks||''));
      const sd=el.querySelector('[data-send]'); if(sd) sd.onclick=()=>{ submit({o:{...sel}, score:1,total:1}); toast('주문이 공유됐어요 🍽️'); };
    }; draw();
  },
  live(ch){ const rs=RT.results(ch.id,'w').filter(r=>r.o); const my=(RT.my(ch.id,'w')||{}).o||{};
    return `<div class="kpis"><div class="kpi"><b>${rs.length}</b><span>주문 수</span></div><div class="kpi"><b class="notranslate">${esc(D.cur(rs.length*D.price))}</b><span>우리반 총 매출</span></div><div class="kpi"><b class="notranslate">${esc(D.priceLabel)}</b><span>1인 메뉴 가격</span></div></div>`+
      D.courses.map(c=>{ const items=D.items[c.key].map((it,i)=>({label:`<span class="notranslate">${esc(it[0])}</span>`, value:rs.filter(r=>r.o[c.key]===i).length, mine:my[c.key]===i})).sort((a,b)=>b.value-a.value);
        return `<h4 style="margin:14px 0 6px">${esc(c.ko)} <small class="muted notranslate">${esc(c.key)}</small></h4>${bars(items,{unit:'명',empty:'주문 대기 중'})}`; }).join(''); }
};}

})();
