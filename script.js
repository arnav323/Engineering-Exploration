
// ======================================
// CYBERFUNK E-PORTFOLIO
// COMPLETE JAVASCRIPT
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

    // Check required elements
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


    // ======================================
    // CREATE NAVIGATION DOTS
    // ======================================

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

    const dots = dotsContainer.querySelectorAll("button");


    // ======================================
    // SHOW SLIDE
    // ======================================

    function showSlide(index) {

        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle(
                "active",
                i === current
            );

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle(
                "active",
                i === current
            );

        });

        pageCount.textContent =
            `${String(current + 1).padStart(2, "0")} / ` +
            `${String(slides.length).padStart(2, "0")}`;

    }


    // ======================================
    // PREVIOUS BUTTON
    // ======================================

    prevBtn.addEventListener("click", () => {

        showSlide(current - 1);

    });


    // ======================================
    // NEXT BUTTON
    // ======================================

    nextBtn.addEventListener("click", () => {

        showSlide(current + 1);

    });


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
    // VIDEO PLACEHOLDER HANDLING
    // ======================================

    document.querySelectorAll(".media-frame").forEach((frame) => {

        const video = frame.querySelector("video");

        if (!video) return;

        const videoSource = video.getAttribute("src");

        if (videoSource && videoSource.trim() !== "") {

            frame.classList.add("has-video");

        }

    });


    // ======================================
    // CYBER CURSOR ENGINE
    // ======================================

    const isTouchDevice =
        window.matchMedia("(pointer: coarse)").matches;

    if (!isTouchDevice) {

        // Create glowing cursor aura

        const aura = document.createElement("div");

        aura.className = "cursor-aura";

        document.body.appendChild(aura);


        let lastTrail = 0;
        let particleCount = 0;


        // Neon particle colors

        const colors = [
            "#eaff00",
            "#b44cff",
            "#00f5ff",
            "#ff36d7"
        ];


        // Track cursor movement

        document.addEventListener("pointermove", (event) => {

            // Move cursor aura

            aura.style.left = `${event.clientX}px`;
            aura.style.top = `${event.clientY}px`;

            aura.style.opacity = "1";


            // Limit particle creation

            const now = performance.now();

            if (now - lastTrail < 22) return;

            lastTrail = now;


            // Create particle

            const particle = document.createElement("div");

            particle.className = "cursor-trail";


            // Alternate neon colors

            const color =
                colors[particleCount % colors.length];

            particle.style.background = color;

            particle.style.boxShadow = `
                0 0 8px ${color},
                0 0 18px ${color},
                0 0 30px ${color}
            `;


            // Set particle position

            particle.style.left = `${event.clientX}px`;
            particle.style.top = `${event.clientY}px`;


            // Random particle size

            const size = 4 + Math.random() * 7;

            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;


            // Add to page

            document.body.appendChild(particle);


            // Remove after animation

            particle.addEventListener(
                "animationend",
                () => particle.remove(),
                { once: true }
            );


            particleCount++;

        });


        // Hide aura when cursor leaves

        document.addEventListener("pointerleave", () => {

            aura.style.opacity = "0";

        });


        // Show aura when cursor returns

        document.addEventListener("pointerenter", () => {

            aura.style.opacity = "1";

        });

    }


    // ======================================
    // INITIALIZE WEBSITE
    // ======================================

    showSlide(0);

    console.log(
        "CYBERFUNK PORTFOLIO INITIALIZED ⚡"
    );

});
