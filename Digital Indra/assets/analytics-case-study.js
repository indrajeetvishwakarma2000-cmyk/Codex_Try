// Each pair gives the top and height within the 16,000 px homepage captures.
const screens = {
  intro: {
    desktop: [0, 727],
    mobile: [0, 840],
    title: "I started with the course offer.",
    copy: "I wanted learners to see the course details and the next step together. On mobile, I placed the button below the illustration so the full course name had room to read.",
    alt: "Course banner and program button",
  },
  skills: {
    desktop: [3170, 588],
    mobile: [4695, 940],
    title: "Then I explained how the learning works.",
    copy: "I split the experience into four cards, from learning a concept to preparing for interviews. On mobile, I stacked them with the icons beside the text so each step was easy to follow.",
    alt: "Four steps covering concepts, projects, feedback and interview preparation",
  },
  compare: {
    desktop: [4015, 704],
    mobile: [6130, 806],
    title: "This is where I found the mobile challenge.",
    copy: "I lined up the same features across three courses. When I reviewed the mobile version, I noticed that symbols replaced useful details. That led me to the proposed interaction in the next section.",
    alt: "Course comparison with project and class size rows",
  },
  booking: {
    desktop: [1519, 768],
    mobile: [2290, 1070],
    title: "I gave learners a way to ask for help.",
    copy: "I grouped the contact fields together, followed by work and education details to give the mentor some context. On mobile, I gave the form the full width and kept the booking button directly below it.",
    alt: "Free one-to-one session booking form",
  },
};
const screenButtons = document.querySelectorAll("[data-screen]");
const pair = document.querySelector(".pair");
function showScreen(key) {
  const screen = screens[key];
  screenButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.screen === key));
  pair.querySelectorAll(".crop").forEach((link, index) => {
    const device = index ? "mobile" : "desktop";
    const [top, height] = screen[device];
    link.style.setProperty("--y", top);
    link.style.setProperty("--h", height);
    link.querySelector("img").alt = screen.alt + " on " + device;
  });
  document.querySelector(".decision h3").textContent = screen.title;
  document.querySelector(".decision p").textContent = screen.copy;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    pair.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 260 });
  }
}
screenButtons.forEach((button) => button.addEventListener("click", () => showScreen(button.dataset.screen)));
document.querySelector("#see-table").addEventListener("click", () => showScreen("compare"));

const dialog = document.querySelector("dialog");
const viewport = dialog.querySelector(".viewport");
const photo = dialog.querySelector("img");
const magnify = document.querySelector("#magnify");
let offset = 0;
function positionPhoto() {
  viewport.scrollTo(0, offset * photo.clientHeight);
}
document.querySelectorAll("[data-image]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    offset = Number(link.style.getPropertyValue("--y")) / 16000;
    viewport.classList.toggle("full", link.href.includes("-full.webp"));
    viewport.classList.remove("large");
    magnify.textContent = "Zoom in";
    photo.alt = link.querySelector("img")?.alt || "Full homepage on " + link.textContent.trim();
    photo.onload = () => {
      viewport.style.setProperty("--natural", photo.naturalWidth + "px");
      positionPhoto();
    };
    photo.src = link.href;
    dialog.showModal();
    if (photo.complete) positionPhoto();
  });
});
magnify.addEventListener("click", () => {
  offset = viewport.scrollTop / (photo.clientHeight || 1);
  magnify.textContent = viewport.classList.toggle("large") ? "Fit image" : "Zoom in";
  positionPhoto();
});
document.querySelector("#close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const chapters = [...document.querySelectorAll("nav a")];
const chapterToggle = document.querySelector(".chapter-toggle");
const compactNav = matchMedia("(max-width: 960px)");
function closeChapters() {
  chapterToggle.setAttribute("aria-expanded", "false");
}
function configureChapters() {
  closeChapters();
  chapterToggle.hidden = !compactNav.matches;
}
compactNav.addEventListener("change", configureChapters);
configureChapters();
chapterToggle.addEventListener("click", () => {
  const opening = chapterToggle.getAttribute("aria-expanded") !== "true";
  chapterToggle.setAttribute("aria-expanded", opening);
  if (opening && document.querySelector("#chapters").getBoundingClientRect().bottom > innerHeight) {
    chapterToggle.scrollIntoView({ block: "start", behavior: "instant" });
  }
});
document.addEventListener("click", (event) => {
  if (chapterToggle.getAttribute("aria-expanded") === "true" && !chapterToggle.contains(event.target)) {
    closeChapters();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && chapterToggle.getAttribute("aria-expanded") === "true") {
    closeChapters();
    chapterToggle.focus();
  }
});
document.querySelector("nav").addEventListener("focusout", (event) => {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeChapters();
});
let current;
function highlightChapter() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const active = atEnd
    ? chapters.at(-1)
    : chapters.filter((link) => document.querySelector(link.hash).getBoundingClientRect().top <= 125).pop();
  if (current === active) return;
  current?.removeAttribute("aria-current");
  current = active;
  chapterToggle.querySelector("span").textContent = active?.textContent.trim() || "Chapters";
  if (!active) return;
  active.setAttribute("aria-current", "location");
}
window.addEventListener("scroll", highlightChapter, { passive: true });
window.addEventListener("resize", highlightChapter);
highlightChapter();

const formats = [
  [
    "Data Analytics roles",
    "Data Analytics roles 1080x1080.jpg",
    "Data Analytics roles 1080x1920.jpg",
    "Data Analytics roles 1920x1080.jpg",
  ],
  [
    "From Non-Tech to Data Analytics",
    "From Non-Tech to Data Analytics.jpg",
    "From Non-Tech to Data Analytics 1080x1920.jpg",
    "From Non-Tech to Data Analytics 1920x1080.jpg",
  ],
  [
    "Google Search",
    "Google Search 1080x1080.jpg",
    "Google Search 1080x1920.jpg",
    "Google Search_1920x1080.jpg",
  ],
  ["KBC", "KBC Style.png", "KBC Style_1080x1920.png", "KBC Style 1920x1080.png"],
  ["News Paper", "Newspaper 1080x1080.png", "News Paper 1080x1920.png", "News Paper 1920x1080.png"],
  [
    "What if You Could",
    "What if You Could.png",
    "What if You Could_1080x1920.png",
    "What if You Could 1920x1080.png",
  ],
];
const gallery = document.querySelector(".campaign-grid");
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) =>
  button.addEventListener("click", () => {
    const format = button.dataset.filter;
    filters.forEach((b) => b.setAttribute("aria-pressed", b === button));
    gallery.dataset.format = format;
    gallery.querySelectorAll("figure").forEach((card, i) => {
      const files = formats[i];
      const file = files[{ square: 1, portrait: 2, landscape: 3 }[format]];
      const src = "assets/ad/" + encodeURIComponent(files[0]) + "/" + encodeURIComponent(file);
      card.querySelector("a").href = src;
      card.querySelector("img").src = format === "square" ? "assets/analytics/campaign-" + i + ".webp" : src;
    });
  }),
);

document.querySelectorAll(".switcher").forEach((group) => {
  const controls = group.querySelectorAll("[data-pick]");
  const views = group.querySelectorAll(".view");
  controls.forEach((button, index) => {
    button.addEventListener("click", () => {
      controls.forEach((control) => control.setAttribute("aria-pressed", control === button));
      views.forEach((view, i) => {
        view.hidden = i !== index;
      });
    });
  });
});

document.querySelectorAll("[data-flow]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-flow]").forEach((control) => {
      control.setAttribute("aria-pressed", control === button);
    });
    document.querySelectorAll("[data-flow-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.flowPanel !== button.dataset.flow;
    });
  });
});

const gridMode = document.querySelector("#grid-mode");
gridMode.addEventListener("change", () => {
  const mobile = gridMode.value === "4";
  document.querySelector(".grid-preview").classList.toggle("mobile", mobile);
  document.querySelector("#grid-info").textContent = mobile
    ? "4 columns with 16 px gaps. Details open below the row on smaller screens."
    : "12 columns with 24 px gaps. The table can show a full description.";
});

const stateButtons = document.querySelectorAll("[data-state]");
const feedback = document.querySelector("#feedback");
const retry = feedback.querySelector("button");
const messages = {
  Loading: "Loading the comparison…",
  Empty: "There are no courses to compare yet.",
  Error: "The course details couldn’t load. Check your connection and try again.",
};
let pending;
function renderState(state) {
  clearTimeout(pending);
  const ready = state === "Ready";
  stateButtons.forEach((button) => button.setAttribute("aria-pressed", button.dataset.state === state));
  document.querySelector("#loaded").hidden = !ready;
  feedback.hidden = ready;
  feedback.classList.toggle("loading", state === "Loading");
  feedback.querySelector("p").textContent = messages[state] || "";
  retry.hidden = state === "Loading";
  retry.textContent = state === "Empty" ? "Show example courses" : "Try again";
}
stateButtons.forEach((button) => button.addEventListener("click", () => renderState(button.dataset.state)));
retry.addEventListener("click", () => {
  renderState("Loading");
  pending = setTimeout(() => {
    renderState("Ready");
    if (document.activeElement === document.body)
      document.querySelector("#loaded summary").focus({ preventScroll: true });
  }, 750);
});
