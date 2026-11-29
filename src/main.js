import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  CircleDashed,
  Clock3,
  createIcons,
  ExternalLink,
  Radio,
  Search,
  SearchX,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide";
import { stories } from "./data.js";

const iconSet = {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  CircleDashed,
  Clock3,
  ExternalLink,
  Radio,
  Search,
  SearchX,
  ShieldCheck,
  SlidersHorizontal,
  X,
};

const state = {
  query: "",
  topic: "全部",
  source: "全部",
  savedOnly: false,
  saved: new Set(readSavedStories()),
};

const grid = document.querySelector("#story-grid");
const resultCopy = document.querySelector("#result-copy");
const emptyState = document.querySelector("#empty-state");
const searchInput = document.querySelector("#search-input");
const sourceFilter = document.querySelector("#source-filter");
const savedToggle = document.querySelector("#saved-toggle");
const savedCount = document.querySelector("#saved-count");
const dialog = document.querySelector("#story-dialog");
const dialogContent = document.querySelector("#dialog-content");
const toast = document.querySelector("#toast");

function readSavedStories() {
  try {
    const saved = JSON.parse(localStorage.getItem("ai-brief-saved") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function icon(name, className = "") {
  return `<i data-lucide="${name}"${className ? ` class="${className}"` : ""} aria-hidden="true"></i>`;
}

function refreshIcons() {
  createIcons({
    icons: iconSet,
    attrs: {
      "stroke-width": 1.6,
    },
  });
}

function persistSaved() {
  localStorage.setItem("ai-brief-saved", JSON.stringify([...state.saved]));
  savedCount.textContent = state.saved.size;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function getFilteredStories() {
  const query = state.query.trim().toLowerCase();

  return stories.filter((story) => {
    const searchable = [
      story.title,
      story.summary,
      story.source,
      story.topic,
      story.content,
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = !query || searchable.includes(query);
    const matchesTopic = state.topic === "全部" || story.topic === state.topic;
    const matchesSource = state.source === "全部" || story.source === state.source;
    const matchesSaved = !state.savedOnly || state.saved.has(story.id);

    return matchesQuery && matchesTopic && matchesSource && matchesSaved;
  });
}

function storyCard(story) {
  const isSaved = state.saved.has(story.id);

  return `
    <article class="story-card" id="story-${story.id}">
      <div class="story-card__topline">
        <span>${story.rank}</span>
        <span>${story.sourceType}</span>
        <time datetime="${story.publishedAt}">${story.publishedLabel}</time>
      </div>
      <div class="story-card__body">
        <div class="story-card__source">
          <span class="source-monogram">${story.source.slice(0, 2).toUpperCase()}</span>
          <span>${story.source}</span>
          <span class="topic-tag">${story.topic}</span>
        </div>
        <h3>${story.title}</h3>
        <p>${story.summary}</p>
      </div>
      <div class="story-card__footer">
        <button class="card-link" type="button" data-open-story="${story.id}">
          阅读核验摘要
          ${icon("arrow-up-right")}
        </button>
        <button
          class="save-button${isSaved ? " is-saved" : ""}"
          type="button"
          data-save-story="${story.id}"
          aria-label="${isSaved ? "取消收藏" : "收藏此条资讯"}"
          title="${isSaved ? "取消收藏" : "收藏"}"
        >
          ${icon(isSaved ? "bookmark-check" : "bookmark")}
        </button>
      </div>
    </article>
  `;
}

function renderStories() {
  const filtered = getFilteredStories();
  grid.innerHTML = filtered.map(storyCard).join("");
  resultCopy.textContent = `显示 ${filtered.length} 条情报`;
  emptyState.hidden = filtered.length !== 0;
  grid.hidden = filtered.length === 0;
  refreshIcons();
}

function openStory(storyId) {
  const story = stories.find((item) => item.id === storyId);
  if (!story) return;

  dialogContent.innerHTML = `
    <div class="dialog-hero">
      <img src="${story.image}" alt="${story.imageAlt}" loading="lazy" />
      <div class="dialog-hero__shade"></div>
      <div class="dialog-hero__content">
        <div class="dialog-meta">
          <span>${story.source}</span>
          <span>${story.topic}</span>
          <time datetime="${story.publishedAt}">${story.publishedLabel} 原站时间</time>
        </div>
        <h2>${story.title}</h2>
        <p>${story.summary}</p>
      </div>
    </div>
    <div class="dialog-body">
      <div class="dialog-verification">
        ${icon("shield-check")}
        <div>
          <span>VERIFICATION NOTE</span>
          <strong>${story.verification}</strong>
        </div>
      </div>
      <div class="dialog-sections">
        <section>
          <span>01 / 时间</span>
          <h3>${story.publishedLabel}，原站时间</h3>
          <p>信息发布时间以发布方页面所展示的日期与时间为准；不同信源保留各自时区，不强行合并为同一时区。</p>
        </section>
        <section>
          <span>02 / 背景</span>
          <p>${story.background}</p>
        </section>
        <section>
          <span>03 / 内容</span>
          <p>${story.content}</p>
        </section>
        <section>
          <span>04 / 判断</span>
          <p>${story.impact}</p>
        </section>
      </div>
      <div class="dialog-source">
        <div>
          <span>SOURCE CHANNEL</span>
          <strong>${story.source} / ${story.sourceType}</strong>
        </div>
        <a class="button button--solid" href="${story.sourceUrl}" target="_blank" rel="noreferrer">
          阅读原文
          ${icon("external-link")}
        </a>
      </div>
    </div>
  `;

  dialog.showModal();
  document.body.classList.add("dialog-open");
  refreshIcons();
}

function closeDialog() {
  dialog.close();
  document.body.classList.remove("dialog-open");
}

function resetFilters() {
  state.query = "";
  state.topic = "全部";
  state.source = "全部";
  state.savedOnly = false;
  searchInput.value = "";
  sourceFilter.value = "全部";
  savedToggle.classList.remove("is-active");
  savedToggle.setAttribute("aria-pressed", "false");
  document.querySelectorAll("[data-topic]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.topic === "全部");
  });
  renderStories();
}

document.querySelectorAll("[data-topic]").forEach((button) => {
  button.addEventListener("click", () => {
    state.topic = button.dataset.topic;
    document.querySelectorAll("[data-topic]").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });
    renderStories();
  });
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value;
  renderStories();
});

sourceFilter.addEventListener("change", (event) => {
  state.source = event.target.value;
  renderStories();
});

savedToggle.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  savedToggle.classList.toggle("is-active", state.savedOnly);
  savedToggle.setAttribute("aria-pressed", String(state.savedOnly));
  renderStories();
});

document.querySelector("#clear-filters").addEventListener("click", resetFilters);
document.querySelector("#empty-reset").addEventListener("click", resetFilters);

document.addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-story]");
  const saveButton = event.target.closest("[data-save-story]");

  if (openButton) {
    openStory(openButton.dataset.openStory);
  }

  if (saveButton) {
    const storyId = saveButton.dataset.saveStory;
    if (state.saved.has(storyId)) {
      state.saved.delete(storyId);
      showToast("已从收藏夹移除");
    } else {
      state.saved.add(storyId);
      showToast("已加入收藏夹");
    }
    persistSaved();
    renderStories();
  }
});

document.querySelector("#dialog-close").addEventListener("click", closeDialog);

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) closeDialog();
});

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialog();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

const navLinks = [...document.querySelectorAll(".main-nav a")];
const observedSections = ["latest", "sources", "method"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries.find((entry) => entry.isIntersecting);
    if (!visible) return;
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  },
  { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
);

observedSections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 },
);

document
  .querySelectorAll(".section-heading, .source-row, .method-steps li")
  .forEach((element) => revealObserver.observe(element));

persistSaved();
renderStories();
refreshIcons();
