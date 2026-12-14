'use strict';
const $ = selector => document.querySelector(selector);
let english = false;
try { english = localStorage.getItem('knu-omics-lang') === 'en'; } catch {}
const t = (ko, en) => english ? en : ko;
const tx = translations => t(...translations);
const escapeText = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const icons = {
  arrow:'<path d="M3 12h18m-7-7 7 7-7 7"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="M12 3v18m-7-7 7 7 7-7"/>',
  external:'<path d="M5 19 19 5M6 5h13v13"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>',
  menu:'<path d="M1 5h22M1 12h22M1 19h22"/>',
  close:'<path d="m4 4 16 16m0-16L4 20"/>',
  plus:'<path d="M2 12h20M12 2v20"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3.5v17l14-8.5z"/>',
  pause:'<path d="M8 4v16m8-16v16" stroke-width="3.5"/>',
  search:'<circle cx="10.3" cy="10.3" r="7.2"/><path d="m16 16 5.5 5.5"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>'
};
const icon = name => `<svg class="i i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const ext = (url,label,cls='') => `<a href="${escapeText(url)}" class="${cls}" rel="noopener noreferrer" target="_blank">${label} ${icon('external')}</a>`;
const sections = {
  about: ['연구소 소개','About'],
  people: ['구성원','People'],
  research: ['연구 분야','Research'],
  publications: ['연구 성과','Publications'],
  news: ['소식과 행사','News & Events'],
  contact: ['협력 문의','Contact']
};
const nameFor = member => english && member.en ? member.en : member.name;
const members = [...faculty].sort((a,b)=>a.name.localeCompare(b.name,'ko'));

const shortName = () => t('경북대학교 임상오믹스연구소','Clinical Omics Center');
const eyebrow = line => `<div class="kicker">${line}</div>`;
const nav = active => Object.entries(sections).map(([id,title])=>`<a href="#${id}" ${id===active?'aria-current="page"':''}>${tx(title)}</a>`).join('');
function frame(active) {
  document.documentElement.lang=t('ko','en');
  document.title=(sections[active]?tx(sections[active])+' | ':'')+shortName()+' | '+t('Clinical Omics Center','Kyungpook National University');
  $('.skip').textContent=t('본문 바로가기','Skip to content');
  $('#header').innerHTML=`<div class="wide header-in">
    <a class="brand" href="#home"><img src="assets/knu.jpg" alt="" width="49" height="48"><span><b>${shortName()}</b><small>${t('Clinical Omics Center, Kyungpook National University','Kyungpook National University')}</small></span></a>
    <nav aria-label="${t('주 메뉴','Main navigation')}">${nav(active)}</nav>
    <div class="utilities">
      <button class="lang" aria-label="${t('English','한국어')}">${icon('globe')}${t('ENG','KOR')}</button>
      <button class="bars" aria-label="${t('전체 메뉴 열기','Open menu')}" aria-haspopup="dialog" aria-controls="menu">${icon('menu')}</button>
    </div>
  </div>`;
  const menu=$('#menu');
  menu.innerHTML=`<div class="drawer-head"><strong id="menu-title">${t('전체 메뉴','Menu')}</strong><button aria-label="${t('메뉴 닫기','Close menu')}" autofocus>${icon('close')}</button></div><nav>${nav(active)}</nav>
  <div class="otherlinks">${ext(center.knu,t('경북대학교','KNU'))}${ext(center.medicine,t('의과대학','School of Medicine'))}</div>`;
  $('.bars').onclick=()=>menu.showModal();
  menu.onclick=e=>{if(e.target.closest('a,button')||e.clientX<menu.getBoundingClientRect().left)menu.close()};
  $('.lang').onclick=()=>{
    english=!english;
    try{localStorage.setItem('knu-omics-lang',t('ko','en'))}catch{}
    render();
    $('.lang').focus({preventScroll:true});
  };
  $('#footer').innerHTML=`<div class="wrap">
    <div class="footline"><a href="#home" class="foot-name">${shortName()}</a>
      <div class="otherlinks">${ext(center.knu,t('경북대학교','KNU'))}${ext(center.medicine,t('의과대학','School of Medicine'))}
      <button class="top" aria-label="${t('맨 위로','Back to top')}">${icon('down')}</button></div>
    </div>
    <div class="footline foot-copy"><a href="mailto:${center.email}">${center.email}</a><span>© 2026 Clinical Omics Center, Kyungpook National University</span></div>
  </div>`;
  $('.top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
const more = (url,text=t('전체보기','View all')) => `<a class="more" href="#${url}">${text} ${icon('plus')}</a>`;
function sectionHead(key,tag,heading) {
  return `<div class="section-head"><div>${eyebrow(tag)}<h2>${heading}</h2></div>${more(key)}</div>`;
}
const fieldCards=()=>fields.map(f=>`<a href="#research/${f.id}" class="field-card">
    <img alt="" src="assets/${f.img}.webp" width="1672" height="941">
    <div><span>${t(f.name[1],f.name[0])}</span><h3>${tx(f.name)}</h3></div>
    ${icon('external')}
  </a>`).join('');
const slideData = [
  { img:'hero',top:'Clinical Omics Center', title:['임상오믹스연구소','Clinical Omics Center'],
    text:['임상 데이터와 오믹스 연구를 연결해 질병의 조기 진단과 예측에 도전합니다.', 'We connect clinical data and omics research to study how to detect and predict disease earlier.'],
    nav:'about'},
  { img:'lab',top:'Research Areas', title:['분자에서 임상으로','From molecules to medicine'],
    text:['혈액과 소변 속 분자의 변화를 분석해 질병의 단서를 찾습니다.', 'We study molecular changes in blood and urine for clues to disease.'],nav:'research'},
  { img:'ai',top:'Publications', title:['데이터로 읽는 질병','Clinical data in focus'],
    text:['다중오믹스와 의료영상, 인공지능 분야의 연구 논문을 소개합니다.', 'Explore our publications in multi-omics, medical imaging and artificial intelligence.'],nav:'publications'}
];
let slide=0, timer;
function showSlide() {
  const item=slideData[slide];
  const first=!slide;
  const label=first?t('연구소 소개','About us'):tx(sections[item.nav]);
  $('#slide').innerHTML=`<div class="hero-copy">
    <div class="hero-kicker">${first && english?'Kyungpook National University':item.top}</div>
    <h1>${first && !english?'<span>경북대학교</span>':''}${tx(item.title)}</h1>
    <p>${tx(item.text)}</p>
    <a class="hero-link" href="#${item.nav}">${label}${icon('arrow')}</a>
  </div>`;
  $('.hero').dataset.slide=slide;
  $('#position').textContent='0'+(slide+1);
  $('.track span').style.transform='translateX('+(slide*100)+'%)';
}
function playback(run) {
  clearInterval(timer);
  timer=run ? setInterval(()=>changeSlide(1),7500) : undefined;
  const btn=$('#play');
  if(btn) {
    btn.innerHTML=icon(run?'pause':'play');
    btn.setAttribute('aria-label',run?t('자동 재생 정지','Pause slideshow'):t('자동 재생','Play slideshow'));
  }
}
function changeSlide(dir) {
  slide=(slide+dir+slideData.length)%slideData.length;
  showSlide();
}
function home() {
  $('#main').innerHTML=`
  <section class="hero" aria-label="${t('연구소 주요 내용','Center highlights')}" aria-roledescription="${t('슬라이드','carousel')}">
    ${slideData.map((s,i)=>`<img src="assets/${s.img}.webp" alt="" class="slide-img image-${i}" fetchpriority="${i?'low':'high'}">`).join('')}
    <div class="wrap hero-in">
      <div id="slide" aria-live="polite"></div>
      <div class="slide-nav">
        <div class="progress"><b id="position">01</b><div class="track"><span></span></div><span>03</span></div>
        <button id="prev" aria-label="${t('이전 슬라이드','Previous slide')}">${icon('chevron')}</button>
        <button id="play"></button>
        <button id="next" aria-label="${t('다음 슬라이드','Next slide')}">${icon('chevron')}</button>
      </div>
      <button class="scroll" aria-label="${t('연구 분야로 스크롤','Scroll to research areas')}">SCROLL ${icon('down')}</button>
    </div>
  </section>
  <section class="wrap home-section" id="areas">
    ${sectionHead('research',t('Research Areas','Research'),t('주요 연구 분야','Research areas'))}
    <div class="card-grid">${fieldCards()}</div>
  </section>
  <div class="updates"><div class="wrap split">
    <section>${sectionHead('publications',t('Publications','Publications'),t('대표 논문','Selected papers'))}
      ${[papers[0],papers[1],papers[5]].map(p=>ext('https://pubmed.ncbi.nlm.nih.gov/'+p[6]+'/',`<div><span>${p[2]} &nbsp; / &nbsp; ${p[0]}</span><h3>${p[4]}</h3></div>`,'feature-row')).join('')}
    </section>
    <section>${sectionHead('news',t('News & Events','News & Events'),t('소식과 행사','Center news'))}
    ${news.slice(0,3).map(n=>`<a class="feature-row" href="#news/${n.id}"><div><span>${tx(n.type)} &nbsp; / &nbsp; ${n.date}</span><h3>${tx(n.title)}</h3></div>${icon('arrow')}</a>`).join('')}
    </section>
  </div></div>
  <div class="wrap home-contact"><h2>${t('공동연구에 관심이 있으신가요?', 'Interested in working with us?')}</h2>
    <a class="cta" href="#contact">${t('협력 문의','Contact us')} ${icon('arrow')}</a></div>`;
  showSlide(); playback(false);
  $('#prev').onclick=()=>{playback(false);changeSlide(-1)};
  $('#next').onclick=()=>{playback(false);changeSlide(1)};
  $('#play').onclick=()=>playback(!timer);
  $('.scroll').onclick=()=>$('#areas').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  let start;
  $('.hero').addEventListener('touchstart',e=>{start=e.touches[0].clientX},{passive:true});
  $('.hero').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65){playback(false);changeSlide(dx>0?-1:1)}});
}
function page(key,content) {
  const heading=tx(sections[key]);
  $('#main').innerHTML=`<div class="mast mast-${key}"><div class="wrap">
    <div class="crumbs"><a href="#home">${t('홈','Home')}</a> ${icon('chevron')} ${heading}</div>
    <h1>${heading}</h1>
  </div></div><div class="wrap page">${content}</div>`;
}
function about(detail) {
  page('about',`
    <div class="intro">
      <div>${eyebrow('Clinical Omics Center')}<h2>${t('임상에서 시작한 질문을<br>분자 수준에서 연구합니다.', 'Clinical questions,<br>molecular insights.')}</h2>
        <p>${t('경북대학교 의과대학 임상오믹스연구소는 기초의학과 임상의학 연구자가 함께 질병의 진단과 예측을 연구하는 곳입니다. 혈액과 소변에서 측정한 대사체와 지질체 정보를 임상 자료와 함께 분석합니다.', 'At the Clinical Omics Center of Kyungpook National University School of Medicine, basic scientists and clinicians study disease detection and prediction together. We analyze metabolic and lipid profiles in the context of clinical data.')}</p>
        <p>${t('바이오 영상 연구로 쌓은 경험을 바탕으로 디지털 병리와 뇌영상, 의료 인공지능으로 연구 범위를 넓혀 왔습니다.', 'Building on our work in biomedical imaging, we have expanded into digital pathology, brain imaging and medical AI.')}</p>
        <a class="link" href="#people">${t('연구진 만나기','Meet our researchers')}${icon('arrow')}</a>
      </div>
      <img src="assets/lab.webp" alt="">
    </div>
    <section class="history" id="history"><h2>${t('연구소 연혁','History')}</h2>
      <ol>${milestones.map(([date,title])=>`<li><time>${date}</time><div>${tx(title)}</div></li>`).join('')}</ol>
    </section>`);
  if(detail==='history')$('#history').scrollIntoView();
}
function tabs(list,current) {
  return `<div class="tabs">${list.map(([id,label])=>`<button data-key="${id}" aria-pressed="${id===current}">${label}</button>`).join('')}</div>`;
}
function people() {
  const director=members.find(p=>p.director);
  const committee=members.filter(p=>p.committee);
  page('people',`<section class="roles">
    <div><h2>${t('연구소장','Director')}</h2>
    ${ext(director.profile,nameFor(director),'director')}<span>${tx(director.dept)}</span></div>
    <div><h2>${t('운영위원회','Steering committee')}</h2>
    <div class="committee">${committee.map(p=>p.profile?ext(p.profile,nameFor(p)):`<span>${nameFor(p)}</span>`).join('')}</div></div>
  </section>
  <div class="subhead"><h2>${t('참여교수','Faculty')}</h2><span>${t('가나다순','Ordered by Korean name')}</span></div>
  ${tabs([['all',t('전체','All')],['committee',t('운영위원','Committee')],['research',t('연구교수','Research faculty')]],'all')}
  <div id="faculty" aria-live="polite"></div>`);
  function list(group) {
    const pool=members.filter(m=>group==='all'||(group==='committee'?committee.includes(m):m.dept[0].includes('연구교수')));
    $('#faculty').innerHTML=pool.map(m=>{
      const office=m===director?t('연구소장','Director'):committee.includes(m)?t('운영위원','Steering committee'):m.formerDirector?t('전임 소장','Former director'):'';
      return `<div class="person">
        <div><b>${nameFor(m)}</b><span>${m.en?t(m.en,m.name):''}</span></div>
        <span>${tx(m.dept)}</span><em>${office}</em>
        <div class="profiles">${m.profile?ext(m.profile,t('교수 소개','Profile')):''}${m===director?ext(center.hospital,t('병원 소개','Hospital')):''}</div>
      </div>`;
    }).join('');
  }
  list('all');
  bindTabs(list);
}
function bindTabs(update){
  document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{
    document.querySelectorAll('.tabs button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    update(b.dataset.key);
  });
}
function research(detail){
  const f=fields.find(x=>x.id===detail);
  if(!f){
    page('research',`<div class="fields">${fields.map(x=>`<a href="#research/${x.id}" class="field-row">
      <img src="assets/${x.img}.webp" alt="">
      <div>${eyebrow(t(x.name[1],x.name[0]))}<h2>${tx(x.name)}</h2>
      <p>${tx(x.question)}</p><span class="link">${t('연구 내용 보기','Explore research')} ${icon('arrow')}</span></div>
      </a>`).join('')}</div>`);return;
  }
  page('research',`<div class="tabs routes">${fields.map(x=>`<a href="#research/${x.id}" ${x===f?'aria-current="page"':''}>${tx(x.name)}</a>`).join('')}</div>
    <div class="intro"><div>${eyebrow(t(f.name[1],f.name[0]))}<h2>${tx(f.question)}</h2>
      <p>${tx(f.body)}</p><div class="keywords">${f.tags.join(' &nbsp; / &nbsp; ')}</div>
      <a href="#people" class="link">${t('참여교수 보기','Meet our faculty')}${icon('arrow')}</a>
    </div><img alt="" src="assets/${f.img}.webp"></div>
    <div class="subhead"><h2>${t('관련 논문','Related publications')}</h2>${more('publications')}</div>
    <div class="papers">${papers.filter(p=>p[1].split(' ').includes(f.id)).map(paperRow).join('')}</div>`);
}
const paperRow = ([year,subject,journal,author,title,doi,pmid]) => `
<article class="paper">
  <span>${year}</span><div><h3>${title}</h3>
    <p>${author} et al. &nbsp; / &nbsp; <i>${journal}</i></p></div>
  <div class="paper-links">${ext('https://doi.org/'+doi,'DOI')}${ext('https://pubmed.ncbi.nlm.nih.gov/'+pmid+'/','PubMed')}</div>
</article>`;
function publications() {
  const years=[...new Set(papers.map(p=>p[0]))].sort((a,b)=>b-a);
  const options=items=>items.map(([key,label])=>`<option value="${key}">${label}</option>`).join('');
  page('publications',`<h2>${t('연구 논문','Selected publications')}</h2>
    <p class="lead">${t('저자 소속에 경북대학교 임상오믹스연구소를 표기한 논문을 선별했습니다.', 'Selected publications that list the Clinical Omics Center or Clinical Omics Institute at KNU as an author affiliation.')}</p>
    <div class="filters">
      <select id="year" aria-label="${t('출판 연도','Year')}"><option value="">${t('전체 연도','All years')}</option>${options(years.map(y=>[y,y]))}</select>
      <select id="subject" aria-label="${t('연구 분야','Topic')}"><option value="">${t('전체 분야','All topics')}</option>${options(fields.map(f=>[f.id,tx(f.name)]))}<option value="clinical">${t('기타 임상연구','Other clinical research')}</option></select>
      <label>${icon('search')}<input id="query" type="search" aria-label="${t('논문 검색','Search papers')}" placeholder="${t('논문명, 첫 저자, 학술지, DOI 검색','Title, first author, journal or DOI')}"></label>
    </div><div class="result-count" aria-live="polite"></div><div id="results" class="papers"></div>`);
  const redraw=()=>{
    const term=$('#query').value.trim().toLowerCase(), year=$('#year').value, subject=$('#subject').value;
    const found=papers.filter(p=>(!year||String(p[0])===year)&&(!subject||p[1].split(' ').includes(subject))&&p.join(' ').toLowerCase().includes(term));
    $('.result-count').textContent=t('총 '+found.length+'편',found.length+' publication'+(found.length===1?'':'s'));
    $('#results').innerHTML=found.map(paperRow).join('')||`<div class="empty"><p>${t('일치하는 논문이 없습니다.', 'No matching publications.')}</p><button class="link" id="reset">${t('검색 초기화','Reset filters')}</button></div>`;
    if(!found.length)$('#reset').onclick=()=>{for(const selector of ['#query','#subject','#year'])$(selector).value='';redraw();$('#query').focus()};
  };
  $('.filters').oninput=redraw;
  redraw();
}
function announcements(detail) {
  const n=news.find(a=>a.id===detail);
  if(n) {
    page('news',`<article class="story">
      <span>${tx(n.type)} &nbsp; / &nbsp; ${n.date}</span><h2>${tx(n.title)}</h2>
      <p>${tx(n.text)}</p>
      ${n.url.startsWith('#')?`<a href="${n.url}" class="link">${tx(n.label)}${icon('arrow')}</a>`:ext(n.url,tx(n.label),'link')}
    </article><a class="cta" href="#news">${t('목록으로','Back to news')}</a>`);return;
  }
  const types=[...new Map(news.map(n=>[n.type[0],tx(n.type)])).entries()];
  page('news',tabs([['all',t('전체','All')],...types],'all')+'<div id="stories" aria-live="polite"></div>');
  const list=code=>$('#stories').innerHTML=news.filter(n=>code==='all'||n.type[0]===code).map(n=>`<a href="#news/${n.id}" class="story-row"><span>${tx(n.type)}</span><h3>${tx(n.title)}</h3><time>${n.date}</time>${icon('arrow')}</a>`).join('');
  bindTabs(list);list('all');
}
function contact() {
  page('contact',`<div class="contact">
    <div>${eyebrow('Contact')}<h2>${t('공동연구 및 참여 문의','Research collaborations')}</h2>
      <p>${t('공동연구를 제안하거나 연구소 활동에 참여하려면 소속과 성함, 관심 분야, 협력하고 싶은 내용을 연구소 대표 메일로 보내 주세요.', 'To propose a collaboration or join a research activity, email us with your name, affiliation, research interests and a brief outline of your proposal.')}</p>
      <p class="privacy">${t('환자 개인정보와 임상 원자료는 이메일에 첨부하지 마세요.', 'Please do not include patient information or raw clinical data in your email.')}</p>
    </div>
    <div class="mail"><strong>${t('임상오믹스연구소','Clinical Omics Center')}</strong><span>${t('경북대학교 의과대학','School of Medicine, Kyungpook National University')}</span>
      <a class="address" href="mailto:${center.email}">${center.email}</a>
      <div><a href="mailto:${center.email}" class="cta">${icon('mail')}${t('메일 보내기','Email us')}</a>
      <button class="link" id="copy">${icon('copy')} ${t('주소 복사','Copy address')}</button></div>
      <p id="status" role="status"></p></div>
  </div>
  <div class="visit"><h2>${t('방문 안내','Visiting the center')}</h2>
    <p>${t('연구실마다 소속 캠퍼스가 다를 수 있습니다. 방문 전에 담당 연구진과 캠퍼스, 건물, 호실을 확인해 주세요.', 'Please confirm the campus, building and room with your host before your visit.')}</p>
    ${ext('https://med.knu.ac.kr/pages/sub.htm?nav_code=knu1670413516',t('경북의대 전화번호 안내','School of Medicine directory'),'link')}
  </div>`);
  $('#copy').onclick=async()=>{
    try {await navigator.clipboard.writeText(center.email);$('#status').textContent=t('메일 주소를 복사했습니다.','Email address copied.')}
    catch { const range=new Range();range.selectNodeContents($('.address'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);$('#status').textContent=t('선택한 주소를 복사해 주세요.','Copy the selected text.'); }
  };
}
const routes={home,about,people,research,publications,news:announcements,contact};
function render(){
  const [key,detail] = location.hash.slice(1).split('/');
  const section=Object.hasOwn(routes,key)?key:'home';
  clearInterval(timer);timer=undefined;
  if(section!=='home')slide=0;
  $('#menu').close();
  frame(section);
  window.scrollTo(0,0);
  routes[section](detail);
}
window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})});
document.addEventListener('visibilitychange',()=>{if(document.hidden)playback(false)});
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(!a)return;
  if(a.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
  if(a.hash && a.hash===location.hash && a.getAttribute('href').startsWith('#')){
    e.preventDefault();
    if(a.hash==='#home')slide=0;
    render();
  }
});
render();

