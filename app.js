(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* nav */
const nav=$('#nav'),links=$('#navLinks'),menuBtn=$('#menuBtn');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>30),{passive:true});
menuBtn.addEventListener('click',()=>{const o=links.classList.toggle('open');menuBtn.setAttribute('aria-expanded',o)});
links.addEventListener('click',e=>{if(e.target.tagName==='A')links.classList.remove('open')});
$('#year').textContent=new Date().getFullYear();

if(document.getElementById('heroCanvas')){
/* hero: a contact network that passes an infection along as you scroll */
const hc=$('#heroCanvas'),hx=hc.getContext('2d'),heroEl=hc.parentElement;let W,H,pts=[],heroOn=true,running=false,pulses=[],t0=performance.now();
const LINK=125;
function sizeHero(){const d=Math.min(devicePixelRatio||1,2);W=hc.clientWidth;H=hc.clientHeight;hc.width=W*d;hc.height=H*d;hx.setTransform(d,0,0,d,0,0);
  const n=W<700?42:Math.min(95,Math.round(W*H/15000));pts=[];pulses=[];
  for(let i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.16,vy:(Math.random()-.5)*.16,inf:0,glow:0});
  let s=0,best=1e9;pts.forEach((p,i)=>{const dd=Math.hypot(p.x-W*.72,p.y-H*.3);if(dd<best){best=dd;s=i}});pts[s].inf=1;pts[s].glow=1;t0=performance.now();
  if(reduce){const k=Math.round(n*.3);for(let r=0;r<k;r++)spread(true)}}
function infectedCount(){let c=0;for(const p of pts)if(p.inf)c++;return c}
function spread(instant){const cand=[];
  for(let i=0;i<pts.length;i++){if(!pts[i].inf)continue;for(let j=0;j<pts.length;j++){if(pts[j].inf||pts[j].pending)continue;if(Math.hypot(pts[i].x-pts[j].x,pts[i].y-pts[j].y)<LINK)cand.push([i,j])}}
  if(!cand.length){const s=pts.filter(p=>!p.inf);if(s.length){const p=s[Math.floor(Math.random()*s.length)];p.inf=1;p.glow=1}return}
  const [i,j]=cand[Math.floor(Math.random()*cand.length)];
  if(instant){pts[j].inf=1}else{pts[j].pending=1;pulses.push({a:i,b:j,t:0})}}
function target(){const n=pts.length,rect=heroEl.getBoundingClientRect();
  const sp=Math.min(1,Math.max(0,-rect.top/(rect.height*.75)));
  const drift=Math.min(.1,(performance.now()-t0)/1000/25);
  return Math.max(1,Math.round(n*Math.max(drift,sp*.85)))}
function drawHero(){hx.clearRect(0,0,W,H);
  if(!reduce){const inProgress=pulses.length;if(infectedCount()+inProgress<target()&&inProgress<4)spread(false)}
  for(let i=0;i<pts.length;i++){const a=pts[i];
    if(!reduce){a.x+=a.vx;a.y+=a.vy;if(a.x<0||a.x>W)a.vx*=-1;if(a.y<0||a.y>H)a.vy*=-1}
    for(let j=i+1;j<pts.length;j++){const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<LINK){const f=1-d/LINK;
      hx.strokeStyle=(a.inf&&b.inf)?`rgba(201,139,127,${.34*f})`:`rgba(115,84,81,${.2*f})`;hx.lineWidth=1;hx.beginPath();hx.moveTo(a.x,a.y);hx.lineTo(b.x,b.y);hx.stroke()}}}
  pulses=pulses.filter(q=>{q.t+=reduce?1:.018;const a=pts[q.a],b=pts[q.b],x=a.x+(b.x-a.x)*Math.min(q.t,1),y=a.y+(b.y-a.y)*Math.min(q.t,1);
    hx.strokeStyle='rgba(211,154,140,.55)';hx.lineWidth=1.3;hx.beginPath();hx.moveTo(a.x,a.y);hx.lineTo(x,y);hx.stroke();
    hx.fillStyle='#e0ab9e';hx.beginPath();hx.arc(x,y,2.2,0,7);hx.fill();
    if(q.t>=1){b.inf=1;b.pending=0;b.glow=1;return false}return true});
  for(const a of pts){
    if(a.glow>0){hx.fillStyle=`rgba(211,154,140,${.28*a.glow})`;hx.beginPath();hx.arc(a.x,a.y,3+10*(1-a.glow),0,7);hx.fill();a.glow=Math.max(0,a.glow-.012)}
    hx.fillStyle=a.inf?'#d39a8c':'rgba(115,84,81,.65)';hx.beginPath();hx.arc(a.x,a.y,a.inf?2.6:1.8,0,7);hx.fill()}
  if(heroOn&&!reduce)requestAnimationFrame(drawHero);else running=false}
function startHero(){if(!running){running=true;requestAnimationFrame(drawHero)}}
sizeHero();startHero();
new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;if(heroOn)startHero()}).observe(hc);
let rt,lw=innerWidth;addEventListener('resize',()=>{if(Math.abs(innerWidth-lw)<40)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(()=>{sizeHero();startHero()},150)});

}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
$$('.section .wrap').forEach(el=>{el.classList.add('reveal');io.observe(el)});

if(document.getElementById('timeline')){
/* timeline */
const TL=[
 {edu:1,t:'MS, Epidemiology',o:'New York University, School of Global Public Health',d:'2026 – 2028 (expected)',s:'GPA 4.0/4.0. Merit Scholarship (2026–2028) and Practice Stipend Award (2026).'},
 {t:'Tutor, Mathematics and Science',o:'NYU Metro Center, Liberty Partnerships Program',d:'Apr 2026 – present',s:'Individualized math instruction and mentoring at Harvey Milk High School.',m:'Also worked at the NYU Courant Institute math help desk (May – Sep 2026).'},
 {t:'Research Specialist B',o:'University of Pennsylvania, Perelman School of Medicine',d:'Apr 2023 – May 2025',s:'Lab research on how pulmonary fibrosis progresses, in Dr. Katzen\'s lab.',m:'Ran qRT-PCR, genotyping and DNA/RNA isolation and quantification, analyzed results in R, and managed lab ordering and collaborator communication. Co-author on papers in Nature Communications and Cell Reports; two posters in 2024.'},
 {t:'Associate Scientist',o:'WuXi AppTec, Plainsboro, NJ',d:'Oct 2022 – Apr 2023',s:'Developed and validated neutralizing antibody and anti-drug antibody assays for the JYNNEOS mpox vaccine FDA approval project with Pfizer.',m:'Ran PCR, RT-PCR, ddPCR, NGS, pharmacokinetic and cell-based assays; analyzed ADA data in Watson LIMS and helped resolve QC/QA findings.'},
 {edu:1,t:'BS, Biology',o:'Rutgers University',d:'2019 – May 2022',s:'GPA 3.57/4.0. Dean\'s Merit Scholarship (2019–2022), International Student Merit Scholarship, Dean\'s List (2020).',m:'Worked as an IT support specialist at the Rutgers University Library (2019 – 2022) and tutored K-12 students at Leap Academy, Camden, NJ (2021).'},
 {t:'Research Fellow, Euro-Scholars Exchange Program',o:'KU Leuven, Belgium',d:'Feb – Aug 2020',s:'My first undergraduate research project, with Dr. Pascal Borry: a survey of Flemish secondary school students\' attitudes toward organ transplantation, xenotransplantation and chimeras. I designed the survey, analyzed responses in R and Excel, and presented the findings.',m:'Published in Xenotransplantation (2021).'}];
$('#timeline').innerHTML=TL.map((x,i)=>`<div class="tl-item${x.edu?' edu':''}"><div class="tl-head"><h3>${x.t}</h3><span class="tl-date">${x.d}</span></div><div class="tl-org">${x.o}</div><p>${x.s}</p>${x.m?`<p class="tl-detail">${x.m}</p><button class="tl-more" aria-expanded="false">More</button>`:''}</div>`).join('');
$('#timeline').addEventListener('click',e=>{const b=e.target.closest('.tl-more');if(!b)return;const it=b.parentElement,o=it.classList.toggle('open');b.textContent=o?'Less':'More';b.setAttribute('aria-expanded',o)});

}
if(document.getElementById('sirCanvas')){
/* SIR model */
const N=763,DATA=[3,8,26,76,225,298,258,233,189,128,68,29,14,4];
const sc=$('#sirCanvas'),sx=sc.getContext('2d'),r0=$('#r0'),dur=$('#dur'),imm=$('#imm');let I0=0.552;
function simulate(R0,D,f,i0){const g=1/D,b=R0*g,dt=0.05;let S=Math.max(0,N*(1-f)-i0),I=i0,t=0,peak=I,peakT=0;const out=[{t:0,S,I,R:N-S-I}];
  const der=(S,I)=>[-b*S*I/N,b*S*I/N-g*I];
  while(t<160){const k1=der(S,I),k2=der(S+dt/2*k1[0],I+dt/2*k1[1]),k3=der(S+dt/2*k2[0],I+dt/2*k2[1]),k4=der(S+dt*k3[0],I+dt*k3[1]);
    S+=dt/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);I+=dt/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1]);t+=dt;
    if(I>peak){peak=I;peakT=t}
    if(Math.abs(t-Math.round(t))<dt/2)out.push({t:Math.round(t),S,I,R:N-S-I});
    if(t>20&&I<0.3&&t>peakT+5)break}
  return{out,peak,peakT,total:N-S-N*f}}
function drawSIR(){const R0=+r0.value,D=+dur.value,f=+imm.value/100;
  $('#r0v').textContent=R0.toFixed(2).replace(/0$/,'');$('#dv').textContent=D.toFixed(1);$('#immv').textContent=Math.round(f*100);
  const res=simulate(R0,D,f,I0);
  const w=sc.clientWidth,h=sc.clientHeight,dp=Math.min(devicePixelRatio||1,2);sc.width=w*dp;sc.height=h*dp;sx.setTransform(dp,0,0,dp,0,0);
  const pad={l:40,r:10,t:10,b:28},pw=w-pad.l-pad.r,ph=h-pad.t-pad.b;
  let days=Math.max(14,res.out[res.out.length-1].t);days=Math.min(160,Math.ceil(days/5)*5);
  const X=t=>pad.l+t/days*pw,Y=v=>pad.t+ph-v/N*ph;
  sx.clearRect(0,0,w,h);sx.font='12px Jost,sans-serif';sx.fillStyle='#8c736d';sx.strokeStyle='#36241f';sx.lineWidth=1;
  for(let v=0;v<=N;v+=200){sx.beginPath();sx.moveTo(pad.l,Y(v));sx.lineTo(w-pad.r,Y(v));sx.stroke();sx.fillText(v,4,Y(v)+4)}
  const step=days<=30?5:days<=80?10:20;for(let t=0;t<=days;t+=step)sx.fillText(t,X(t)-4,h-8);
  sx.textAlign='right';sx.fillText('days',w-pad.r,h-8);sx.textAlign='left';
  const line=(k,c,lw)=>{sx.strokeStyle=c;sx.lineWidth=lw;sx.beginPath();res.out.forEach((p,i)=>i?sx.lineTo(X(p.t),Y(p[k])):sx.moveTo(X(p.t),Y(p[k])));sx.stroke()};
  sx.fillStyle='rgba(166,135,124,.14)';sx.beginPath();sx.moveTo(X(0),Y(0));res.out.forEach(p=>sx.lineTo(X(p.t),Y(p.I)));sx.lineTo(X(res.out[res.out.length-1].t),Y(0));sx.fill();
  line('S','#735451',1.6);line('R','#4e3633',1.6);line('I','#a6877c',2.4);
  sx.fillStyle='#ede0cc';DATA.forEach((v,i)=>{sx.beginPath();sx.arc(X(i+1),Y(v),3.2,0,7);sx.fill()});
  const eff=R0*(1-f),herd=1-1/R0;
  $('#outPeak').textContent=Math.round(res.peak);
  $('#outDay').textContent=res.peakT<0.5?'Day 0':'Day '+Math.round(res.peakT);
  $('#outTotal').textContent=Math.round(res.total)+' ('+Math.round(res.total/N*100)+'%)';
  $('#outHerd').textContent=R0<=1?'Not reached':Math.round(herd*100)+'% immune';
  $('#verdict').textContent=eff<1?'Effective reproduction number below 1: the outbreak does not take off.':'Effective reproduction number '+eff.toFixed(2)+': the outbreak grows until enough people are immune.'}
[r0,dur,imm].forEach(el=>el.addEventListener('input',()=>{I0=1;drawSIR()}));
$('#btnReal').addEventListener('click',()=>{r0.value=3.93;dur.value=2.2;imm.value=0;I0=0.552;drawSIR()});
$('#btnHerd').addEventListener('click',()=>{const R0=+r0.value;imm.value=R0<=1?0:Math.min(95,Math.ceil((1-1/R0)*100)+1);I0=1;drawSIR()});
drawSIR();
let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(drawSIR,150)});

}
if(document.getElementById('seasonBars')){
/* NYC seasons */
const SEASONS={'2023-24':[['Influenza',4.66,'Dec 30, 2023'],['COVID-19',2.70,'Dec 30, 2023'],['RSV',0.54,'Dec 2, 2023']],
 '2024-25':[['Influenza',6.39,'Jan 25, 2025'],['COVID-19',0.85,'Mar 22, 2025'],['RSV',0.56,'Dec 7, 2024']],
 '2025-26':[['Influenza',8.86,'Dec 20, 2025'],['COVID-19',0.63,'Sep 6, 2025'],['RSV',0.39,'Feb 21, 2026']]};
const NOTES={'2023-24':'COVID-19 and influenza peaked in the same week.','2024-25':'Influenza dominated; COVID-19 stayed low through the season.','2025-26':'The highest influenza peak of the three seasons, in a December week.'};
const COLS={'Influenza':'#a6877c','COVID-19':'#735451','RSV':'#5a1a16'};
$('#seasonTabs').innerHTML=Object.keys(SEASONS).map(s=>`<button class="tab" data-s="${s}">${s}</button>`).join('');
$('#seasonBars').innerHTML=Object.keys(COLS).map(v=>`<div class="bar-row"><span>${v}</span><div class="bar-track"><div class="bar-fill" data-v="${v}" style="width:0;background:${COLS[v]}"></div></div><span class="bar-val" data-val="${v}"></span></div>`).join('');
function showSeason(s){$$('.tab').forEach(t=>t.classList.toggle('on',t.dataset.s===s));
  SEASONS[s].forEach(([v,p,d])=>{$(`[data-v="${v}"]`).style.width=(p/9*100)+'%';$(`[data-val="${v}"]`).innerHTML=`<b>${p.toFixed(1)}%</b> · week of ${d}`});
  $('#seasonNote').textContent=NOTES[s]}
$('#seasonTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)showSeason(b.dataset.s)});
const nio=new IntersectionObserver(es=>{if(es[0].isIntersecting){showSeason('2025-26');nio.disconnect()}},{threshold:.3});nio.observe($('#seasonBars'));

}
if(document.getElementById('cards')){
/* projects */
const E='https://github.com/rachnadherwani/Epidemiology/tree/main/',B='https://github.com/rachnadherwani/Biostatistics-Projects/tree/main/';
const P=[
 {l:'Python',t:'NYC respiratory virus surveillance',img:'img/nyc.png',f:'Influenza reached 8.9% of NYC emergency department visits in December 2025, the highest peak of three seasons.',d:'COVID-19, influenza and RSV in NYC Health Department data, 2023 to 2026, with data quality checks.',u:E+'nyc-respiratory-virus-surveillance'},
 {l:'Python',t:'SIR model of a boarding school influenza outbreak',img:'img/sir.png',f:'R0 3.93 (95% CI 3.66 to 4.31); herd immunity threshold 75%.',d:'ODE model fitting with bootstrap confidence intervals and prior-immunity scenarios.',u:E+'sir-model-boarding-school-flu'},
 {l:'Python',t:'Oswego church supper outbreak',img:'img/oswego.png',f:'Vanilla ice cream identified as the vehicle (RR 5.6, 95% CI 1.9 to 16.0).',d:'Epidemic curve, incubation period, food-specific attack rates and risk ratios.',u:E+'oswego-outbreak-investigation'},
 {l:'NetLogo',t:'NYC borough commuting epidemic',f:'How daily commuting into Manhattan shapes which boroughs are hit hardest.',d:'Agent-based SEIR model built on 2020 Census borough populations.',u:E+'netlogo-nyc-borough-commuting-epidemic'},
 {l:'NetLogo',t:'Philadelphia 1918 influenza',f:'The effect of the 1918 Liberty Loan parade and the timing of city closures.',d:'Agent-based SEIRD model of the 1918 pandemic in Philadelphia.',u:E+'netlogo-philadelphia-1918-influenza'},
 {l:'R',t:'Alcohol, tobacco and esophageal cancer',img:'img/esoph.png',f:'Strong dose-response: OR 36.7 for 120+ g/day of alcohol vs 0-39 g/day.',d:'Case-control analysis with age confounding, trend tests and Mantel-Haenszel methods.',u:B+'case-control-esophageal-cancer'},
 {l:'R',t:'Survival in advanced lung cancer',img:'img/survival.png',f:'Adjusted hazard ratio for women vs men: 0.55 (95% CI 0.39 to 0.78).',d:'Kaplan-Meier curves, log-rank test and Cox proportional hazards model with diagnostics, 228 patients.',u:B+'survival-analysis-lung-cancer'}];
$('#cards').innerHTML=P.map(p=>`<a class="card" data-l="${p.l}" href="${p.u}" target="_blank" rel="noopener">${p.img?`<img src="${p.img}" alt="Figure from ${p.t}" loading="lazy">`:`<div class="ph">Agent-based model</div>`}<div class="cbody"><span class="lang">${p.l}</span><h3>${p.t}</h3><p class="finding">${p.f}</p><p>${p.d}</p><span class="go">View on GitHub</span></div></a>`).join('');
$('#filters').addEventListener('click',e=>{const b=e.target.closest('.filter');if(!b)return;$$('.filter').forEach(x=>x.classList.toggle('on',x===b));
  $$('.card').forEach(c=>c.style.display=(b.dataset.f==='all'||c.dataset.l===b.dataset.f)?'':'none')});
}
/* active nav + back to top */
const tt=$('#toTop');addEventListener('scroll',()=>tt.classList.toggle('show',scrollY>500),{passive:true});

/* spread tool */
if(document.getElementById('spreadCanvas')){
const cv=$('#spreadCanvas'),cx=cv.getContext('2d'),COLS=30,ROWS=18,REC=4;
const pS=$('#spP'),pV=$('#spV');let G=[],T=[],day=0,ever=0,timer=null;
function build(){const v=+pV.value/100;G=[];T=[];for(let i=0;i<COLS*ROWS;i++){G.push(Math.random()<v?3:0);T.push(0)}day=0;ever=0;stop();draw();stats();$('#spMsg').textContent='Click a dot, or press Start outbreak.'}
function stop(){if(timer){clearInterval(timer);timer=null}}
function cell(){const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(w*d)){cv.width=w*d;cv.height=h*d}cx.setTransform(d,0,0,d,0,0);return{w,h,cw:w/COLS,ch:h/ROWS}}
function draw(){const {w,h,cw,ch}=cell();cx.clearRect(0,0,w,h);const r=Math.min(cw,ch)*.3;
  for(let i=0;i<G.length;i++){const x=(i%COLS+.5)*cw,y=(Math.floor(i/COLS)+.5)*ch;cx.beginPath();cx.arc(x,y,G[i]===1?r*1.25:r,0,7);
    if(G[i]===3){cx.strokeStyle='#a6877c';cx.lineWidth=1.4;cx.stroke()}else{cx.fillStyle=['#735451','#e3c9bf','#3a2724'][G[i]];cx.fill()}}}
function stats(){const now=G.filter(x=>x===1).length;$('#spDay').textContent=day;$('#spNow').textContent=now;$('#spTotal').textContent=ever+' ('+Math.round(ever/G.length*100)+'%)';return now}
function infect(i){if(G[i]===0){G[i]=1;T[i]=0;ever++}}
function step(){const p=+pS.value/100,n=G.slice();
  for(let i=0;i<G.length;i++){if(G[i]!==1)continue;const c=i%COLS,r=Math.floor(i/COLS);
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const cc=c+dx,rr=r+dy;if(cc<0||rr<0||cc>=COLS||rr>=ROWS)continue;const j=rr*COLS+cc;
      if(G[j]===0&&n[j]===0&&Math.random()<p){n[j]=1;T[j]=0;ever++}}
    T[i]++;if(T[i]>=REC)n[i]=2}
  G=n;day++;draw();if(stats()===0){stop();const pct=Math.round(ever/G.length*100);
    $('#spMsg').textContent=pct<10?'The outbreak died out early, reaching '+pct+'% of people.':'The outbreak lasted '+day+' days and reached '+pct+'% of people.'}}
function run(i){if(timer)return;if(G.some(x=>x===2))build();if(i==null){const free=G.map((x,k)=>x===0?k:-1).filter(k=>k>=0);if(!free.length)return;i=free.reduce((a,k)=>Math.abs(k-(ROWS/2|0)*COLS-COLS/2)<Math.abs(a-(ROWS/2|0)*COLS-COLS/2)?k:a,free[0])}
  if(G[i]!==0)return;infect(i);draw();stats();$('#spMsg').textContent='Spreading…';timer=setInterval(step,reduce?400:260)}
cv.addEventListener('click',e=>{const b=cv.getBoundingClientRect(),c=Math.floor((e.clientX-b.left)/b.width*COLS),r=Math.floor((e.clientY-b.top)/b.height*ROWS);run(r*COLS+c)});
$('#spStart').addEventListener('click',()=>run());
$('#spReset').addEventListener('click',build);
pS.addEventListener('input',()=>$('#spPv').textContent=pS.value);
pV.addEventListener('input',()=>{$('#spVv').textContent=pV.value;build()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(draw,150)});
build();
}
})();

/* home: typing line and facts */
const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
(function(){
const el=document.getElementById('typed');
if(el){const words=['epidemiology student','outbreak investigations','survival analysis in R','SIR and agent-based models','surveys and population data'];
  if(!reduce){let w=0,i=words[0].length,del=true;
    const tick=()=>{const cur=words[w];
      if(del){i--;el.textContent=cur.slice(0,i);if(i<=0){del=false;w=(w+1)%words.length}setTimeout(tick,i<=0?350:40)}
      else{const nx=words[w];i++;el.textContent=nx.slice(0,i);if(i>=nx.length){del=true;setTimeout(tick,2200)}else setTimeout(tick,75)}};
    setTimeout(tick,2600)}}
const ft=document.getElementById('factText');
if(ft){const facts=[
 'My first research project asked secondary school students in Flanders how they felt about organ transplants from animals.',
 'In my SIR model of a boarding school flu outbreak, each case infected about 3.9 others at the start (R0 3.93).',
 'In NYC emergency departments, influenza peaked at 8.9% of visits in December 2025, the highest of the three seasons I analyzed.',
 'One of my NetLogo models replays Philadelphia\u2019s 1918 Liberty Loan parade to test how timing of city closures changed the epidemic.',
 'In the classic Oswego church supper outbreak, the vanilla ice cream was the culprit (risk ratio 5.6).',
 'I have done research in two countries: the United States and Belgium.',
 'I traveled far from home to study biology in the United States, and stayed for population health.'];
 let k=0;const n=document.getElementById('factN');document.getElementById('factT').textContent=facts.length;
 const show=d=>{k=(k+d+facts.length)%facts.length;ft.style.opacity=0;setTimeout(()=>{ft.textContent=facts[k];n.textContent=k+1;ft.style.opacity=1},reduce?0:200)};
 document.getElementById('factPrev').addEventListener('click',()=>show(-1));
 document.getElementById('factNext').addEventListener('click',()=>show(1));}
})();

/* click anywhere: a small significance stamp */
(function(){
const msgs=['p < 0.05 · significant','p < 0.05 · significant','95% CI excludes 1','R\u2080 > 1','n = n + 1'];let m=0,last=0;
document.addEventListener('click',e=>{
  const now=Date.now();if(now-last<250)return;last=now;
  if(e.target.closest('input,select,textarea,#spreadCanvas,#sirCanvas'))return;
  const s=document.createElement('span');s.className='pstamp';s.setAttribute('aria-hidden','true');
  s.textContent=msgs[m++%msgs.length];s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
  document.body.appendChild(s);const hw=s.offsetWidth/2+8;s.style.left=Math.min(Math.max(e.clientX,hw),innerWidth-hw)+'px';setTimeout(()=>s.remove(),1300)});
})();
