
document.addEventListener("DOMContentLoaded", () => {
  const videoScene = document.getElementById("video-scene");
  const video = document.getElementById("hero-video");

  if (!videoScene || !video) {
    return;
  }

  const observer = new IntersectionObserver(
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

  observer.observe(videoScene);
});
