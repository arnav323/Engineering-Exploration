
// ======================================
// CYBERFUNK E-PORTFOLIO
// COMPLETE UPDATED JAVASCRIPT
// ======================================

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

    function showSlide(index) {

        if (!slides.length) return;

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        if (dotsContainer) {
            dotsContainer.querySelectorAll("button").forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
            });
        }

        if (pageCount) {
            pageCount.textContent =
                `${String(current + 1).padStart(2, "0")} / ` +
                `${String(slides.length).padStart(2, "0")}`;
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
    // VIDEO PLACEHOLDER + MUTED DEFAULT
    // ======================================

    document.querySelectorAll(".media-frame").forEach((frame) => {

        const video = frame.querySelector("video");

        if (!video) return;

        // Start every video muted
        video.defaultMuted = true;
        video.muted = true;
        video.volume = 0;

        video.setAttribute("muted", "");

        // Detect video source
        const videoSource = video.getAttribute("src");

        if (videoSource && videoSource.trim() !== "") {

            frame.classList.add("has-video");

        }

    });


    // ======================================
    // FUTURISTIC HUD CURSOR ENGINE
    // ======================================

    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (finePointer) {

        // Remove any old cursor elements
        document.querySelectorAll(
            ".cursor-aura, .cursor-hud"
        ).forEach(element => element.remove());

        // Create new HUD cursor
        const cursor = document.createElement("div");

        cursor.className = "cursor-hud";

        document.body.appendChild(cursor);


        // Neon particle colours
        const colors = [
            "#00f5ff",
            "#ff35d3",
            "#a855ff",
            "#eaff00"
        ];

        let particleCount = 0;
        let lastTrail = 0;


        // Cursor movement
        document.addEventListener("pointermove", (event) => {

            cursor.style.left = `${event.clientX}px`;
            cursor.style.top = `${event.clientY}px`;

            cursor.classList.add("visible");


            // Limit particle creation
            const now = performance.now();

            if (now - lastTrail < 25) return;

            lastTrail = now;


            // Create neon particle
            const particle = document.createElement("div");

            particle.className = "cursor-trail";

            const color =
                colors[particleCount % colors.length];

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


        // Cursor click animation
        document.addEventListener("pointerdown", () => {
            cursor.classList.add("clicking");
        });

        document.addEventListener("pointerup", () => {
            cursor.classList.remove("clicking");
        });


        // Hide cursor when leaving the page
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

    showSlide(0);

    console.log("CYBERFUNK PORTFOLIO INITIALIZED ⚡");

});
