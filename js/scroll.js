/* =====================================================
   SCROLL.JS
   Scroll Reveal & Navbar Effects
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // Elements to Animate
    // ==========================================

    const revealElements = document.querySelectorAll(

        ".section-title,\
        .hero-content,\
        .hero-profile,\
        .glass-card,\
        .skill-card,\
        .project-card,\
        .contact-form"

    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

    });

    // ==========================================
    // Scroll Reveal
    // ==========================================

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(element => {

        observer.observe(element);

    });

    // ==========================================
    // Navbar Background on Scroll
    // ==========================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            navbar.classList.add("navbar-scrolled");

        } else {

            navbar.classList.remove("navbar-scrolled");

        }

    });

    // ==========================================
    // Smooth Scrolling
    // ==========================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {

        anchor.addEventListener("click", function (e) {

            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            target.scrollIntoView({

                behavior: "smooth",
                block: "start"

            });

        });

    });

});