"use strict";

// Episode numbers follow the chapter IDs in the Korean manuscript.
const titlesByNumber = [
  "",
  "아시타의 예언",
  "삼종의 자부심",
  "숭고한 이야기",
  "고귀한 여정",
  "공포의 정복",
  "깨달음을 얻다",
  "고대의 길",
  "고타마 연대기",
  "부처님은 해탈의 행복을 누리십니다",
  "아자팔라 나무 아래에서",
  "무찰린다 나무 아래에서",
  "라자야타나 나무 아래에서",
  "아자팔라 반얀나무 아래에서",
  "첫 설법과 첫 제자들",
  "자아가 아닌 몸과 마음에 대한 담론",
  "야사의 이야기",
  "최초의 여성 재가 제자들",
  "추가 서품과 아라한의 성취",
  "첫 전도자들을 보내다, 그리고 마라의 이야기",
  "삼귀의에 의한 출가",
  "부처님께서 자신과 제자들이 속박에서 자유로움을 밝히시다",
  "서른 명의 부유한 젊은 친구들",
  "신통력과 자틸라 수행자들",
  "불의 설법",
  "빔비사라 왕과 마가다 바라문들의 귀의",
  "사리푸타와 목갈라나의 귀의",
  "라훌라의 출가",
  "잘 조율된 류트",
  "우기 동안의 거주지, 바사",
  "부처님께서 소외된 수행자를 시중드시다",
  "개인의 조력자",
  "티사",
  "여성 출가의 허락",
  "나쿨라피타르",
  "메기야",
  "소나 코티칸나",
  "권면",
  "모래성",
  "부처님께서 홀로 계시기를 바라시다",
  "잔인함을 꾸짖다",
  "마라가 세속의 권력으로 부처님을 유혹하다",
  "부처님께서 비난을 만나고 새로 귀의한 이를 조심시키시다",
  "공경",
  "길을 가리키는 스승",
  "승가의 분열",
  "부처님에 대한 묘사",
  "바라문에게 주신 조언",
  "아난다",
  "수니타, 예전에 꽃 쓰레기를 치우던 사람",
  "출라 판타카",
  "부처님께서 국가의 일에 대해 자문을 받으시다",
  "부처님께서 제자들의 번영에 대해 말씀하시다",
  "모든 부처님에 대해 말할 수 있는 것",
  "자주 반복된 법문",
  "재가자들에게 주신 법문",
  "부처님께서 네 가지 성스러운 진리(사성제)를 말씀하시다",
  "진리의 거울",
  "암바팔리가 나타나다",
  "부처님께서 병을 만나시고 숭고한 법문을 하시다",
  "부처님께서 열반의 때를 정하시다",
  "아난다가 부처님께 머물러 주시기를 청하다",
  "부처님께서 자신의 가르침을 요약하시다",
  "네 가지 큰 기준",
  "부처님께서 춘다의 공양을 받으시다",
  "시냇물의 정화",
  "집중에 관한 이야기",
  "부처님과 아난다가 금빛 옷을 받으시다",
  "부처님께서 춘다에 대해 말씀하시다",
  "쌍살라나무 아래에서",
  "공경해야 할 네 곳",
  "수행자가 여인을 대하는 법",
  "부처님 유해에 관하여",
  "아난다",
  "말라족 사람들이 예배하러 오다",
  "수밧다",
  "부처님의 마지막 말씀",
  "부처님께서 빠리닙바나에 드시다",
  "부처님께서 떠나신 직후의 사건들"
];

function discoverEpisodes(template) {
  const episodes = new Map();
  for (const file of template.content.querySelectorAll("[data-name][data-url]")) {
    const match = /^ep(\d{2,5})\.png$/.exec(file.dataset.name);
    if (!match) continue;
    const number = Number(match[1]);
    const id = `ep${String(number).padStart(2, "0")}`;
    if (number < 1 || file.dataset.name !== `${id}.png`) continue;
    const path = new URL(file.dataset.url, location.href).pathname;
    const rootEpisodes = new URL("./episodes/", location.href).pathname;
    if (path !== rootEpisodes + file.dataset.name) continue;

    episodes.set(id, {
      id, number, title: titlesByNumber[number] || "",
      source: file.dataset.url,
    });
  }
  return [...episodes.values()].sort((a, b) => a.number - b.number);
}

const content = document.getElementById("content");
const episodes = discoverEpisodes(document.getElementById("episode-files"));
const selected = new URLSearchParams(location.search).get("ep");

function element(tag, text = "", className = "") {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const node = element("a", text);
  node.href = href;
  return node;
}

function episodeLabel(episode) {
  return `${episode.number}화${episode.title ? ` · ${episode.title}` : ""}`;
}

function episodeHref(episode) {
  return `?ep=${encodeURIComponent(episode.id)}`;
}

function navControl(text, episode, relationship) {
  if (!episode) {
    const disabled = element("span", text);
    disabled.setAttribute("aria-disabled", "true");
    return disabled;
  }

  const control = link(text, episodeHref(episode));
  control.rel = relationship;
  control.setAttribute("aria-label", `${text} ${episodeLabel(episode)}`);
  return control;
}

function episodeNav(index, position) {
  const nav = element("nav", "", "reader-nav");
  nav.setAttribute("aria-label", `${position} 회차 이동`);
  nav.append(
    navControl("이전화", episodes[index - 1], "prev"),
    link("회차 목록", "./"),
    navControl("다음화", episodes[index + 1], "next")
  );
  return nav;
}

function renderCatalog() {
  const catalog = element("section", "", "catalog");
  catalog.append(element("h1", "회차 목록"));
  if (episodes.length === 0) {
    catalog.append(element("p", "등록된 회차가 없습니다."));
  } else {
    const list = element("ol");
    for (const episode of episodes) {
      const item = element("li");
      item.append(link(episodeLabel(episode), episodeHref(episode)));
      list.append(item);
    }
    catalog.append(list);
  }
  content.append(catalog);
}

function renderEpisode(index) {
  const episode = episodes[index];
  const heading = episodeLabel(episode);
  document.title = `${heading} · 붓다, 길이 되다`;
  const article = element("article");
  article.append(element("h1", heading, "screen-reader"));

  const image = element("img", "", "strip");
  image.alt = `${heading} 웹툰`;
  image.decoding = "async";

  const error = element("p", "웹툰 이미지를 불러오지 못했습니다. 페이지를 새로고침해 주세요.", "notice");
  error.hidden = true;
  image.addEventListener("error", () => {
    image.hidden = true;
    error.hidden = false;
  });
  image.src = episode.source;
  article.append(image, error);
  content.append(episodeNav(index, "상단"), article, episodeNav(index, "하단"));
}

if (selected === null) {
  renderCatalog();
} else {
  const position = episodes.findIndex((episode) => episode.id === selected);
  if (position >= 0) {
    renderEpisode(position);
  } else {
    const missing = element("section", "", "notice");
    missing.append(element("h1", "회차를 찾을 수 없습니다"), link("회차 목록으로", "./"));
    content.append(missing);
  }
}
