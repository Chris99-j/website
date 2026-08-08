/* =====================================================
   CURSOR.JS
   Premium Cursor
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cursor = document.querySelector(".cursor");

    // Hide on touch devices
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {

        cursor.style.display = "none";
        return;

    }

    let mouseX = 0;
    let mouseY = 0;

    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

    });

    function animateCursor() {

        currentX += (mouseX - currentX) * 0.15;
        currentY += (mouseY - currentY) * 0.15;

        cursor.style.left = `${currentX}px`;
cursor.style.top = `${currentY}px`;

        requestAnimationFrame(animateCursor);

    }

    animateCursor();

    // Expand on hover
    const hoverItems = document.querySelectorAll(
        "a, button, .btn, .project-card, .skill-card, input, textarea"
    );

    hoverItems.forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.classList.add("cursor-hover");

        });

        item.addEventListener("mouseleave", () => {

            cursor.classList.remove("cursor-hover");

        });

    });

});