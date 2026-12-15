
// ======================================
// CYBERFUNK E-PORTFOLIO
// COMPLETE JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ELEMENTS
    // ======================================

    const slides = document.querySelectorAll(".slide");
    const dotsContainer = document.querySelector(".page-dots");
    const pageCount = document.getElementById("pageCount");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    let current = 0;


    // ======================================
    // SLIDE NAVIGATION
    // ======================================

    function showSlide(index) {

        if (!slides.length) return;

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === current);

            // Pause videos on inactive slides
            const video = slide.querySelector("video");

            if (video && i !== current) {
                video.pause();
            }

        });

        // Update navigation dots
        if (dotsContainer) {

            dotsContainer.querySelectorAll("button").forEach((dot, i) => {

                dot.classList.toggle("active", i === current);

            });

        }

        // Update page counter
        if (pageCount) {

            pageCount.textContent =
                `${String(current + 1).padStart(2, "0")} / ` +
                `${String(slides.length).padStart(2, "0")}`;

        }

        // Play active slide video silently
        const activeVideo = slides[current].querySelector("video");

        if (activeVideo) {

            forceMute(activeVideo);

            const playPromise = activeVideo.play();

            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    // Some browsers may block autoplay.
                    // The video remains muted.
                });
            }

        }

    }


    // ======================================
    // CREATE NAVIGATION DOTS
    // ======================================

    if (slides.length && dotsContainer) {

        dotsContainer.innerHTML = "";

        slides.forEach((slide, index) => {

            const dot = document.createElement("button");

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `Go to page ${index + 1}`
            );

            dot.addEventListener("click", () => {
                showSlide(index);
            });

            dotsContainer.appendChild(dot);

        });

    }


    // ======================================
    // PREVIOUS / NEXT BUTTONS
    // ======================================

    if (prevBtn) {

        prevBtn.addEventListener("click", () => {
            showSlide(current - 1);
        });

    }

    if (nextBtn) {

        nextBtn.addEventListener("click", () => {
            showSlide(current + 1);
        });

    }


    // ======================================
    // KEYBOARD NAVIGATION
    // ======================================

    document.addEventListener("keydown", (event) => {

        if (
            event.target.matches("input, textarea, select") ||
            event.target.isContentEditable
        ) {
            return;
        }

        if (event.key === "ArrowRight") {
            showSlide(current + 1);
        }

        if (event.key === "ArrowLeft") {
            showSlide(current - 1);
        }

    });


    // ======================================
    // PERMANENTLY MUTED VIDEO SETUP
    // ======================================

    function forceMute(video) {

        video.defaultMuted = true;
        video.muted = true;
        video.volume = 0;

        video.setAttribute("muted", "");
        video.removeAttribute("controls");

        video.controls = false;
        video.disablePictureInPicture = true;

    }

    document.querySelectorAll(".media-frame").forEach((frame) => {

        const video = frame.querySelector("video");

        if (!video) return;

        // Set muted immediately
        forceMute(video);

        // Keep video muted if anything attempts to change volume
        video.addEventListener("volumechange", () => {

            if (!video.muted || video.volume !== 0) {
                forceMute(video);
            }

        });

        // Prevent native controls from being enabled
        video.addEventListener("play", () => {
            forceMute(video);
        });

        // Detect whether a video source exists
        const videoSource = video.getAttribute("src");

        if (videoSource && videoSource.trim() !== "") {

            frame.classList.add("has-video");

        }

        // Handle missing or broken video files
        video.addEventListener("error", () => {

            frame.classList.remove("has-video");
            frame.classList.add("video-error");

        });

    });


    // ======================================
    // FUTURISTIC HUD CURSOR
    // ======================================

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (finePointer) {

        // Remove old cursor elements
        document.querySelectorAll(
            ".cursor-aura, .cursor-hud"
        ).forEach((element) => {
            element.remove();
        });

        // Create HUD cursor
        const cursor = document.createElement("div");

        cursor.className = "cursor-hud";

        document.body.appendChild(cursor);


        // Neon particle palette
        const colors = [
            "#00f5ff",
            "#ff35d3",
            "#a855ff",
            "#eaff00"
        ];

        let particleCount = 0;
        let lastTrail = 0;


        // Cursor movement and particle trail
        document.addEventListener("pointermove", (event) => {

            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;

            cursor.classList.add("visible");

            const now = performance.now();

            // Limit particle creation
            if (now - lastTrail < 25) return;

            lastTrail = now;

            const particle = document.createElement("div");

            particle.className = "cursor-trail";

            const color = colors[particleCount % colors.length];

            const size = 3 + Math.random() * 6;

            particle.style.left = `${event.clientX}px`;
            particle.style.top = `${event.clientY}px`;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;

            particle.style.background = color;

            particle.style.boxShadow = `
                0 0 8px ${color},
                0 0 16px ${color},
                0 0 25px ${color}
            `;

            document.body.appendChild(particle);

            // Remove particle after animation
            particle.addEventListener(
                "animationend",
                () => particle.remove(),
                { once: true }
            );

            particleCount++;

        });


        // Click animation
        document.addEventListener("pointerdown", () => {

            cursor.classList.add("clicking");

        });

        document.addEventListener("pointerup", () => {

            cursor.classList.remove("clicking");

        });

        // Hide cursor when pointer leaves the page
        document.addEventListener("pointerleave", (event) => {

            if (!event.relatedTarget) {
                cursor.classList.remove("visible");
            }

        });

        document.addEventListener("pointerenter", () => {

            cursor.classList.add("visible");

        });

    }


    // ======================================
    // INITIALIZE PORTFOLIO
    // ======================================

    if (
        !slides.length ||
        !dotsContainer ||
        !pageCount ||
        !prevBtn ||
        !nextBtn
    ) {
        console.error("Portfolio navigation elements missing!");
        return;
    }

    showSlide(0);

    console.log("CYBERFUNK PORTFOLIO INITIALIZED ⚡");

});
