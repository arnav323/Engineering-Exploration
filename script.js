
document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // SLIDE NAVIGATION
    // ======================================

    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.querySelector(".page-dots");
    const pageCount = document.getElementById("pageCount");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    let current = 0;

    function pauseInactiveVideos() {
        slides.forEach((slide, index) => {
            if (index !== current) {
                slide.querySelectorAll("video").forEach(video => {
                    video.pause();
                });
            }
        });
    }

    function showSlide(index) {
        if (!slides.length) return;

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        pauseInactiveVideos();

        if (dotsContainer) {
            dotsContainer.querySelectorAll("button").forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
                dot.setAttribute(
                    "aria-current",
                    i === current ? "page" : "false"
                );
            });
        }

        if (pageCount) {
            pageCount.textContent =
                `${String(current + 1).padStart(2, "0")} / ` +
                `${String(slides.length).padStart(2, "0")}`;
        }
    }

    // Navigation dots

    if (dotsContainer && slides.length) {
        dotsContainer.innerHTML = "";

        slides.forEach((slide, index) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.setAttribute("aria-label", `Go to page ${index + 1}`);
            dot.addEventListener("click", () => showSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    prevBtn?.addEventListener("click", () => showSlide(current - 1));
    nextBtn?.addEventListener("click", () => showSlide(current + 1));

    // Keyboard navigation

    document.addEventListener("keydown", event => {
        if (
            event.target.matches("input, textarea, select") ||
            event.target.isContentEditable
        ) return;

        if (event.key === "ArrowRight") showSlide(current + 1);
        if (event.key === "ArrowLeft") showSlide(current - 1);
    });

    // ======================================
    // MUTED VIDEOS + PLAY/PAUSE BUTTONS
    // ======================================

    document.querySelectorAll(".media-frame video").forEach(video => {

        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;

        video.removeAttribute("autoplay");
        video.removeAttribute("loop");
        video.removeAttribute("controls");

        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");

        const frame = video.closest(".media-frame");

        if (!frame) return;

        // Create play/pause button

        const button = document.createElement("button");

        button.type = "button";
        button.className = "video-toggle";
        button.textContent = "▶";
        button.setAttribute("aria-label", "Play video");

        frame.appendChild(button);

        button.addEventListener("click", async () => {

            video.muted = true;
            video.volume = 0;

            if (video.paused) {
                try {
                    await video.play();
                } catch (error) {
                    console.error("Video playback failed:", error);
                }
            } else {
                video.pause();
            }

        });

        video.addEventListener("play", () => {
            button.textContent = "Ⅱ";
            button.classList.add("playing");
            button.setAttribute("aria-label", "Pause video");
        });

        video.addEventListener("pause", () => {
            button.textContent = "▶";
            button.classList.remove("playing");
            button.setAttribute("aria-label", "Play video");
        });

        // Prevent unmuting

        video.addEventListener("volumechange", () => {
            if (!video.muted || video.volume !== 0) {
                video.muted = true;
                video.volume = 0;
            }
        });

    });

    // ======================================
    // FUTURISTIC HUD CURSOR + PARTICLES
    // ======================================

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (finePointer) {

        const cursor = document.createElement("div");
        cursor.className = "cursor-hud";
        document.body.appendChild(cursor);

        let lastTrail = 0;
        let particleIndex = 0;

        const particleColors = [
            "#00f5ff",
            "#ff35d3",
            "#eaff00",
            "#a855ff"
        ];

        document.addEventListener("pointermove", event => {

            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;
            cursor.classList.add("visible");

            if (reducedMotion) return;

            const now = performance.now();

            if (now - lastTrail < 28) return;

            lastTrail = now;

            const particle = document.createElement("div");
            particle.className = "cursor-trail";

            const color =
                particleColors[particleIndex % particleColors.length];

            const size = 3 + Math.random() * 6;

            particle.style.left = `${event.clientX}px`;
            particle.style.top = `${event.clientY}px`;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.background = color;
            particle.style.boxShadow =
                `0 0 8px ${color}, 0 0 18px ${color}`;

            document.body.appendChild(particle);

            particle.addEventListener("animationend", () => {
                particle.remove();
            }, { once: true });

            particleIndex++;
        });

        document.addEventListener("pointerdown", () => {
            cursor.classList.add("clicking");
        });

        document.addEventListener("pointerup", () => {
            cursor.classList.remove("clicking");
        });

        document.addEventListener("pointerleave", () => {
            cursor.classList.remove("visible");
        });
    }

    // ======================================
    // INITIALIZE
    // ======================================

    showSlide(0);

    console.log("CYBERFUNK PORTFOLIO INITIALIZED ⚡");

});
