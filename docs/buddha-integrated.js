"use strict";
const chapters = [
  {
    "n": 1,
    "title": "아시타의 예언",
    "subtitle": "한 아이에게서 길을 본 사람"
  },
  {
    "n": 2,
    "title": "삼중의 자부심",
    "subtitle": "젊음과 건강과 삶에 기대어 생기는 착각"
  },
  {
    "n": 3,
    "title": "숭고한 이야기",
    "subtitle": "태어남에서 길을 찾기까지"
  },
  {
    "n": 4,
    "title": "고귀한 여정",
    "subtitle": "사라지는 것들 속에서 사라지지 않는 길을 찾다"
  },
  {
    "n": 5,
    "title": "공포의 정복",
    "subtitle": "두려움이 찾아온 그 자리에서 마음을 보다"
  },
  {
    "n": 6,
    "title": "깨달음을 얻다",
    "subtitle": "몸을 몰아붙이는 길에서 마음을 밝히는 길로"
  },
  {
    "n": 7,
    "title": "고대의 길",
    "subtitle": "내가 만든 길이 아니라, 다시 발견한 길"
  },
  {
    "n": 8,
    "title": "고타마 연대기",
    "subtitle": "한 생을 돌아보며, 길을 남기다"
  },
  {
    "n": 9,
    "title": "부처님은 해탈의 행복을 누리십니다",
    "subtitle": "보리수 아래에서 인연의 사슬을 살피다"
  },
  {
    "n": 10,
    "title": "아자팔라 나무 아래에서",
    "subtitle": "참된 바라문은 누구인가"
  },
  {
    "n": 11,
    "title": "무찰린다 나무 아래에서",
    "subtitle": "폭풍 속에서도 흔들리지 않는 행복"
  },
  {
    "n": 12,
    "title": "라자야타나 나무 아래에서",
    "subtitle": "길 위의 상인들이 첫 재가 제자가 되다"
  },
  {
    "n": 13,
    "title": "아자팔라 반얀나무 아래에서",
    "subtitle": "부처님께서 중생을 가르칠 마음을 내시다"
  },
  {
    "n": 14,
    "title": "첫 설법과 첫 제자들",
    "subtitle": "법의 수레바퀴가 처음 구르다"
  },
  {
    "n": 15,
    "title": "자아가 아닌 몸과 마음에 대한 담론",
    "subtitle": "붙잡을"
  },
  {
    "n": 16,
    "title": "야사의 이야기",
    "subtitle": "화려함 속에서 괴로움을 본 젊은이"
  },
  {
    "n": 17,
    "title": "최초의 여성 재가 제자들",
    "subtitle": "어머니와 옛 아내가 법의 눈을 열다"
  },
  {
    "n": 18,
    "title": "추가 서품과 아라한의 성취",
    "subtitle": "야사의 친구들이 길을 따라오다"
  },
  {
    "n": 19,
    "title": "첫 전도자들을 보내다, 그리고 마라의 이야기",
    "subtitle": "둘이 같은 길로 가지 말라"
  },
  {
    "n": 20,
    "title": "삼귀의에 의한 출가",
    "subtitle": "먼 길을 오지 않아도 법의 문은 열린다"
  },
  {
    "n": 21,
    "title": "부처님께서 자신과 제자들이 속박에서 자유로움을 밝히시다",
    "subtitle": "지혜로운 관찰과 바른 정진"
  },
  {
    "n": 22,
    "title": "서른 명의 부유한 젊은 친구들",
    "subtitle": "잃어버린 여인을 찾다가 자기 마음을 찾다"
  },
  {
    "n": 23,
    "title": "신통력과 자틸라 수행자들",
    "subtitle": "우루벨라 카사파를 만나다"
  },
  {
    "n": 24,
    "title": "불의 설법",
    "subtitle": "모든 것이 불타고 있다"
  },
  {
    "n": 25,
    "title": "빔비사라 왕과 마가다 바라문들의 귀의",
    "subtitle": "왕의 다섯 소원이 이루어지다"
  },
  {
    "n": 26,
    "title": "사리푸타와 목갈라나의 귀의",
    "subtitle": "한 구절의 법이 두 큰 제자를 부르다"
  },
  {
    "n": 27,
    "title": "라훌라의 출가",
    "subtitle": "아들이 청한 유산"
  },
  {
    "n": 28,
    "title": "잘 조율된 류트",
    "subtitle": "너무 조이지도, 너무 느슨하지도 않은 길"
  },
  {
    "n": 29,
    "title": "우기 동안의 거주지, 바사",
    "subtitle": "머무는 것도 수행이다"
  },
  {
    "n": 30,
    "title": "부처님께서 소외된 수행자를 시중드시다",
    "subtitle": "병든 이를 돌보는 것이 곧 나를 돌보는 일이다"
  },
  {
    "n": 31,
    "title": "개인의 조력자",
    "subtitle": "한 사람에게 맞는 길을 보아주는 스승"
  },
  {
    "n": 32,
    "title": "티사",
    "subtitle": "마음이 흐려질 때 스승은 어떻게 일으켜 세우는가"
  },
  {
    "n": 33,
    "title": "여성 출가의 허락",
    "subtitle": "마하파자파티와 아난다의 간청"
  },
  {
    "n": 34,
    "title": "나쿨라피타르",
    "subtitle": "몸은 병들어도 마음은 병들지 않게"
  },
  {
    "n": 35,
    "title": "메기야",
    "subtitle": "고요한 숲도 마음이 익지 않으면 수행처가 되지 못한다"
  },
  {
    "n": 36,
    "title": "소나 코티칸나",
    "subtitle": "집에 머문 마음과 출가를 향한 발원"
  },
  {
    "n": 37,
    "title": "권면",
    "subtitle": "가르치는 사람도 다시 권면을 들어야 한다"
  },
  {
    "n": 38,
    "title": "모래성",
    "subtitle": "‘존재’라고 부르는 것은 무엇으로 쌓이는가"
  },
  {
    "n": 39,
    "title": "부처님께서 홀로 계시기를 바라시다",
    "subtitle": "고요도 자비의 한 모습이다"
  },
  {
    "n": 40,
    "title": "잔인함을 꾸짖다",
    "subtitle": "아픔을 싫어한다면 남에게 아픔을 주지 말라"
  },
  {
    "n": 41,
    "title": "마라가 세속의 권력으로 부처님을 유혹하다",
    "subtitle": "황금산도 한 사람의 욕망을 채우지 못한다"
  },
  {
    "n": 42,
    "title": "부처님께서 비난을 만나고 새로 귀의한 이를 조심시키시다",
    "subtitle": "믿음이 깊어질수록 오래된 인연도 가볍게 끊지 말라"
  },
  {
    "n": 43,
    "title": "공경",
    "subtitle": "부처님께서 법을 스승으로 삼으시다"
  },
  {
    "n": 44,
    "title": "길을 가리키는 스승",
    "subtitle": "부처님은 대신 걸어주지 않고 길을 보여주신다"
  },
  {
    "n": 45,
    "title": "승가의 분열",
    "subtitle": "법의 이름으로 자기 욕망을 세우지 말라"
  },
  {
    "n": 46,
    "title": "부처님에 대한 묘사",
    "subtitle": "겉모습을 보되, 그 안의 삶을 보라"
  },
  {
    "n": 47,
    "title": "바라문에게 주신 조언",
    "subtitle": "마음을 씻는 물은 강물이 아니라 삶의 정직함이다"
  },
  {
    "n": 48,
    "title": "아난다",
    "subtitle": "사랑으로 섬기되, 법으로 홀로 서라"
  },
  {
    "n": 49,
    "title": "수니타, 예전에 꽃 쓰레기를 치우던 사람",
    "subtitle": "가장 낮은 자리에서도 법은 사람을 일으킨다"
  },
  {
    "n": 50,
    "title": "출라 판타카",
    "subtitle": "더디고 서툰 사람에게도 부처님은 맞는 길을 열어주신다"
  },
  {
    "n": 51,
    "title": "부처님께서 국가의 일에 대해 자문을 받으시다",
    "subtitle": "힘보다 화합이 오래간다"
  },
  {
    "n": 52,
    "title": "부처님께서 제자들의 번영에 대해 말씀하시다",
    "subtitle": "수행 공동체도 화합의 조건을 잃으면 쇠퇴한다"
  },
  {
    "n": 53,
    "title": "모든 부처님에 대해 말할 수 있는 것",
    "subtitle": "큰 믿음도 겸손한 분별 위에 서야 한다"
  },
  {
    "n": 54,
    "title": "자주 반복된 법문",
    "subtitle": "계율과 마음집중과 지혜가 함께할 때 마음은 자유로워진다"
  },
  {
    "n": 55,
    "title": "재가자들에게 주신 법문",
    "subtitle": "바른 행실은 삶을 무너지지 않게 하는 첫 번째 복이다"
  },
  {
    "n": 56,
    "title": "부처님께서 네 가지 성스러운 진리(사성제)를 말씀하시다",
    "subtitle": "괴로움을 바로 볼 때 떠돌던 길이 끝난다"
  },
  {
    "n": 57,
    "title": "진리의 거울",
    "subtitle": "남에게 운명을 묻기보다 자기 삶에서 확인할 수 있는 믿음을 세우라"
  },
  {
    "n": 58,
    "title": "암바팔리가 나타나다",
    "subtitle": "세상의 이름보다 법을 듣는 마음이 사람을 높인다"
  },
  {
    "n": 59,
    "title": "부처님께서 병을 만나시고 숭고한 법문을 하시다",
    "subtitle": "몸은 병들어도 법은 의지처가 된다"
  },
  {
    "n": 60,
    "title": "부처님께서 열반의 때를 정하시다",
    "subtitle": "붙잡을 수 있었으나 붙잡지 않으신 마음"
  },
  {
    "n": 61,
    "title": "아난다가 부처님께 머물러 주시기를 청하다",
    "subtitle": "놓친 뒤에 배우는 무상의 법"
  },
  {
    "n": 62,
    "title": "부처님께서 자신의 가르침을 요약하시다",
    "subtitle": "마지막에는 새 비밀이 아니라 이미 들은 법으로 돌아가라"
  },
  {
    "n": 63,
    "title": "네 가지 큰 기준",
    "subtitle": "부처님 말씀이라 해도 법과 계율에 비추어 보라"
  },
  {
    "n": 64,
    "title": "부처님께서 춘다의 공양을 받으시다",
    "subtitle": "마지막 공양도 허물로 보지 말고 공덕으로 보라"
  },
  {
    "n": 65,
    "title": "시냇물의 정화",
    "subtitle": "흐린 물도 때가 지나면 맑아진다"
  },
  {
    "n": 66,
    "title": "집중에 관한 이야기",
    "subtitle": "깨어 있으나 세상 소리에 끌려가지 않는 마음"
  },
  {
    "n": 67,
    "title": "부처님과 아난다가 금빛 옷을 받으시다",
    "subtitle": "황금빛 옷도 부처님 몸빛 앞에서는 빛을 잃는다"
  },
  {
    "n": 68,
    "title": "부처님께서 춘다에 대해 말씀하시다",
    "subtitle": "마지막 공양을 후회가 아니라 공덕으로 보게 하라"
  },
  {
    "n": 69,
    "title": "쌍살라나무 아래에서",
    "subtitle": "때 아닌 꽃보다 깊은 공경은 법을 실천하는 일"
  },
  {
    "n": 70,
    "title": "공경해야 할 네 곳",
    "subtitle": "태어남, 깨달음, 첫 설법, 반열반의 자리를 기억하라"
  },
  {
    "n": 71,
    "title": "수행자가 여인을 대하는 법",
    "subtitle": "피함이 아니라 깨어 있음으로 관계를 지켜라"
  },
  {
    "n": 72,
    "title": "부처님 유해에 관하여",
    "subtitle": "유해 공경보다 먼저 자기 수행에 힘쓰라"
  },
  {
    "n": 73,
    "title": "아난다",
    "subtitle": "슬픔 속에서도 길을 잃지 않는 사람"
  },
  {
    "n": 74,
    "title": "말라족 사람들이 예배하러 오다",
    "subtitle": "마지막 인연을 놓치지 않게 하는 자비"
  },
  {
    "n": 75,
    "title": "수밧다",
    "subtitle": "마지막 밤에도 문은 닫히지 않는다"
  },
  {
    "n": 76,
    "title": "부처님의 마지막 말씀",
    "subtitle": "스승이 떠난 뒤에는 법과 율을 스승으로 삼아라"
  },
  {
    "n": 77,
    "title": "부처님께서 빠리닙바나에 드시다",
    "subtitle": "마지막 숨은 붙잡음이 아니라 완성이었다"
  },
  {
    "n": 78,
    "title": "부처님께서 떠나신 직후의 사건들",
    "subtitle": "형상은 사라져도 법은 남겨졌다"
  }
];
const parts = [{"n": 1, "start": 1, "end": 2, "name": "제1부. 초창기 시절"}, {"n": 2, "start": 3, "end": 8, "name": "제2부. 수행과 깨달음"}, {"n": 3, "start": 9, "end": 26, "name": "제3부. 깨달음 이후의 첫 사건들"}, {"n": 4, "start": 27, "end": 50, "name": "제4부. 부처님과 제자들, 그리고 사람들과의 관계"}, {"n": 5, "start": 51, "end": 78, "name": "제5부. 부처님 생애의 마지막 사건들"}];
const content = document.getElementById("content");
const files = new Map();
const root = new URL("./episodes/", location.href).pathname;
for (const f of document.getElementById("episode-files").content.querySelectorAll("[data-name][data-url]")) {
  const m = /^ep(\d{2})\.png$/.exec(f.dataset.name);
  if (!m) continue;
  const n = Number(m[1]);
  if (n < 1 || n > 78) continue;
  const url = new URL(f.dataset.url, location.href);
  if (url.origin !== location.origin || url.pathname !== root + f.dataset.name) continue;
  files.set(n, url.href);
}
const epId = n => "ep"+String(n).padStart(2,"0");
const epHref = n => "webtoon.html?ep="+epId(n);
const bookHref = n => "buddha-the-way.html#chapter-"+n;
function el(tag,text="",cls="") { const e=document.createElement(tag); if(text)e.textContent=text;if(cls)e.className=cls;return e; }
function link(text,href,cls="") { const e=el("a",text,cls);e.href=href;return e; }
function nav(n) {
  const e=el("nav","","reader-nav");e.setAttribute("aria-label","회차 이동");
  const published=[...files.keys()].sort((a,b)=>a-b), i=published.indexOf(n);
  function control(text,num,rel){if(!num){const x=el("span",text);x.setAttribute("aria-disabled","true");return x;}const x=link(text,epHref(num));x.rel=rel;return x;}
  e.append(control("이전화",published[i-1],"prev"),link("회차 목록","webtoon.html"),control("다음화",published[i+1],"next"),link("이 회차의 전자책 본문 읽기",bookHref(n),"chapter-book"));return e;
}
function catalog(){
  content.append(el("h1","웹툰 회차 목록"),el("p","웹툰과 전자책의 같은 이야기를 골라 읽을 수 있습니다.","muted"));
  const search=el("input","","search");search.type="search";search.placeholder="회차·제목·부제 검색";search.setAttribute("aria-label","회차 검색");content.append(search);
  const counts=el("p","","meta");counts.setAttribute("aria-live","polite");content.append(counts);
  const sections=[];
  for(const p of parts){const section=el("section","","catalog-part");section.id="part-"+p.n;section.append(el("h2",p.name));const list=el("ul","","chapter-list");const rows=[];
    for(const c of chapters.filter(c=>c.n>=p.start&&c.n<=p.end)){const li=el("li","","chapter-row");const title=el("div","","chapter-label");title.append(el("strong",c.n+"화 · "+c.title),el("small",c.subtitle));const actions=el("div","","chapter-actions");if(files.has(c.n))actions.append(link("웹툰",epHref(c.n)));else{const x=el("span","미등록");x.setAttribute("aria-disabled","true");actions.append(x);}actions.append(link("전자책",bookHref(c.n)));li.append(title,actions);list.append(li);rows.push({li,text:[c.n+"화",c.n+"장",c.title,c.subtitle,p.name].join(" ").toLowerCase()});}
    section.append(list);content.append(section);sections.push({section,rows});}
  function filter(){const q=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);let shown=0;for(const {section,rows} of sections){let any=false;for(const {li,text} of rows){const visible=q.every(x=>text.includes(x));li.hidden=!visible;if(visible){any=true;shown++;}}section.hidden=!any;}counts.textContent=(q.length?"검색 결과 "+shown+"개 · ":"")+"등록된 웹툰 "+files.size+"/78화";if(!shown)counts.textContent="검색 결과가 없습니다.";}
  search.addEventListener("input",filter);filter();
  if(/^#part-[1-5]$/.test(location.hash))requestAnimationFrame(()=>document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
function reader(n){const c=chapters[n-1];document.title=n+"화 · "+c.title+" · 붓다, 길이 되다";const article=el("article","","episode");article.append(el("h1",n+"화 · "+c.title),el("p",c.subtitle,"subtitle"));const image=el("img","","strip");image.alt=n+"화 "+c.title+" 웹툰";image.decoding="async";const error=el("p","웹툰 이미지를 불러오지 못했습니다. 전자책 본문으로 읽어 보세요.","notice");error.hidden=true;image.addEventListener("error",()=>{image.hidden=true;error.hidden=false;});image.src=files.get(n);article.append(image,error);content.append(nav(n),article,nav(n));}
const selected=new URLSearchParams(location.search).get("ep");
if(selected===null)catalog();else {const m=/^ep(\d{2})$/.exec(selected), n=m?Number(m[1]):0;if(files.has(n))reader(n);else{content.append(el("h1","회차를 찾을 수 없습니다"),link("웹툰 목록으로","webtoon.html","button"));if(n>=1&&n<=78)content.append(link("해당 전자책 본문 읽기",bookHref(n),"button"));}}
