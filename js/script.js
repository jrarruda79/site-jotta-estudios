
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // MENU RESPONSIVO
    // =====================================

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".navigation");

    if (menuToggle && navigation) {

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");

        function fecharMenu() {
            navigation.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");
        }

        menuToggle.addEventListener("click", () => {

            const aberto = navigation.classList.toggle("active");

            menuToggle.classList.toggle("active", aberto);
            menuToggle.setAttribute("aria-expanded", String(aberto));
            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );

        });

        navigation.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", fecharMenu);
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                fecharMenu();
            }
        });
    }


    // =====================================
    // CARROSSEL DO PORTFÓLIO
    // =====================================

    const track = document.querySelector(".portfolio-grid");
    const prev = document.querySelector(".portfolio-prev");
    const next = document.querySelector(".portfolio-next");
    const indicators = document.querySelector(".portfolio-indicators");

    if (track && prev && next && indicators) {

        const cards = Array.from(
            track.querySelectorAll(".portfolio-card")
        );

        let currentIndex = 0;
        let autoTimer = null;
        let scrollTimeout = null;

        function visibleCards() {
            return window.innerWidth <= 768 ? 1 : 2;
        }

        function maxIndex() {
            return Math.max(0, cards.length - visibleCards());
        }

        function stepSize() {
            if (!cards.length) return 0;

            const gap = parseFloat(
                getComputedStyle(track).gap
            ) || 0;

            return cards[0].getBoundingClientRect().width + gap;
        }

        function updateIndicators() {

            const dots = indicators.querySelectorAll(".portfolio-dot");

            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === currentIndex);
            });

            prev.disabled = currentIndex === 0;
            next.disabled = currentIndex === maxIndex();
        }

        function goTo(index) {

            currentIndex = Math.max(
                0,
                Math.min(index, maxIndex())
            );

            track.scrollTo({
                left: stepSize() * currentIndex,
                behavior: "smooth"
            });

            updateIndicators();
        }

        function stopAuto() {
            clearInterval(autoTimer);
            autoTimer = null;
        }

        function startAuto() {

            stopAuto();

            if (maxIndex() === 0) return;

            autoTimer = setInterval(() => {

                const nextIndex = currentIndex >= maxIndex()
                    ? 0
                    : currentIndex + 1;

                goTo(nextIndex);

            }, 4000);
        }

        function createIndicators() {

            indicators.innerHTML = "";

            for (let i = 0; i <= maxIndex(); i++) {

                const dot = document.createElement("button");

                dot.type = "button";
                dot.className = "portfolio-dot";
                dot.setAttribute("aria-label", `Projeto ${i + 1}`);

                dot.addEventListener("click", () => {
                    stopAuto();
                    goTo(i);
                    startAuto();
                });

                indicators.appendChild(dot);
            }

            updateIndicators();
        }

        // SETA ANTERIOR
        prev.addEventListener("click", () => {

            stopAuto();

            goTo(currentIndex <= 0
                ? maxIndex()
                : currentIndex - 1
            );

            startAuto();
        });

        // PRÓXIMA SETA
        next.addEventListener("click", () => {

            stopAuto();

            goTo(currentIndex >= maxIndex()
                ? 0
                : currentIndex + 1
            );

            startAuto();
        });

        // ATUALIZA AO DESLIZAR
        track.addEventListener("scroll", () => {

            clearTimeout(scrollTimeout);

            scrollTimeout = setTimeout(() => {

                const step = stepSize();

                if (step > 0) {

                    currentIndex = Math.max(
                        0,
                        Math.min(
                            Math.round(track.scrollLeft / step),
                            maxIndex()
                        )
                    );

                    updateIndicators();
                }

            }, 100);
        });

        // INTERAÇÃO MANUAL
        track.addEventListener("pointerdown", stopAuto);

        track.addEventListener("pointerup", startAuto);
        track.addEventListener("pointercancel", startAuto);

        track.addEventListener("mouseenter", stopAuto);
        track.addEventListener("mouseleave", startAuto);

        // REDIMENSIONAMENTO
        window.addEventListener("resize", () => {

            stopAuto();

            currentIndex = 0;
            track.scrollLeft = 0;

            createIndicators();
            startAuto();
        });

        // INICIALIZAÇÃO
        createIndicators();
        startAuto();
    }


    // =====================================
    // WHATSAPP
    // =====================================

    const whatsappNumber = "5532998708012";

    const whatsappMessage =
        "Olá! Conheci a Jotta Estúdios pelo site e gostaria de solicitar um orçamento para um projeto digital.";

    document.querySelectorAll(".whatsapp-link").forEach(link => {

        link.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        link.target = "_blank";
        link.rel = "noopener noreferrer";

    });


    // =====================================
    // ANO AUTOMÁTICO
    // =====================================

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});
