const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}


/* Hero typewriter animation */
(() => {
  const heading = document.querySelector("[data-typewriter]");
  const hero = document.querySelector(".hero");
  const visualCard = document.querySelector(".hero-visual .visual-card");

  if (!heading || !hero) return;

  const text = heading.getAttribute("data-typewriter") || heading.textContent.trim();
  const chars = Array.from(text);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const highlightGraph = () => {
    if (!visualCard) return;

    visualCard.classList.remove("signal-highlight");
    void visualCard.offsetWidth;
    visualCard.classList.add("signal-highlight");
  };

  const resetGraphHighlight = () => {
    if (!visualCard) return;
    visualCard.classList.remove("signal-highlight");
  };

  if (prefersReducedMotion) {
    heading.textContent = text;
    highlightGraph();
    return;
  }

  const START_DELAY_MS = 200;
  const TYPE_DURATION_MS = 2000;
  const LOOP_PAUSE_MS = 10000;
  const STEP_MS = TYPE_DURATION_MS / Math.max(chars.length, 1);

  let timers = [];
  let isHeroActive = false;
  let isTyping = false;

  const clearTimers = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
  };

  const schedule = (callback, delay) => {
    const timer = window.setTimeout(callback, delay);
    timers.push(timer);
    return timer;
  };

  const showFullHeading = () => {
    heading.textContent = text;
    heading.classList.remove("is-typing");
    isTyping = false;
  };

  const typeOnce = () => {
    if (!isHeroActive || isTyping) return;

    clearTimers();
    resetGraphHighlight();

    isTyping = true;
    heading.textContent = "";
    heading.classList.add("is-typing");

    chars.forEach((character, index) => {
      schedule(() => {
        if (!isHeroActive) {
          showFullHeading();
          return;
        }

        heading.textContent += character;

        if (index === chars.length - 1) {
          heading.classList.remove("is-typing");
          isTyping = false;
          highlightGraph();

          if (isHeroActive) {
            schedule(typeOnce, LOOP_PAUSE_MS);
          }
        }
      }, Math.round((index + 1) * STEP_MS));
    });
  };

  const startLoop = () => {
    if (isHeroActive) return;

    isHeroActive = true;
    clearTimers();
    resetGraphHighlight();

    heading.textContent = "";
    heading.classList.add("is-typing");
    schedule(typeOnce, START_DELAY_MS);
  };

  const stopLoop = () => {
    if (!isHeroActive && !isTyping) return;

    isHeroActive = false;
    clearTimers();
    showFullHeading();
    resetGraphHighlight();
  };

  const observer = new IntersectionObserver((entries) => {
    const entry = entries[0];
    const shouldRun = entry.isIntersecting && entry.intersectionRatio >= 0.36;

    if (shouldRun) {
      startLoop();
    } else if (!entry.isIntersecting || entry.intersectionRatio <= 0.08) {
      stopLoop();
    }
  }, { threshold: [0, 0.08, 0.36, 0.7] });

  window.addEventListener("DOMContentLoaded", () => {
    heading.textContent = "";
    observer.observe(hero);

    const rect = hero.getBoundingClientRect();
    const heroVisibleOnLoad = rect.top < window.innerHeight * 0.66 && rect.bottom > window.innerHeight * 0.22;

    if (heroVisibleOnLoad) {
      startLoop();
    } else {
      showFullHeading();
    }
  });
})();
