"use strict";

const firstTitles = {
  ep01: "아시타의 예언",
  ep02: "삼종의 자부심",
};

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
      id, number, title: firstTitles[id] || "",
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
