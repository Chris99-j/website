/* =====================================================
   PARTICLES.JS
   Canvas Particle Background
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const canvas = document.getElementById("particles");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];

    const mouse = {
        x: null,
        y: null,
        radius: 120
    };

    function resizeCanvas() {

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    document.addEventListener("mousemove", (e) => {

        mouse.x = e.clientX;
        mouse.y = e.clientY;

    });

    class Particle {

        constructor() {

            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;

            this.size = Math.random() * 2 + 1;

            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;

        }

        update() {

            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width)
                this.speedX *= -1;

            if (this.y < 0 || this.y > canvas.height)
                this.speedY *= -1;

            if (mouse.x && mouse.y) {

                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius) {

                    this.x -= dx * 0.01;
                    this.y -= dy * 0.01;

                }

            }

        }

        draw() {

            ctx.beginPath();

            ctx.arc(

                this.x,
                this.y,
                this.size,
                0,
                Math.PI * 2

            );

            ctx.fillStyle = "rgba(94,234,212,.8)";

            ctx.fill();

        }

    }

    function init() {

        particles = [];

        const numberOfParticles = Math.floor(

            (canvas.width * canvas.height) / 18000

        );

        for (let i = 0; i < numberOfParticles; i++) {

            particles.push(new Particle());

        }

    }

    function connectParticles() {

        for (let a = 0; a < particles.length; a++) {

            for (let b = a + 1; b < particles.length; b++) {

                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;

                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {

                    ctx.beginPath();

                    ctx.strokeStyle =
                        `rgba(94,234,212,${1 - distance / 120})`;

                    ctx.lineWidth = 0.5;

                    ctx.moveTo(
                        particles[a].x,
                        particles[a].y
                    );

                    ctx.lineTo(
                        particles[b].x,
                        particles[b].y
                    );

                    ctx.stroke();

                }

            }

        }

    }

    function animate() {

        ctx.clearRect(

            0,
            0,
            canvas.width,
            canvas.height

        );

        particles.forEach(particle => {

            particle.update();

            particle.draw();

        });

        connectParticles();

        requestAnimationFrame(animate);

    }

    init();

    animate();

});