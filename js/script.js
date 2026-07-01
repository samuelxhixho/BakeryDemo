document.addEventListener("DOMContentLoaded", () => {


    /* ================= MENU ================= */
    const menuModal = document.querySelector(".menu-modal");
    const openMenuLinks = document.querySelectorAll(".open-menu-btn, .open-menu-link");
    const closeMenuBtn = document.querySelector(".close-menu");

    const nextBtn = document.querySelector(".next-page");
    const prevBtn = document.querySelector(".prev-page");

    const spreads = document.querySelectorAll(".book-spread");
    let currentPage = 0;

    openMenuLinks.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            if (!menuModal) return;

            menuModal.style.display = "flex";
            currentPage = 0;
            updatePages();
        });
    });

    if (closeMenuBtn) {
        closeMenuBtn.addEventListener("click", () => {
            menuModal.style.display = "none";
        });
    }

    function updatePages(direction = "next") {
        spreads.forEach((page, index) => {
            page.classList.toggle("active", index === currentPage);

            if (index === currentPage) {
                page.style.transform = direction === "next"
                    ? "rotateY(-10deg)"
                    : "rotateY(10deg)";

                setTimeout(() => {
                    page.style.transform = "rotateY(0deg)";
                }, 80);
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            if (currentPage < spreads.length - 1) {
                currentPage++;
                updatePages("next");
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            if (currentPage > 0) {
                currentPage--;
                updatePages("prev");
            }
        });
    }

    /* ================= SCROLL ANIMATION ================= */
    const reveals = document.querySelectorAll(".reveal");

    function revealOnScroll() {
        const windowHeight = window.innerHeight;

        reveals.forEach(el => {
            const top = el.getBoundingClientRect().top;

            if (top < windowHeight - 120) {
                el.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);

    /* ================= CONTACT FORM ================= */
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.querySelector("#name")?.value || "";
            const number = document.querySelector("#number")?.value || "";
            const message = document.querySelector("#message")?.value || "";

            const phoneNumber = "355691234567";

            const text =
            `🍞 New Contact Message - Golden Crumb

            👤 Name: ${name}
            📞 Phone: ${number}

            💬 Message:
            ${message}`;

            const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

            window.open(url, "_blank");
        });
    }

    /* ================= ORDER CAKE ================= */
    const orderModal = document.querySelector(".order-modal");
    const openOrderBtn = document.querySelector(".open-order-btn");
    const closeOrderBtn = document.querySelector(".close-order");
    const orderForm = document.querySelector("#orderForm");

    if (openOrderBtn && orderModal) {
        openOrderBtn.addEventListener("click", () => {
            orderModal.style.display = "flex";
        });
    }

    if (closeOrderBtn && orderModal) {
        closeOrderBtn.addEventListener("click", () => {
            orderModal.style.display = "none";
        });
    }

    if (orderForm) {
        orderForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.querySelector("#orderName")?.value || "";
            const cake = document.querySelector("#cakeType")?.value || "";
            const phone = document.querySelector("#orderPhone")?.value || "";
            const time = document.querySelector("#pickupTime")?.value || "";
            const message = document.querySelector("#orderMessage")?.value || "";

            const ownerNumber = "355691234567";

            const text =
            `🍰 NEW CAKE ORDER

            👤 Name: ${name}
            🎂 Cake: ${cake}
            📞 Phone: ${phone}
            ⏰ Pickup: ${time}

            💬 Message:
            ${message}`;

            const url = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(text)}`;

            window.open(url, "_blank");

            orderModal.style.display = "none";
        });
    }

    //burger menu//
    const burger = document.querySelector(".burger");
    const navLinks = document.querySelector(".nav-links");

    if (burger && navLinks) {
        burger.addEventListener("click", () => {
            console.log("BURGER CLICKED");
            navLinks.classList.toggle("active");
        });
    }


});