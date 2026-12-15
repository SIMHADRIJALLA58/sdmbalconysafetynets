/* =========================================
   AOS ANIMATION INITIALIZATION
========================================= */

if (typeof AOS !== "undefined") {

    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: "ease-out-cubic"
    });

}



document.addEventListener("DOMContentLoaded", function () {

    const hero = document.getElementById("sdmHero");

    if (!hero) return;


    const slides = hero.querySelectorAll(".sdm-hero-slide");

    const dots = hero.querySelectorAll(".sdm-hero-dot");

    const prevBtn = document.getElementById("sdmHeroPrev");

    const nextBtn = document.getElementById("sdmHeroNext");

    const pauseBtn = document.getElementById("sdmHeroPause");

    const currentNumber = document.getElementById("sdmHeroCurrent");

    const progressBar = document.getElementById("sdmHeroProgress");


    // SLIDER SETTINGS

    const slideDuration = 3000;

    let currentSlide = 0;

    let slideTimer = null;

    let progressAnimation = null;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let isPaused = reducedMotion;


    // UPDATE ACTIVE SLIDE

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;


        slides.forEach(function (slide, i) {

            const active = i === currentSlide;

            slide.classList.toggle("sdm-hero-active", active);

            slide.setAttribute("aria-hidden", String(!active));

        });


        dots.forEach(function (dot, i) {

            const active = i === currentSlide;

            dot.classList.toggle("sdm-hero-dot-active", active);

            if (active) {

                dot.setAttribute("aria-current", "true");

            } else {

                dot.removeAttribute("aria-current");

            }

        });


        currentNumber.textContent = String(
            currentSlide + 1
        ).padStart(2, "0");


        startAutoSlide();

    }


    // STOP EXISTING TIMER

    function stopAutoSlide() {

        clearTimeout(slideTimer);

        cancelAnimationFrame(progressAnimation);

        slideTimer = null;

    }


    // PROGRESS BAR ANIMATION

    function animateProgress() {

        const startTime = performance.now();


        function updateProgress(now) {

            if (isPaused || document.hidden) return;


            const elapsed = now - startTime;

            const percentage = Math.min(
                (elapsed / slideDuration) * 100,
                100
            );


            progressBar.style.width = percentage + "%";


            if (percentage < 100) {

                progressAnimation =
                    requestAnimationFrame(updateProgress);

            }

        }


        progressAnimation =
            requestAnimationFrame(updateProgress);

    }


    // AUTOMATIC SLIDER

    function startAutoSlide() {

        stopAutoSlide();

        progressBar.style.width = "0%";


        if (isPaused || document.hidden) return;


        animateProgress();


        slideTimer = setTimeout(function () {

            showSlide(currentSlide + 1);

        }, slideDuration);

    }


    // PREVIOUS SLIDE

    prevBtn.addEventListener("click", function () {

        showSlide(currentSlide - 1);

    });


    // NEXT SLIDE

    nextBtn.addEventListener("click", function () {

        showSlide(currentSlide + 1);

    });


    // NAVIGATION DOTS

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {

            showSlide(index);

        });

    });


    // UPDATE PAUSE BUTTON

    function updatePauseButton() {

        if (isPaused) {

            pauseBtn.innerHTML =
                '<i class="fa-solid fa-play"></i>';

            pauseBtn.setAttribute(
                "aria-label",
                "Play slideshow"
            );

        } else {

            pauseBtn.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            pauseBtn.setAttribute(
                "aria-label",
                "Pause slideshow"
            );

        }

    }


    // PAUSE AND PLAY

    pauseBtn.addEventListener("click", function () {

        isPaused = !isPaused;

        updatePauseButton();


        if (isPaused) {

            stopAutoSlide();

        } else {

            startAutoSlide();

        }

    });


    // MOBILE SWIPE SUPPORT

    let touchStartX = 0;

    let touchStartY = 0;


    hero.addEventListener("touchstart", function (event) {

        touchStartX = event.changedTouches[0].screenX;

        touchStartY = event.changedTouches[0].screenY;

    }, { passive: true });


    hero.addEventListener("touchend", function (event) {

        const touchEndX = event.changedTouches[0].screenX;

        const touchEndY = event.changedTouches[0].screenY;


        const differenceX = touchStartX - touchEndX;

        const differenceY = touchStartY - touchEndY;


        if (
            Math.abs(differenceX) > 60 &&
            Math.abs(differenceX) > Math.abs(differenceY)
        ) {

            if (differenceX > 0) {

                showSlide(currentSlide + 1);

            } else {

                showSlide(currentSlide - 1);

            }

        }

    }, { passive: true });


    // KEYBOARD NAVIGATION

    hero.addEventListener("keydown", function (event) {

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showSlide(currentSlide - 1);

        }


        if (event.key === "ArrowRight") {

            event.preventDefault();

            showSlide(currentSlide + 1);

        }

    });


    // STOP SLIDER WHEN BROWSER TAB IS HIDDEN

    document.addEventListener("visibilitychange", function () {

        if (document.hidden) {

            stopAutoSlide();

        } else {

            startAutoSlide();

        }

    });


    // INITIALIZE SLIDER

    updatePauseButton();

    showSlide(0);

});



document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("sdmWhatsAppForm");

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get Form Details

        const name = document.getElementById("sdmName").value.trim();

        const phone = document.getElementById("sdmPhone").value.trim();

        const location = document.getElementById("sdmLocation").value.trim();

        const service = document.getElementById("sdmService").value;

        const property = document.getElementById("sdmProperty").value;

        const requirements = document.getElementById("sdmMessage").value.trim();

        const status = document.getElementById("sdmFormStatus");


        // WhatsApp Business Number

        const whatsappNumber = "917760055265";


        // WhatsApp Message

        const message =
`Hello SDM Safety Nets and Invisible Grills,

I would like to enquire about your services.

*CUSTOMER ENQUIRY*

*Full Name:* ${name}
*Phone Number:* +91 ${phone}
*Location:* ${location}
*Required Service:* ${service}
*Property Type:* ${property || "Not specified"}
*Requirements:* ${requirements || "Not specified"}

Please provide me with the best quotation and installation details.

Thank you!`;


        // Generate WhatsApp URL

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);


        // Display Status Message

        status.textContent = "Redirecting you to WhatsApp...";

        status.style.color = "#128c7e";


        // Redirect to WhatsApp

        window.location.href = whatsappURL;

    });

});