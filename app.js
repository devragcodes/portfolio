// Add new work here. Every card below is rendered from this array.
const projects = [
  {
    number: "P.01",
    title: "Ironlog",
    type: "Gym Tracker",
    tagline: "The first step of my developer era.",
    preview: "Live gym tracker — log sets, reps, weight, rest timer, 59-exercise guide →",
    description: "A live gym-tracking web app — log sets, reps and weight, a 59-exercise guide with animated GIFs, rest timer and swipe navigation. Built, shipped and used for real.",
    tech: ["HTML", "CSS", "JavaScript", "ExerciseDB API", "localStorage"],
    liveUrl: "https://devragcodes.github.io/gym-tracker/",
    codeUrl: "https://github.com/devragcodes/gym-tracker",
    proof: "59 exercises, live on GitHub Pages."
  }
];

/* Example object for a future project:
{
  number: "P.02",
  title: "Project name",
  type: "Project type",
  tagline: "One line about the project.",
  description: "What it does and how it was built.",
  tech: ["HTML", "CSS", "JavaScript"],
  liveUrl: "https://example.com/",
  codeUrl: "https://github.com/username/project",
  proof: "A concise, verifiable detail."
}
*/

const projectList = document.querySelector("#project-list");
const portrait = document.querySelector("#portrait");
const hero = document.querySelector(".hero");
const heroTitle = document.querySelector(".hero-title");
const titleSlot = document.querySelector(".hero-title-slot");
const fullWord = document.querySelector(".hero-word-full");
const shortWord = document.querySelector(".hero-word-short");
const glassHeader = document.querySelector("#glass-header");
const heroPhoto = document.querySelector(".hero-photo img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function renderProjects() {
  if (!projectList) return;

  projectList.innerHTML = projects.map((project, index) => {
    const panelId = `project-panel-${index + 1}`;
    const tech = project.tech.map((item) => `<li>${item}</li>`).join("");
    return `
      <article class="project-card" data-reveal>
        <button class="project-toggle" type="button" aria-expanded="false" aria-controls="${panelId}">
          <span class="project-code">${project.number}</span>
          <span class="project-title">
            <strong>${project.title}</strong>
            <small>${project.tagline}</small>
            ${project.preview ? `<span class="project-preview">${project.preview}</span>` : ""}
            <span class="project-type">${project.type}</span>
          </span>
          <span class="project-open-icon" aria-hidden="true">+</span>
        </button>
        <div class="project-panel" id="${panelId}" hidden>
          <p class="project-description">${project.description}</p>
          <div class="project-bottom">
            <ul class="tech-list" aria-label="Technologies">${tech}</ul>
            <div class="project-actions">
              <a class="text-link" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live <span aria-hidden="true">↗</span></a>
              <a class="text-link" href="${project.codeUrl}" target="_blank" rel="noopener noreferrer">Code <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <p class="project-proof">${project.proof}</p>
        </div>
      </article>`;
  }).join("");

  projectList.querySelectorAll(".project-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      const panel = card.querySelector(".project-panel");
      const opening = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(opening));
      card.classList.toggle("is-expanded", opening);
      if (opening) {
        panel.hidden = false;
        panel.classList.remove("is-opening");
        requestAnimationFrame(() => panel.classList.add("is-opening"));
      } else {
        panel.classList.remove("is-opening");
        panel.hidden = true;
      }
    });
  });
}

renderProjects();

if (portrait) {
  portrait.addEventListener("error", () => portrait.classList.add("photo-missing"), { once: true });
}

const revealItems = document.querySelectorAll("[data-reveal]");
revealItems.forEach((item, index) => item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 85}ms`));
document.documentElement.classList.add("js-ready");

if (reduceMotion.matches || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
}

const rubberHeading = document.querySelector("[data-rubber-band]");
if (rubberHeading && !reduceMotion.matches && "IntersectionObserver" in window) {
  let rubberIsVisible = false;
  const rubberObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !rubberIsVisible) {
        rubberIsVisible = true;
        rubberHeading.classList.add("rubber-band-enter");
      } else if (!entry.isIntersecting && rubberIsVisible) {
        rubberIsVisible = false;
        rubberHeading.classList.remove("rubber-band-enter");
      }
    });
  }, { threshold: 0.35 });
  rubberObserver.observe(rubberHeading);
}
if (rubberHeading) {
  let rubberReplay;
  const replayRubberBand = () => {
    if (reduceMotion.matches || typeof rubberHeading.animate !== "function") return;
    rubberReplay?.cancel();
    rubberReplay = rubberHeading.animate([
      { transform: "scaleX(.84) scaleY(.96)" },
      { transform: "scaleX(1.04) scaleY(.985)" },
      { transform: "scaleX(.97) scaleY(1.02)" },
      { transform: "scaleX(1) scaleY(1)" }
    ], { duration: 900, easing: "cubic-bezier(.34,1.56,.64,1)", fill: "none" });
  };
  rubberHeading.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") replayRubberBand();
  });
  rubberHeading.addEventListener("click", replayRubberBand);
}

let titleHome = { x: 0, y: 0, fontSize: 100 };
let scrollFrame = 0;

function measureTitle() {
  if (!titleSlot || !heroTitle) return;
  const slotRect = titleSlot.getBoundingClientRect();
  titleHome = {
    x: slotRect.left,
    y: slotRect.top + window.scrollY,
    fontSize: parseFloat(getComputedStyle(heroTitle).fontSize) || 100
  };
  updateScrollAnimation();
}

function updateScrollAnimation() {
  scrollFrame = 0;
  if (!heroTitle || !hero) return;
  const maxScroll = 440;
  const rawProgress = reduceMotion.matches ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
  const progress = rawProgress * rawProgress * (3 - 2 * rawProgress);
  const targetX = window.innerWidth <= 760 ? 22 : 30;
  const targetY = 20;
  const targetFontSize = window.innerWidth <= 760 ? 34 : 39;
  const startY = titleHome.y - window.scrollY;
  const x = titleHome.x * (1 - progress) + targetX * progress;
  const y = startY * (1 - progress) + targetY * progress;
  const scale = 1 + ((targetFontSize / titleHome.fontSize) - 1) * progress;

  heroTitle.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  fullWord.style.opacity = String(1 - progress);
  shortWord.style.opacity = String(progress);
  glassHeader.style.opacity = String(progress);
  glassHeader.classList.toggle("is-visible", progress > 0.04);

  if (!reduceMotion.matches) {
    const heroTravel = Math.min(48, Math.max(0, window.scrollY * 0.105));
    heroPhoto.style.transform = `translate3d(0, ${heroTravel}px, 0)`;
  } else {
    heroPhoto.style.transform = "none";
  }
}

function requestScrollUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollAnimation);
}

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", measureTitle, { passive: true });
if ("ResizeObserver" in window && titleSlot) {
  new ResizeObserver(measureTitle).observe(titleSlot);
}
if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", requestScrollUpdate);
measureTitle();
