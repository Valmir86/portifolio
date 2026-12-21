
/* ==================================================
   VALMIR SILVA | PORTFOLIO
   JAVASCRIPT PROFISSIONAL
================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==============================================
       1. ANIMAÇÃO AO ROLAR A PÁGINA
    ============================================== */

    const fadeElements = document.querySelectorAll(".fade-in");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reduceMotion) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    obs.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -40px 0px"
        });

        fadeElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        fadeElements.forEach(element => {
            element.classList.add("show");
        });

    }


    /* ==============================================
       2. BOTÃO VOLTAR AO TOPO
    ============================================== */

    const backToTopBtn = document.getElementById("backToTop");

    if (backToTopBtn) {

        const updateBackToTop = () => {

            const visible = window.scrollY > 300;

            backToTopBtn.classList.toggle("visible", visible);

            backToTopBtn.setAttribute(
                "aria-hidden",
                String(!visible)
            );

        };

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        backToTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth"
            });

        });

        updateBackToTop();

    }


    /* ==============================================
       3. MENU COM DESTAQUE DA SEÇÃO ATUAL
    ============================================== */

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navLinks.forEach(link => {

                        const active =
                            link.getAttribute("href") ===
                            "#" + entry.target.id;

                        if (active) {
                            link.setAttribute("aria-current", "location");
                        } else {
                            link.removeAttribute("aria-current");
                        }

                    });

                }

            });

        }, {
            rootMargin: "-25% 0px -60% 0px"
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

    }


    /* ==============================================
       4. EFEITO 3D NA FOTO
    ============================================== */

    const tilt = document.getElementById("tilt");

    if (tilt && !reduceMotion) {

        const supportsHover = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        if (supportsHover) {

            tilt.addEventListener("mousemove", event => {

                const rect = tilt.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateY = ((x / rect.width) - 0.5) * 12;
                const rotateX = ((y / rect.height) - 0.5) * -12;

                tilt.style.transform =
                    `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

            });

            tilt.addEventListener("mouseleave", () => {

                tilt.style.transform =
                    "rotateX(0deg) rotateY(0deg)";

            });

        }

    }


    /* ==============================================
       5. EFEITO DE DIGITAÇÃO
    ============================================== */

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        const messages = [
            "Desenvolvedor Full Stack.",
            "Criando aplicações web modernas.",
            "Desenvolvimento Frontend e Backend.",
            "Transformando ideias em soluções digitais."
        ];

        let messageIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {

            if (reduceMotion) {

                typingElement.textContent = messages[0];
                return;

            }

            const currentMessage = messages[messageIndex];

            if (!deleting) {

                characterIndex++;

                typingElement.textContent =
                    currentMessage.substring(0, characterIndex);

                if (characterIndex === currentMessage.length) {

                    deleting = true;

                    setTimeout(typeEffect, 1800);
                    return;

                }

            } else {

                characterIndex--;

                typingElement.textContent =
                    currentMessage.substring(0, characterIndex);

                if (characterIndex === 0) {

                    deleting = false;

                    messageIndex =
                        (messageIndex + 1) % messages.length;

                }

            }

            setTimeout(
                typeEffect,
                deleting ? 35 : 65
            );

        }

        typeEffect();

    }


    /* ==============================================
       6. ANO AUTOMÁTICO NO RODAPÉ
    ============================================== */

    const footerBottom = document.querySelector(".footer-bottom");

    if (footerBottom) {

        footerBottom.innerHTML =
            footerBottom.innerHTML.replace(
                /©\s*\d{4}/,
                `© ${new Date().getFullYear()}`
            );

    }

});
