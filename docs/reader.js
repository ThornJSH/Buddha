"use strict";

const content = document.getElementById("content");
const episodes = window.BUDDHA_EPISODES;
const selected = new URLSearchParams(location.search).get("ep");

function element(tag, text, className) {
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
  control.setAttribute("aria-label", `${text} ${episode.number}화 ${episode.title}`);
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
  const list = element("ol");
  for (const episode of episodes) {
    const listItem = element("li");
    const title = link(`${episode.number}화 · ${episode.title}`, episodeHref(episode));
    if (episode.subtitle) title.append(element("small", episode.subtitle));
    listItem.append(title);
    list.append(listItem);
  }
  catalog.append(list);
  content.append(catalog);
}

function renderEpisode(index) {
  const episode = episodes[index];
  document.title = `${episode.number}화 ${episode.title} · 붓다, 길이 되다`;
  content.append(episodeNav(index, "상단"));
  const article = element("article");
  article.append(element("h1", `${episode.number}화 ${episode.title}`, "screen-reader"));
  episode.images.forEach((image, index) => {
    const img = element("img", "", "strip");
    img.src = image.src;
    img.width = image.width;
    img.height = image.height;
    img.alt = `${episode.title} 웹툰 이미지 ${index + 1}/${episode.images.length}`;
    img.loading = index === 0 ? "eager" : "lazy";
    img.decoding = "async";
    article.append(img);
  });
  content.append(article, episodeNav(index, "하단"));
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
