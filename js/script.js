
const navigationEntry = performance.getEntriesByType("navigation")[0];
const isPageRefresh = navigationEntry?.type === "reload";

if (isPageRefresh && "scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

document.addEventListener("DOMContentLoaded", () => {
  const weddingCountdownDays = document.getElementById("wedding-countdown-days");
  const weddingCountdownHours = document.getElementById("wedding-countdown-hours");
  const weddingCountdownMinutes = document.getElementById("wedding-countdown-minutes");
  const weddingCountdownSeconds = document.getElementById("wedding-countdown-seconds");

  if (
    weddingCountdownDays && weddingCountdownHours &&
    weddingCountdownMinutes && weddingCountdownSeconds
  ) {
    const updateWeddingCountdown = () => {
      const now = new Date();
      const weddingDay = new Date(2027, 2, 9);
      const totalSeconds = Math.max(0, Math.floor((weddingDay - now) / 1000));
      const secondsPerDay = 24 * 60 * 60;
      const daysRemaining = Math.floor(totalSeconds / secondsPerDay);
      const hoursRemaining = Math.floor((totalSeconds % secondsPerDay) / 3600);
      const minutesRemaining = Math.floor((totalSeconds % 3600) / 60);
      const secondsRemaining = totalSeconds % 60;

      weddingCountdownDays.textContent = String(daysRemaining);
      weddingCountdownHours.textContent = String(hoursRemaining).padStart(2, "0");
      weddingCountdownMinutes.textContent = String(minutesRemaining).padStart(2, "0");
      weddingCountdownSeconds.textContent = String(secondsRemaining).padStart(2, "0");

      if (totalSeconds > 0) {
        window.setTimeout(updateWeddingCountdown, 1000 - (Date.now() % 1000));
      }
    };

    updateWeddingCountdown();
  }

  if (isPageRefresh) {
    window.scrollTo(0, 0);
  }

  const revealScenes = document.querySelectorAll(".hero--reveal");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const koiScene = document.querySelector(".hero--countdown");
  const koiCanvas = koiScene?.querySelector(".koi-canvas");
  const koiContext = koiCanvas?.getContext("2d");

  if (koiScene && koiCanvas && koiContext) {
    let canvasWidth = 0;
    let canvasHeight = 0;
    let pixelRatio = 1;
    let animationFrame = null;
    let animationActive = false;
    let lastFrameTime = 0;
    let fish = [];

    const resizeKoiCanvas = () => {
      canvasWidth = koiScene.clientWidth;
      canvasHeight = koiScene.clientHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      koiCanvas.width = Math.round(canvasWidth * pixelRatio);
      koiCanvas.height = Math.round(canvasHeight * pixelRatio);
      koiContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const baseLength = Math.max(70, Math.min(canvasWidth * 0.22, 130));
      fish = [
        { x: canvasWidth * 0.22, lane: 0.4, direction: 1, phase: 0.4, size: 1 },
        { x: canvasWidth * 0.75, lane: 0.51, direction: -1, phase: 2.4, size: 0.82 },
        { x: canvasWidth * 0.42, lane: 0.59, direction: 1, phase: 4.1, size: 0.7 }
      ].map((koi, index) => ({
        ...koi,
        length: baseLength * koi.size,
        height: baseLength * koi.size * 0.38,
        speed: 0.65 + index * 0.12
      }));
    };

    const drawKoi = (koi, time, delta) => {
      const length = koi.length;
      const height = koi.height;
      koi.x += koi.direction * koi.speed * delta;

      if (koi.x > canvasWidth - length * 0.55) {
        koi.x = canvasWidth - length * 0.55;
        koi.direction = -1;
      } else if (koi.x < length * 0.55) {
        koi.x = length * 0.55;
        koi.direction = 1;
      }

      const y = canvasHeight * koi.lane +
        Math.sin(time * 0.0012 + koi.phase) * height * 0.18;

      koiContext.save();
      koiContext.translate(koi.x, y);
      koiContext.scale(koi.direction, 1);
      koiContext.rotate(Math.sin(time * 0.002 + koi.phase) * 0.04);

      const tailWag = Math.sin(time * 0.013 + koi.phase) * 0.3;
      koiContext.save();
      koiContext.translate(-length * 0.37, 0);
      koiContext.rotate(tailWag);
      koiContext.fillStyle = "#e97c37";
      koiContext.beginPath();
      koiContext.moveTo(0, 0);
      koiContext.bezierCurveTo(-length * 0.12, -height * 0.25, -length * 0.23, -height * 0.58, -length * 0.34, -height * 0.48);
      koiContext.quadraticCurveTo(-length * 0.27, 0, -length * 0.34, height * 0.48);
      koiContext.bezierCurveTo(-length * 0.23, height * 0.58, -length * 0.12, height * 0.25, 0, 0);
      koiContext.fill();
      koiContext.restore();

      koiContext.fillStyle = "#fff3dc";
      koiContext.strokeStyle = "rgb(24 76 72 / 45%)";
      koiContext.lineWidth = 1;
      koiContext.beginPath();
      koiContext.moveTo(length * 0.48, 0);
      koiContext.bezierCurveTo(length * 0.3, -height * 0.46, -length * 0.23, -height * 0.42, -length * 0.42, 0);
      koiContext.bezierCurveTo(-length * 0.23, height * 0.42, length * 0.3, height * 0.46, length * 0.48, 0);
      koiContext.closePath();
      koiContext.fill();
      koiContext.stroke();

      koiContext.save();
      koiContext.clip();
      koiContext.fillStyle = "#e97c37";
      koiContext.beginPath();
      koiContext.ellipse(length * 0.05, -height * 0.16, length * 0.16, height * 0.23, -0.2, 0, Math.PI * 2);
      koiContext.ellipse(-length * 0.24, height * 0.12, length * 0.13, height * 0.2, 0.2, 0, Math.PI * 2);
      koiContext.fill();
      koiContext.fillStyle = "#d64d3d";
      koiContext.beginPath();
      koiContext.ellipse(-length * 0.08, -height * 0.3, length * 0.07, height * 0.1, 0.15, 0, Math.PI * 2);
      koiContext.fill();
      koiContext.restore();

      koiContext.fillStyle = "rgb(247 218 168 / 90%)";
      koiContext.beginPath();
      koiContext.moveTo(0, -height * 0.08);
      koiContext.quadraticCurveTo(-length * 0.02, -height * 0.43, length * 0.13, -height * 0.35);
      koiContext.quadraticCurveTo(length * 0.18, -height * 0.14, 0, -height * 0.08);
      koiContext.moveTo(0, height * 0.08);
      koiContext.quadraticCurveTo(-length * 0.02, height * 0.43, length * 0.13, height * 0.35);
      koiContext.quadraticCurveTo(length * 0.18, height * 0.14, 0, height * 0.08);
      koiContext.fill();

      koiContext.fillStyle = "#173a37";
      koiContext.beginPath();
      koiContext.arc(length * 0.34, -height * 0.1, 2, 0, Math.PI * 2);
      koiContext.fill();
      koiContext.restore();
    };

    const drawKoiFrame = (time, delta) => {
      koiContext.clearRect(0, 0, canvasWidth, canvasHeight);
      fish.forEach((koi) => drawKoi(koi, time, delta));
    };

    const animateKoi = (time) => {
      if (!animationActive) {
        return;
      }

      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / (1000 / 60), 2)
        : 1;
      lastFrameTime = time;
      drawKoiFrame(time, delta);
      animationFrame = window.requestAnimationFrame(animateKoi);
    };

    const startKoi = () => {
      if (animationActive || prefersReducedMotion) {
        return;
      }
      animationActive = true;
      lastFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animateKoi);
    };

    const stopKoi = () => {
      animationActive = false;
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    resizeKoiCanvas();
    drawKoiFrame(0, 0);
    window.addEventListener("resize", () => {
      resizeKoiCanvas();
      drawKoiFrame(0, 0);
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      const koiObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              startKoi();
            } else {
              stopKoi();
            }
          });
        },
        { threshold: 0 }
      );

      koiObserver.observe(koiScene);
    } else {
      startKoi();
    }
  }

  const petalScene = document.getElementById("scene-1");
  const petalCanvas = petalScene?.querySelector(".petal-canvas");
  const petalContext = petalCanvas?.getContext("2d");

  if (
    petalScene && petalCanvas && petalContext &&
    !prefersReducedMotion
  ) {
    const petalColors = ["#FFFFFF", "#FFF9FB", "#FFE4E1", "#FADADD", "#FFB6C1"];
    const petalCount = 25;
    let canvasWidth = 0;
    let canvasHeight = 0;
    let pixelRatio = 1;
    let animationFrame = null;
    let lastFrameTime = 0;
    let animationActive = false;
    let petals = [];

    const randomBetween = (min, max) => min + Math.random() * (max - min);

    const resetPetal = (petal, startAbove = false) => {
      petal.x = Math.random() * canvasWidth;
      petal.y = startAbove ? randomBetween(-canvasHeight, 0) : -20;
      petal.speed = randomBetween(0.45, 1.15);
      petal.sway = randomBetween(12, 42);
      petal.swaySpeed = randomBetween(0.00045, 0.0011);
      petal.phase = Math.random() * Math.PI * 2;
      petal.rotation = Math.random() * Math.PI * 2;
      petal.rotationSpeed = randomBetween(-0.012, 0.012);
      petal.flipPhase = Math.random() * Math.PI * 2;
      petal.flipSpeed = randomBetween(0.018, 0.04);
      petal.scale = randomBetween(0.4, 0.6);
      petal.opacity = randomBetween(0.75, 0.95);
      petal.color = petalColors[Math.floor(Math.random() * petalColors.length)];
    };

    const resizeCanvas = () => {
      const previousWidth = canvasWidth;
      const previousHeight = canvasHeight;
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      petalCanvas.width = Math.round(canvasWidth * pixelRatio);
      petalCanvas.height = Math.round(canvasHeight * pixelRatio);
      petalContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (previousWidth && previousHeight) {
        petals.forEach((petal) => {
          petal.x = (petal.x / previousWidth) * canvasWidth;
          petal.y = (petal.y / previousHeight) * canvasHeight;
        });
      }
    };

    const updatePetalClip = () => {
      const sceneBounds = petalScene.getBoundingClientRect();
      const topInset = Math.max(0, sceneBounds.top);
      const bottomInset = Math.max(0, window.innerHeight - sceneBounds.bottom);

      petalCanvas.style.clipPath = `inset(${topInset}px 0 ${bottomInset}px 0)`;
      return sceneBounds.bottom > 0 && sceneBounds.top < window.innerHeight;
    };

    const drawPetal = (petal, time, delta) => {
      const sway = Math.sin(time * petal.swaySpeed + petal.phase) * petal.sway;
      const x = petal.x + sway;
      petal.y += petal.speed * delta;
      petal.rotation += petal.rotationSpeed * delta;
      petal.flipPhase += petal.flipSpeed * delta;

      if (petal.y > canvasHeight + 20 || x < -30 || x > canvasWidth + 30) {
        resetPetal(petal);
        return;
      }

      const flipScale = Math.cos(petal.flipPhase);

      petalContext.save();
      petalContext.translate(x, petal.y);
      petalContext.rotate(petal.rotation + Math.sin(petal.phase + time * 0.0005) * 0.18);
      petalContext.scale(petal.scale * flipScale, petal.scale);
      petalContext.globalAlpha = petal.opacity;
      petalContext.fillStyle = petal.color;
      petalContext.beginPath();
      petalContext.moveTo(0, -14);
      petalContext.bezierCurveTo(8, -12, 12, -3, 8, 5);
      petalContext.bezierCurveTo(5, 11, 1, 14, 0, 14);
      petalContext.bezierCurveTo(-3, 10, -10, 5, -9, -3);
      petalContext.bezierCurveTo(-8, -9, -4, -12, 0, -14);
      petalContext.fill();
      petalContext.restore();
    };

    const animatePetals = (time) => {
      if (!animationActive) {
        return;
      }

      if (!updatePetalClip()) {
        stopPetals();
        return;
      }

      const delta = lastFrameTime
        ? Math.min((time - lastFrameTime) / (1000 / 60), 2)
        : 1;
      lastFrameTime = time;
      petalContext.clearRect(0, 0, canvasWidth, canvasHeight);
      petals.forEach((petal) => drawPetal(petal, time, delta));
      animationFrame = window.requestAnimationFrame(animatePetals);
    };

    const startPetals = () => {
      if (animationActive) {
        return;
      }

      animationActive = true;
      lastFrameTime = 0;
      petalCanvas.classList.add("is-active");
      animationFrame = window.requestAnimationFrame(animatePetals);
    };

    const stopPetals = () => {
      animationActive = false;
      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
      petalContext.clearRect(0, 0, canvasWidth, canvasHeight);
      petalCanvas.classList.remove("is-active");
    };

    const updatePetalScope = () => {
      if (updatePetalClip()) {
        startPetals();
      } else {
        stopPetals();
      }
    };

    resizeCanvas();
    petals = Array.from({ length: petalCount }, () => {
      const petal = {};
      resetPetal(petal, true);
      return petal;
    });
    window.addEventListener("resize", () => {
      resizeCanvas();
      updatePetalScope();
    }, { passive: true });
    window.addEventListener("scroll", updatePetalScope, { passive: true });

    if ("IntersectionObserver" in window) {
      const petalObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              updatePetalScope();
            } else {
              stopPetals();
            }
          });
        },
        { threshold: 0 }
      );

      petalObserver.observe(petalScene);
    }

    updatePetalScope();
  }

  const arrivalScene = document.getElementById("arrival-scene");

  if (arrivalScene) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      arrivalScene.classList.add("is-arrived");
    } else {
      const arrivalObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-arrived");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );

      arrivalObserver.observe(arrivalScene);
    }
  }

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
    video.addEventListener("playing", () => {
      video.classList.add("is-playing");
    });

    video.addEventListener("pause", () => {
      video.classList.remove("is-playing");
    });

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
