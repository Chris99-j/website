/* =====================================================
   TYPING.JS
   Hero Typing Animation
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const typingElement = document.getElementById("typing");

    if (!typingElement) return;

    const words = [
        "Software Engineer",
        "QA Engineer",
        "Web Developer",
        "Mobile Developer",
        "AI Automation Engineer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typingSpeed = 90;
    const deletingSpeed = 50;
    const delayBetweenWords = 1800;

    function type() {

        const currentWord = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                currentWord.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentWord.length) {

                deleting = true;

                setTimeout(type, delayBetweenWords);

                return;
            }

        } else {

            typingElement.textContent =
                currentWord.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {

                deleting = false;

                wordIndex++;

                if (wordIndex >= words.length) {

                    wordIndex = 0;

                }

            }

        }

        setTimeout(

            type,

            deleting ? deletingSpeed : typingSpeed

        );

    }

    type();

});