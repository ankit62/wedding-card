
const navigationEntry = performance.getEntriesByType("navigation")[0];
const isPageRefresh = navigationEntry?.type === "reload";

if (isPageRefresh && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

document.addEventListener("DOMContentLoaded", () => {
  if (isPageRefresh) {
    window.scrollTo(0, 0);
  }

  const revealScenes = document.querySelectorAll(".hero--reveal");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealScenes.forEach((scene) => scene.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    revealScenes.forEach((scene) => revealObserver.observe(scene));
  }

  const videoScene = document.getElementById("video-scene");
  const video = document.getElementById("hero-video");

  if (videoScene && video) {
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.8) {
            video.play().catch((error) => {
              console.warn("Video playback could not start:", error);
            });
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: [0, 0.8, 1]
      }
    );

    videoObserver.observe(videoScene);
  }
});
