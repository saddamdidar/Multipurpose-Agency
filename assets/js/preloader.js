(function () {
    "use strict";

    const loader = document.getElementById("ctn-preloader");

    if (!loader) return;

    const wrap = document.getElementById("preloader");
    const count = document.getElementById("preloader-percent");

    // the counter never runs faster than this, so the letters get to play
    const MIN_DURATION = 3000;

    const html = document.documentElement;
    let revealed = false;
    let loaded = false;
    let target = 0;
    let shown = 1;
    let start = null;

    // Lock the page while the loader is on screen.
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    // main.js creates the smoother and loads after this file, so look it up
    // once every script has run rather than now
    function getSmoother() {
        return window.ScrollSmoother && ScrollSmoother.get();
    }

    document.addEventListener("DOMContentLoaded", function () {
        const smoother = getSmoother();
        if (smoother && !revealed) smoother.paused(true);
    });

    function unlock() {
        html.style.overflow = "";
        document.body.style.overflow = "";
        const smoother = getSmoother();
        if (smoother) {
            smoother.paused(false);
            smoother.scrollTo(0, false);
        }
        if (window.ScrollTrigger) ScrollTrigger.refresh();
    }

    // anything on the first screen that main.js held back for the loader
    function releaseQueue() {
        // from here on, anything main.js sets up late plays at once
        window.ptLoaderLifted = true;
        (window.ptLoaderQueue || []).forEach(function (play) {
            play();
        });
        window.ptLoaderQueue = [];
    }

    function reveal() {
        if (revealed) return;
        revealed = true;

        if (count) count.textContent = "100";

        // curtain opens (css), page unlocks as it starts to part
        loader.classList.add("loaded");

        setTimeout(unlock, 300);

        // a ".preloader-animation" section rides up into place while the
        // curtain is opening, with its ".preloader-inner-el" content
        // following a touch behind
        if (window.gsap && document.querySelector(".preloader-animation")) {
            gsap.from(".preloader-animation", { y: 100, duration: 1, delay: 0.3 });
            gsap.from(".preloader-animation .preloader-inner-el", {
                y: 30,
                autoAlpha: 0,
                duration: 1,
                delay: 0.5
            });
        }

        // headings start as the curtain opens
        setTimeout(function () {
            if (window.ptPlayHeroTitles) window.ptPlayHeroTitles();
        }, 400);

        setTimeout(releaseQueue, 800);

        // curtain is fully open, drop the loader from the page
        setTimeout(function () {
            if (wrap) wrap.remove();
        }, 1000);
    }

    // the counter follows the real load progress but never runs ahead of
    // the minimum time, and reveals once both reach 100
    function step(time) {
        if (revealed) return;
        if (start === null) start = time;

        const timeProgress = Math.min((time - start) / MIN_DURATION, 1) * 100;
        const value = Math.max(1, Math.floor(Math.min(timeProgress, loaded ? 100 : target)));

        if (value > shown) shown = value;
        if (count) count.textContent = shown;

        if (shown >= 100) {
            reveal();
            return;
        }

        requestAnimationFrame(step);
    }

    if (window.Pace) {
        Pace.on("progress", function (percent) {
            target = Math.max(target, percent);
        });

        Pace.on("done", function () {
            loaded = true;
        });
    } else {
        target = 99;
    }

    window.addEventListener("load", function () {
        loaded = true;
    });

    requestAnimationFrame(step);

    // Fallback, so the loader can never stay stuck on screen.
    setTimeout(reveal, 8000);
})();
