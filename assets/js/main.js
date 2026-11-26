/***************************************************
==================== JS INDEX ======================
****************************************************
01. Data Attributes Js
02. GSAP Setup Js
03. First Screen Entrances Js
04. 404 Face Animation Js
05. Mouse Follow Image Hover Js
06. Parallax Speed Sync Js
07. Sticky Header Js
08. Magnetic Button Js
09. Back To Top Js
10. Floating Back To Top (Progress Ring) Js
11. Counter Js
12. Tab Js
13. Scroll Stack Js
14. Sticky Element Js
15. Skill Progress Bars Js
16. Split Text Into Characters Js
17. Reveal Text Js
18. Horizontal Scroll Js
19. Text Line Animation Js
20. Split Char Title Animation Js
21. Bounce Text Animation Js
22. Tilt Char Title Animation Js
23. Letter Scale On Hover Js
24. Rotate Text Js
25. Image Parallax Js
26. Image Uncover Js
27. Ripple Image Js
28. Image Zoom In Js
29. Image Reveal Js
30. Fade In Js
31. Bounce In Js
32. Sticky Title Js
33. Interactive Project Hover Bg Js
34. Magic Cursor Js
35. Blog Image Swap Js
36. Header Search Js
37. Offcanvas Js
38. Pop Up (GLightbox) Js
39. Header Menu Active Page Js
****************************************************/

(function ($) {
    "use strict";

    const $window = $(window);

    //============== 01. utility: data attributes ==============//
    // Apply background images from data attributes.
    $("[data-background]").each(function () {
        $(this).css("background-image", "url( " + $(this).attr("data-background") + "  )");
    });

    // Apply width from data attributes.
    $("[data-width]").each(function () {
        $(this).css("width", $(this).attr("data-width"));
    });

    // Apply background color from data attributes.
    $("[data-bg-color]").each(function () {
        $(this).css("background-color", $(this).attr("data-bg-color"));
    });

    // Apply text color from data attributes.
    $("[data-text-color]").each(function () {
        $(this).css("color", $(this).attr("data-text-color"));
    });

    //============== 02. gsap setup ==============//
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        // Enable smooth scrolling only when the wrapper exists.
        if (window.ScrollSmoother && $('#smooth-wrapper').length && $('#smooth-content').length) {
            // drop data-speed below 1200px first, or the smoother's effects parallax it anyway
            syncResponsiveSpeedAttributes();
            ScrollSmoother.create({
                smooth: 1.35,
                effects: true,
                smoothTouch: .1,
                ignoreMobileResize: false
            });
        }

    }

    //============== 03. first screen entrances ==============//
    const onFirstScreen = function (el, line) {
        return el.getBoundingClientRect().top < line;
    };

    const whenPageShows = function (play) {
        // once the loader has lifted there is nothing left to wait for; this
        // also covers anything set up late, such as text split after the fonts
        if (document.querySelector("#ctn-preloader") && !window.ptLoaderLifted) {
            (window.ptLoaderQueue = window.ptLoaderQueue || []).push(play);
        } else {
            play();
        }
    };

    // A hero heading
    const heroTitles = [];

    const whenTitlesShow = function (play) {
        if (!document.querySelector("#ctn-preloader") || window.ptLoaderLifted) {
            $window.on("load", play);
            return;
        }

        heroTitles.push(play);
    };

    window.ptPlayHeroTitles = function () {
        heroTitles.splice(0).forEach(function (play) {
            play();
        });
    };

    //============== 04. 404 face animation ==============//
    function init404FaceAnimation() {
        const faceSvg = document.querySelector(".pt-number-wrapper svg");

        if (!faceSvg || !window.gsap) return;

        const pupilLeft = faceSvg.querySelector("#pupil-left");
        const pupilRight = faceSvg.querySelector("#pupil-right");
        const eyebrowLeft = faceSvg.querySelector("#eyebrow-left");
        const eyebrowRight = faceSvg.querySelector("#eyebrow-right");
        const mouth = faceSvg.querySelector(".mouth");
        const eyeWhiteLeft = faceSvg.querySelector(".eye-white-left");
        const eyeWhiteRight = faceSvg.querySelector(".eye-white-right");

        const pupils = [pupilLeft, pupilRight].filter(Boolean);
        const eyebrows = [eyebrowLeft, eyebrowRight].filter(Boolean);
        const eyeWhites = [eyeWhiteLeft, eyeWhiteRight].filter(Boolean);
        const animatedNodes = [faceSvg, mouth, ...pupils, ...eyebrows, ...eyeWhites].filter(Boolean);

        if (!pupils.length || !eyebrows.length) return;

        animatedNodes.forEach((node) => {
            node.style.animation = "none";
            node.style.transformBox = "fill-box";
            node.style.transformOrigin = "50% 50%";
        });

        gsap.set(faceSvg, { transformOrigin: "50% 50%" });
        gsap.set(pupils, { transformOrigin: "50% 50%" });
        gsap.set(eyebrows, { transformOrigin: "50% 50%" });
        if (mouth) gsap.set(mouth, { transformOrigin: "50% 50%" });
        if (eyeWhites.length) gsap.set(eyeWhites, { transformOrigin: "50% 50%" });

        const idleTimeline = gsap.timeline({
            repeat: -1,
            yoyo: true,
            defaults: { ease: "sine.inOut" }
        });

        idleTimeline.to(faceSvg, { y: -12, rotate: 0.6, duration: 2.4 }, 0);

        if (mouth) {
            idleTimeline.to(mouth, { scaleY: 1.06, scaleX: 0.99, y: 0.5, duration: 2.4 }, 0);
        }

        if (eyeWhites.length) {
            gsap.timeline({
                repeat: -1,
                repeatDelay: 3.2,
                defaults: { ease: "sine.inOut" }
            })
                .to(eyeWhites, {
                    scaleY: 0.02,
                    y: 2,
                    duration: 0.18
                })
                .to(eyeWhites, {
                    scaleY: 1,
                    y: 0,
                    duration: 0.22
                });
        }

        const pupilLeftX = gsap.quickTo(pupilLeft, "x", { duration: 0.25, ease: "power3.out" });
        const pupilLeftY = gsap.quickTo(pupilLeft, "y", { duration: 0.25, ease: "power3.out" });
        const pupilRightX = gsap.quickTo(pupilRight, "x", { duration: 0.25, ease: "power3.out" });
        const pupilRightY = gsap.quickTo(pupilRight, "y", { duration: 0.25, ease: "power3.out" });

        function triggerEyebrowLift() {
            gsap.killTweensOf(eyebrows);
            gsap.fromTo(eyebrows,
                { y: 0, scaleY: 1, rotate: 0 },
                {
                    y: -8,
                    scaleY: 1.01,
                    rotate: 0.2,
                    duration: 0.28,
                    ease: "power2.out",
                    yoyo: true,
                    repeat: 1
                }
            );
        }

        function movePupils(event) {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            const maxMove = 35;
            const moveX = ((event.clientX - centerX) / centerX) * maxMove;
            const moveY = ((event.clientY - centerY) / centerY) * maxMove;

            pupilLeftX(moveX);
            pupilLeftY(moveY);
            pupilRightX(moveX);
            pupilRightY(moveY);
        }

        window.addEventListener("mousemove", movePupils);
        faceSvg.addEventListener("click", triggerEyebrowLift);
        faceSvg.addEventListener("mouseenter", triggerEyebrowLift);
        triggerEyebrowLift();
    }
    init404FaceAnimation();

    //============== 05. mouse follow image hover ==============//
    const hoverItems = document.querySelectorAll(".pt-ma-service-item");
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (hoverItems.length && canHover && window.gsap) {
        hoverItems.forEach((item) => {
            const hoverImage = item.querySelector(".pt-ma-service-img");

            if (!hoverImage) return;

            const setX = gsap.quickTo(hoverImage, "x", { duration: 0.45, ease: "power3.out" });
            const setY = gsap.quickTo(hoverImage, "y", { duration: 0.45, ease: "power3.out" });

            gsap.set(hoverImage, {
                xPercent: -50,
                yPercent: -50,
                scale: 0.88,
                autoAlpha: 0,
                transformOrigin: "center center"
            });

            item.addEventListener("mouseenter", (e) => {
                const rect = item.getBoundingClientRect();

                gsap.set(hoverImage, {
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top
                });

                gsap.to(hoverImage, {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 0.35,
                    ease: "power3.out"
                });
            });

            item.addEventListener("mousemove", (e) => {
                const rect = item.getBoundingClientRect();
                setX(e.clientX - rect.left);
                setY(e.clientY - rect.top);
            });

            item.addEventListener("mouseleave", () => {
                gsap.to(hoverImage, {
                    autoAlpha: 0,
                    scale: 0.88,
                    duration: 0.3,
                    ease: "power3.out"
                });
            });
        });
    }

    //============== 06. parallax speed sync ==============//
    function syncResponsiveSpeedAttributes() {
        const elements = document.querySelectorAll("[data-speed], [data-speed-original]");

        elements.forEach(function (el) {
            if (!el.dataset.speedOriginal && el.dataset.speed) {
                el.dataset.speedOriginal = el.dataset.speed;
            }

            // background image parallax runs on every device
            if (window.innerWidth < 1200 && !el.hasAttribute("data-background")) {
                el.removeAttribute("data-speed");
            } else if (el.dataset.speedOriginal) {
                el.setAttribute("data-speed", el.dataset.speedOriginal);
            }
        });
    }

    function ensureParallaxBackgroundLayer(element) {
        const $element = $(element);
        const backgroundImage = $element.attr("data-background");
        let $backgroundLayer = $element.children(".pt-parallax-bg");

        if (!$backgroundLayer.length) {
            $element.prepend('<div class="pt-parallax-bg"></div>');
            $backgroundLayer = $element.children(".pt-parallax-bg");
        }

        $element.addClass("pt-parallax-section").css("background-image", "none");
        $backgroundLayer.css("background-image", "url(" + backgroundImage + ")");

        return $backgroundLayer[0];
    }

    function applyBackgroundImageFallback() {
        $("[data-background]").each(function () {
            const $element = $(this);

            if ($element.attr("data-speed")) {
                return;
            }

            $element.css("background-image", "url(" + $element.attr("data-background") + ")");
        });
    }

    function initScrollParallaxEffects() {
        $("[data-speed]").each(function () {
            const element = this;
            const $element = $(this);
            const speed = parseFloat($element.attr("data-speed")) || 0.1;
            const isSmallDevice = window.innerWidth < 1200;
            let movement = Math.max(window.innerHeight * speed, 60);

            if ($element.attr("data-background")) {
                const backgroundLayer = ensureParallaxBackgroundLayer(element);

                // smaller devices: limit movement by section height and extend the layer so no empty gap shows
                if (isSmallDevice) {
                    movement = Math.min(movement, element.offsetHeight * 0.2);
                }

                gsap.set(backgroundLayer, {
                    top: isSmallDevice ? -movement : 0,
                    bottom: isSmallDevice ? -movement : 0
                });

                gsap.fromTo(backgroundLayer,
                    {
                        y: -movement,
                        scale: 1.15
                    },
                    {
                        y: movement,
                        scale: 1.15,
                        ease: "none",
                        force3D: true,
                        scrollTrigger: {
                            trigger: element,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 1.2,
                            invalidateOnRefresh: true
                        }
                    }
                );
                return;
            }

            gsap.to(element, {
                yPercent: speed * 100,
                ease: "none",
                scrollTrigger: {
                    trigger: element,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }

    function refreshScrollParallaxEffects() {
        syncResponsiveSpeedAttributes();
        applyBackgroundImageFallback();

        ScrollTrigger.getAll().forEach(function (trigger) {
            if (trigger.vars && trigger.vars.trigger && trigger.vars.trigger.hasAttribute && trigger.vars.trigger.hasAttribute("data-speed-original")) {
                trigger.kill();
            }
        });

        gsap.killTweensOf("[data-speed], [data-speed-original], .pt-parallax-bg");
        if (document.querySelector(".pt-parallax-bg")) {
            gsap.set(".pt-parallax-bg", { clearProps: "transform" });
        }
        initScrollParallaxEffects();
        ScrollTrigger.refresh();
    }

    refreshScrollParallaxEffects();

    // mobile browsers fire resize while scrolling (address bar), so rebuild only when width changes
    let parallaxLastWidth = window.innerWidth;
    window.addEventListener("resize", function () {
        if (window.innerWidth === parallaxLastWidth) return;
        parallaxLastWidth = window.innerWidth;
        refreshScrollParallaxEffects();
    });


    //============== 07. sticky header ==============//
    $window.on("scroll", function () {
        const scrollTop = $window.scrollTop();

        if (scrollTop < 100) {
            $("#header-sticky").removeClass("header-sticky");
        } else {
            $("#header-sticky").addClass("header-sticky");
        }
    });


    //============== 08. magnetic button ==============//
    class MagneticButton {
        constructor(buttonElement) {
            this.buttonElement = buttonElement;
            this.init();
            this.initEvents();
        }

        init() {
            const elementSelector = gsap.utils.selector(this.buttonElement);

            this.DOM = {
                button: this.buttonElement,
                flair: elementSelector(".button__flair")
            };

            this.xSet = gsap.quickSetter(this.DOM.flair, "xPercent");
            this.ySet = gsap.quickSetter(this.DOM.flair, "yPercent");
        }

        getPointerPosition(e) {
            const {
                left,
                top,
                width,
                height
            } = this.DOM.button.getBoundingClientRect();

            const xTransformer = gsap.utils.pipe(
                gsap.utils.mapRange(0, width, 0, 100),
                gsap.utils.clamp(0, 100)
            );

            const yTransformer = gsap.utils.pipe(
                gsap.utils.mapRange(0, height, 0, 100),
                gsap.utils.clamp(0, 100)
            );

            return {
                x: xTransformer(e.clientX - left),
                y: yTransformer(e.clientY - top)
            };
        }

        initEvents() {
            this.DOM.button.addEventListener("mouseenter", (e) => {
                const { x, y } = this.getPointerPosition(e);

                gsap.killTweensOf(this.DOM.flair);
                this.xSet(x);
                this.ySet(y);

                gsap.to(this.DOM.flair, {
                    scale: 1,
                    duration: 0.8,
                    ease: "power3.out"
                });
            });

            this.DOM.button.addEventListener("mouseleave", (e) => {
                const { x, y } = this.getPointerPosition(e);

                gsap.killTweensOf(this.DOM.flair);

                gsap.to(this.DOM.flair, {
                    xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x,
                    yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y,
                    scale: 0,
                    duration: 0.7,
                    ease: "power3.out"
                });
            });

            this.DOM.button.addEventListener("mousemove", (e) => {
                const { x, y } = this.getPointerPosition(e);

                gsap.to(this.DOM.flair, {
                    xPercent: x,
                    yPercent: y,
                    duration: 0.35,
                    ease: "power3.out",
                    overwrite: "auto"
                });
            });
        }
    }

    const buttonElements = document.querySelectorAll('[data-block="button"]');

    buttonElements.forEach((buttonElement) => {
        new MagneticButton(buttonElement);
    });


    //============== 09. back to top ==============//
    function initBackToTop() {
        const backToTopButton = $("#back_to_top");
        const backToTopWrapper = $(".back-to-top-wrapper");

        $window.on("scroll", function () {
            if ($window.scrollTop() > 300) {
                backToTopWrapper.addClass("back-to-top-btn-show");
            } else {
                backToTopWrapper.removeClass("back-to-top-btn-show");
            }
        });

        backToTopButton.on("click", function (e) {
            e.preventDefault();
            $("html, body").animate({ scrollTop: 0 }, "300");
        });
    }
    initBackToTop();

    //============== 10. floating back to top (progress ring) ==============//
    function initScrollTopButton() {
        const ringLength = 2 * Math.PI * 24;
        const $button = $(`
            <button type="button" class="pt-to-top" aria-label="Back to top">
                <svg class="pt-to-top__ring" viewBox="0 0 52 52" aria-hidden="true">
                    <circle class="pt-to-top__track" cx="26" cy="26" r="24"></circle>
                    <circle class="pt-to-top__bar" cx="26" cy="26" r="24"></circle>
                </svg>
                <svg class="pt-to-top__arrow" width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 19V5m0 0-6 6m6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>
        `).appendTo("body");
        const bar = $button.find(".pt-to-top__bar")[0];

        bar.style.strokeDasharray = ringLength;
        bar.style.strokeDashoffset = ringLength;

        // ring fills with the read progress; button shows after 300px
        function update() {
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScroll > 0 ? Math.min(scrollTop / maxScroll, 1) : 0;

            bar.style.strokeDashoffset = ringLength * (1 - progress);
            $button.toggleClass("is-visible", scrollTop > 300);
        }

        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        update();

        $button.on("click", function () {
            const smoother = window.ScrollSmoother && ScrollSmoother.get();

            if (smoother) {
                smoother.scrollTo(0, true);
            } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    }
    initScrollTopButton();

    //============== 11. counter ==============//
    if (window.PureCounter) {
        if (document.querySelector(".purecounter")) new PureCounter();

        if (document.querySelector(".filesizecount")) {
            new PureCounter({
                filesizing: true,
                selector: ".filesizecount",
                pulse: 2,
            });
        }
    }

    //============== 12. tab ==============//
    $("[data-pt-tab-group]").each(function () {
        const $group = $(this);
        const groupName = $group.data("ptTabGroup");
        const $tabs = $group.find("[data-pt-tab]");
        const $panels = $(`[data-pt-tab-panels="${groupName}"] [data-pt-tab-panel]`);

        if (!$tabs.length || !$panels.length) return;

        const setPanelHeight = ($panel, isActive) => {
            $panel.css("height", isActive ? `${$panel[0].scrollHeight}px` : 0);
        };

        const activateTab = (key) => {
            $tabs.removeClass("pt-tab-active").filter(`[data-pt-tab="${key}"]`).addClass("pt-tab-active");
            $panels.each(function () {
                const isActive = $(this).data("ptTabPanel") === key;
                $(this).toggleClass("pt-tab-active", isActive);
                setPanelHeight($(this), isActive);
            });
        };

        $group.on("mouseenter", "[data-pt-tab]", function () {
            if ($group.closest("[data-pt-scroll-stack]").hasClass("is-stacked")) return;

            activateTab($(this).data("ptTab"));
        });
        this.ptActivateTab = activateTab;

        activateTab($group.find(".pt-tab-active").data("ptTab") || $tabs.first().data("ptTab"));

        $(window).on("resize", function () {
            if ($group.closest("[data-pt-scroll-stack]").hasClass("is-stacked")) return;

            const $activePanel = $panels.filter(".pt-tab-active");
            if ($activePanel.length) {
                setPanelHeight($activePanel, true);
            }
        });
    });

    //============== 13. scroll stack ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector("[data-pt-scroll-stack]")) {
        gsap.registerPlugin(ScrollTrigger);

        const stackSections = document.querySelectorAll("[data-pt-scroll-stack]");

        gsap.matchMedia().add("(min-width: 992px)", function () {
            const ctx = gsap.context(function () {
                stackSections.forEach(function (section) {
                    const navItems = section.querySelectorAll("[data-pt-tab]");
                    const panels = section.querySelectorAll("[data-pt-tab-panel]");

                    if (panels.length < 2 || navItems.length !== panels.length) return;

                    panels.forEach(function (panel) {
                        panel.style.height = "";
                    });

                    section.classList.add("is-stacked");

                    panels.forEach(function (panel, i) {
                        if (i) gsap.set(panel, { yPercent: 100 });
                    });

                    const setActive = function (index) {
                        navItems.forEach(function (el, i) {
                            el.classList.toggle("pt-tab-active", i === index);
                        });
                        panels.forEach(function (el, i) {
                            el.classList.toggle("pt-tab-active", i === index);
                        });
                    };

                    const tl = gsap.timeline({
                        defaults: { ease: "none", duration: 1 },
                        scrollTrigger: {
                            trigger: section,
                            start: "center center",
                            end: function () { return "+=" + (panels.length * 50) + "%"; },
                            pin: true,
                            scrub: 1,
                            invalidateOnRefresh: true,
                            onUpdate: function (self) {
                                const progress = Math.min(Math.max(self.progress, 0), 0.9999);
                                setActive(Math.min(Math.floor(progress * panels.length), panels.length - 1));
                            }
                        }
                    });

                    panels.forEach(function (panel, i) {
                        tl.to(panel, { scale: 0.9 });

                        if (panels[i + 1]) {
                            tl.to(panels[i + 1], { yPercent: 0 }, "<");
                        }
                    });

                    setActive(0);
                });
            });

            return function () {
                ctx.revert();

                stackSections.forEach(function (section) {
                    section.classList.remove("is-stacked");

                    const group = section.querySelector("[data-pt-tab-group]");
                    const open = section.querySelector("[data-pt-tab].pt-tab-active");

                    if (group && group.ptActivateTab) {
                        requestAnimationFrame(function () {
                            // measure from scratch: a leftover height would
                            // measure itself back
                            section.querySelectorAll("[data-pt-tab-panel]").forEach(function (panel) {
                                panel.style.height = "";
                            });

                            group.ptActivateTab(open ? open.getAttribute("data-pt-tab") : undefined);
                        });
                    }
                });
            };
        });
    }

    //============== 14. sticky element ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector("[data-pt-sticky]")) {
        gsap.matchMedia().add("(min-width: 992px)", () => {
            document.querySelectorAll("[data-pt-sticky]").forEach((el) => {
                const column = el.parentElement;
                const header = document.getElementById("header-sticky");
                const offset = () => (header ? header.offsetHeight : 0) + 30;

                ScrollTrigger.create({
                    trigger: el,
                    pin: true,
                    pinSpacing: false,
                    start: () => `top top+=${offset()}`,
                    end: () => `+=${Math.max(column.offsetHeight - el.offsetHeight, 0)}`,
                    invalidateOnRefresh: true,
                });
            });
        });
    }

    //============== 15. skill progress bars ==============//
    if (window.gsap && window.ScrollTrigger) {
        document.querySelectorAll(".pt-team-details-skill-item").forEach((item, index) => {
            const target = parseFloat(getComputedStyle(item).getPropertyValue("--skill-progress")) || 0;
            const label = item.querySelector(".skill-percentage");
            const state = { value: 0 };
            const render = () => {
                item.style.setProperty("--skill-progress", `${state.value}%`);
                if (label) label.textContent = `${Math.round(state.value)}%`;
            };

            render();

            gsap.to(state, {
                value: target,
                duration: 1.6,
                delay: index * 0.15,
                ease: "power2.out",
                onUpdate: render,
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    once: true,
                },
            });
        });
    }

    //============== 16. split text into characters ==============//
    const splitIntoChars = function (root, chars, deep) {
        const frag = document.createDocumentFragment();

        Array.prototype.slice.call(root.childNodes).forEach(function (child) {
            if (child.nodeType === 3) {
                const text = child.textContent;

                if (!text.trim()) {
                    if (text.length) frag.appendChild(document.createTextNode(" "));
                    return;
                }

                // spaces around the text matter when it sits between inline elements
                if (/^\s/.test(text)) frag.appendChild(document.createTextNode(" "));

                text.trim().split(/\s+/).forEach(function (word, i) {
                    if (i) frag.appendChild(document.createTextNode(" "));

                    const wordEl = document.createElement("pt-word");
                    wordEl.className = "word";
                    wordEl.style.display = "inline-block";
                    wordEl.style.whiteSpace = "nowrap";

                    word.split("").forEach(function (c) {
                        const charEl = document.createElement("pt-char");
                        charEl.className = "char";
                        charEl.style.display = "inline-block";
                        charEl.textContent = c;
                        chars.push(charEl);
                        wordEl.appendChild(charEl);
                    });

                    frag.appendChild(wordEl);
                });

                if (/\s$/.test(text)) frag.appendChild(document.createTextNode(" "));
                return;
            }

            if (child.nodeType !== 1) return;

            if (child.tagName === "BR") {
                frag.appendChild(child);
                return;
            }

            if (!deep || child.tagName === "IMG" || child.namespaceURI === "http://www.w3.org/2000/svg" ||
                child.classList.contains("p-absolute") || !hasOwnText(child)) {
                child.setAttribute("data-pt-part", "");
                chars.push(child);
                frag.appendChild(child);
                return;
            }

            const inner = splitIntoChars(child, chars, deep);
            child.innerHTML = "";
            child.appendChild(inner);
            frag.appendChild(child);
        });

        return frag;
    };

    // whether any text sits in an element, leaving out text drawn inside svg
    function hasOwnText(el) {
        return Array.prototype.some.call(el.childNodes, function (node) {
            if (node.nodeType === 3) return !!node.textContent.trim();
            return node.nodeType === 1 && node.namespaceURI !== "http://www.w3.org/2000/svg" && hasOwnText(node);
        });
    }

    const textIsNested = function (el) {
        return !Array.prototype.some.call(el.childNodes, function (node) {
            return node.nodeType === 3 && node.textContent.trim();
        });
    };

    //============== 17. reveal text ==============//
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        $(".pt-section-title, .reveal-text, .reveal-text-2, .is-reveal-text").each(function () {
            const el = this;

            if (el.classList.contains("text-anim")) return;

            // "no-anim" written on a heading leaves it alone altogether
            if (el.classList.contains("no-anim")) return;

            if ("ptReveal" in el.dataset) return;
            el.dataset.ptReveal = "";
            el.classList.add("is-reveal-text");

            const chars = [];
            const frag = splitIntoChars(el, chars);
            el.innerHTML = "";
            el.appendChild(frag);

            if (!chars.length) return;

            gsap.set(chars, { opacity: 0.3, x: -7 });

            if (onFirstScreen(el, window.innerHeight * 0.8)) {
                const reveal = gsap.to(chars, {
                    opacity: 1,
                    x: 0,
                    duration: 0.6,
                    stagger: 0.03,
                    ease: "power2.out",
                    paused: true
                });
                whenPageShows(function () { reveal.play(); });
                return;
            }

            gsap.to(chars, {
                opacity: 1,
                x: 0,
                duration: 0.7,
                stagger: 0.2,
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    end: "top 20%",
                    scrub: 1
                }
            });
        });
    }

    //============== 18. horizontal scroll ==============//
    let horizontalScrollTween = null;
    const horizontalRiders = [];

    if (window.gsap && window.ScrollTrigger && document.querySelector(".pt-horizontal-scroll-wrapper")) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.matchMedia().add("(min-width: 1200px)", function () {
            const wrapper = document.querySelector(".pt-horizontal-scroll-wrapper");
            const panels = gsap.utils.toArray(".pt-horizontal-scroll-item");

            if (panels.length < 2) return;

            horizontalScrollTween = gsap.to(panels, {
                xPercent: -100 * (panels.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top top",
                    end: function () { return "+=" + wrapper.offsetWidth; },
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true
                }
            });

            return function () {
                horizontalScrollTween = null;
                horizontalRiders.forEach(function (tween) {
                    tween.progress(1);
                });
            };
        });
    }

    //============== 19. text line animation ==============//
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        const splitIntoLines = function (el) {
            if (!el.offsetHeight) return null;

            const nodes = Array.prototype.slice.call(el.childNodes);

            for (let i = 0; i < nodes.length; i++) {
                if (nodes[i].nodeType === 1 && nodes[i].tagName !== "BR") return null;
            }

            const words = [];
            const frag = document.createDocumentFragment();

            nodes.forEach(function (child) {
                if (child.nodeType === 1) {
                    frag.appendChild(child);
                    return;
                }

                if (child.nodeType !== 3) return;

                child.textContent.trim().split(/\s+/).forEach(function (word) {
                    if (!word) return;

                    const wordEl = document.createElement("pt-w");
                    wordEl.textContent = word;
                    frag.appendChild(wordEl);
                    frag.appendChild(document.createTextNode(" "));
                    words.push(wordEl);
                });
            });

            if (!words.length) return null;

            el.innerHTML = "";
            el.appendChild(frag);

            const tops = words.map(function (wordEl) {
                return Math.round(wordEl.getBoundingClientRect().top);
            });

            const lines = [];
            let current = null;
            let lastTop = null;

            words.forEach(function (wordEl, i) {
                if (lastTop === null || Math.abs(tops[i] - lastTop) > 2) {
                    current = document.createElement("pt-line");
                    current.className = "line";
                    current.style.display = "block";
                    lines.push(current);
                    lastTop = tops[i];
                } else {
                    current.appendChild(document.createTextNode(" "));
                }

                current.appendChild(wordEl);
            });

            el.innerHTML = "";
            lines.forEach(function (line) {
                el.appendChild(line);
            });

            return lines;
        };

        const textAnimItems = [];

        const buildTextAnim = function (item) {
            const lines = splitIntoLines(item.el);

            if (!lines) return false;

            gsap.set(item.el, { perspective: 400 });

            const panel = item.el.closest(".pt-horizontal-scroll-item");
            const rider = horizontalScrollTween && panel && panel.previousElementSibling;

            const vars = {
                duration: 1,
                delay: 0.5,
                opacity: 0,
                rotationX: -80,
                force3D: true,
                transformOrigin: "top center -50",
                stagger: 0.1
            };

            if (!rider && onFirstScreen(item.el, window.innerHeight * 0.9)) {
                const tween = gsap.from(lines, Object.assign({ paused: true }, vars));
                item.tween = tween;
                whenPageShows(function () { tween.play(); });
                return true;
            }

            item.tween = gsap.from(lines, Object.assign(vars, {
                scrollTrigger: rider
                    ? {
                        trigger: item.el,
                        containerAnimation: horizontalScrollTween,
                        start: "left 85%",
                        toggleActions: "play none none none"
                    }
                    : {
                        trigger: item.el,
                        start: "top 90%",
                        toggleActions: "play none none none"
                    }
            }));

            return true;
        };

        const collectTextBlocks = function (node, out) {
            if ("ptReveal" in node.dataset) return;

            if (!textIsNested(node)) {
                out.push(node);
                return;
            }

            Array.prototype.forEach.call(node.children, function (child) {
                collectTextBlocks(child, out);
            });
        };

        const textAnimBlocks = function (root) {
            if (root.tagName === "P") return [root];

            const paragraphs = root.querySelectorAll("p");

            if (paragraphs.length) return Array.prototype.slice.call(paragraphs);

            const blocks = [];
            collectTextBlocks(root, blocks);

            return blocks;
        };

        const startTextAnim = function () {
            const targets = [];

            $(".text-anim").each(function () {
                textAnimBlocks(this).forEach(function (el) {
                    if (targets.indexOf(el) === -1) targets.push(el);
                });
            });

            $(targets).each(function () {
                const el = this;

                if ("ptTextAnim" in el.dataset) return;

                const item = { el: el, original: el.innerHTML, tween: null };

                if (!buildTextAnim(item)) return;

                el.dataset.ptTextAnim = "";
                el.classList.add("is-text-anim");
                textAnimItems.push(item);
            });

            if (!textAnimItems.length) return;

            ScrollTrigger.refresh();

            let textAnimWidth = window.innerWidth;
            let textAnimTimer;

            $window.on("resize", function () {
                if (window.innerWidth === textAnimWidth) return;
                textAnimWidth = window.innerWidth;

                clearTimeout(textAnimTimer);
                textAnimTimer = setTimeout(function () {
                    textAnimItems.forEach(function (item) {
                        if (item.tween) {
                            if (item.tween.scrollTrigger) item.tween.scrollTrigger.kill();
                            item.tween.kill();
                            item.tween = null;
                        }

                        item.el.innerHTML = item.original;
                        gsap.set(item.el, { clearProps: "all" });
                        buildTextAnim(item);
                    });

                    ScrollTrigger.refresh();
                }, 250);
            });
        };

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(startTextAnim);
        } else {
            $window.on("load", startTextAnim);
        }
    }

    //============== 20. split char title animation ==============//
    if (window.gsap) {
        const splitCharTargets = document.querySelectorAll(".split-char");


        const splitCharTl = gsap.timeline({ paused: true });
        const splitChars = [];

        splitCharTargets.forEach(function (el) {
            if (el.classList.contains("is-split-char")) return;
            el.classList.add("is-split-char");

            const frag = splitIntoChars(el, splitChars, true);
            el.innerHTML = "";
            el.appendChild(frag);
        });

        if (splitChars.length) {
            splitCharTl.from(splitChars, {
                duration: 1,
                x: 60,
                autoAlpha: 0,
                stagger: 0.025,
                ease: "power2.out"
            });

            whenTitlesShow(function () {
                splitCharTl.play();
            });
        }
    }

    //============== 21. bounce text animation ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector(".bounce-text-anim")) {
        gsap.registerPlugin(ScrollTrigger);

        const bounceTextEase = window.CustomEase
            ? CustomEase.create("ptBounceText", "M0,0 C0,0 0.014,0.136 0.021,0.226 0.04,0.48 0.046,0.612 0.065,0.867 0.072,0.966 0.075,1.017 0.085,1.115 0.091,1.186 0.096,1.224 0.106,1.293 0.109,1.314 0.112,1.327 0.118,1.346 0.121,1.356 0.125,1.364 0.13,1.371 0.131,1.372 0.135,1.373 0.136,1.372 0.139,1.371 0.143,1.366 0.145,1.362 0.152,1.346 0.157,1.334 0.161,1.316 0.185,1.207 0.194,1.143 0.218,1.03 0.225,0.995 0.23,0.975 0.24,0.941 0.245,0.922 0.25,0.91 0.258,0.892 0.261,0.886 0.264,0.882 0.268,0.877 0.271,0.874 0.273,0.87 0.277,0.869 0.281,0.868 0.288,0.868 0.292,0.869 0.298,0.872 0.303,0.876 0.307,0.882 0.336,0.928 0.353,0.965 0.383,1.012 0.389,1.022 0.396,1.028 0.405,1.035 0.412,1.04 0.419,1.043 0.428,1.046 0.433,1.047 0.437,1.046 0.443,1.045 0.448,1.044 0.453,1.043 0.458,1.041 0.486,1.025 0.503,1.012 0.531,0.996 0.539,0.992 0.545,0.99 0.554,0.987 0.562,0.985 0.568,0.984 0.576,0.983 0.587,0.983 0.595,0.983 0.606,0.985 0.702,1 0.712,1.035 0.77,1.034 0.82,1.032 0.838,1 1,1 ")
            : "back.out(1.6)";

        document.querySelectorAll(".bounce-text-anim").forEach(function (el) {
            if ("ptBounceText" in el.dataset) return;
            el.dataset.ptBounceText = "";

            const frag = splitIntoChars(el, [], textIsNested(el));
            el.innerHTML = "";
            el.appendChild(frag);

            const letters = el.querySelectorAll("pt-char");

            if (!letters.length) return;

            gsap.set(el, { perspective: 400 });

            const vars = {
                yPercent: 20,
                autoAlpha: 0,
                rotateX: 90,
                duration: 2,
                ease: bounceTextEase,
                stagger: 0.175
            };

            // a heading standing in the first screen swings in with the loader
            if (onFirstScreen(el, window.innerHeight * 0.9)) {
                const swing = gsap.from(letters, Object.assign({ paused: true }, vars));
                whenTitlesShow(function () { swing.play(); });
                return;
            }

            gsap.from(letters, Object.assign(vars, {
                scrollTrigger: {
                    trigger: el,
                    start: "top center",
                    toggleActions: "play none none reset"
                }
            }));
        });
    }

    //============== 22. tilt char title animation ==============//
    if (window.gsap && document.querySelector(".tilt-char-anim")) {
        document.querySelectorAll(".tilt-char-anim").forEach(function (el) {
            if (el.classList.contains("is-tilt-char-anim")) return;
            el.classList.add("is-tilt-char-anim");

            const tiltChars = [];
            const frag = splitIntoChars(el, tiltChars, true);
            el.innerHTML = "";
            el.appendChild(frag);

            if (!tiltChars.length) return;

            const tilt = gsap.from(tiltChars, {
                rotate: 20,
                opacity: 0,
                duration: 2,
                ease: "back.out",
                stagger: 0.1,
                paused: true
            });

            if (onFirstScreen(el, window.innerHeight * 0.9)) {
                whenTitlesShow(function () { tilt.play(); });
                return;
            }

            ScrollTrigger.create({
                trigger: el,
                start: "top 85%",
                once: true,
                onEnter: function () { tilt.play(); }
            });
        });
    }

    //============== 23. letter scale on hover ==============//
    if (window.gsap) {
        $(".text-scale-anim").each(function () {
            const el = this;

            if (el.classList.contains("is-text-scale-anim")) return;
            el.classList.add("is-text-scale-anim");

            const parts = [];
            const frag = splitIntoChars(el, parts, textIsNested(el));
            el.innerHTML = "";
            el.appendChild(frag);

            const letters = el.querySelectorAll("pt-char");

            if (!letters.length) return;

            letters.forEach(function (letter, i) {
                const neighbours = [letters[i - 1], letters[i + 1]].filter(Boolean);

                $(letter).on("mouseenter", function () {
                    gsap.to(letter, { scaleY: 1.6, y: "-24%", duration: 0.4, ease: "sine" });
                    gsap.to(neighbours, { scaleY: 1.3, y: "-12%", duration: 0.4, ease: "sine" });
                });

                $(letter).on("mouseleave", function () {
                    gsap.to([letter].concat(neighbours), { scaleY: 1, y: "0%", duration: 0.4, ease: "sine" });
                });
            });
        });
    }

    //============== 24. rotate text ==============//
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        $(".rotate-text-anim").each(function () {
            const el = this;

            if (el.classList.contains("is-rotate-text")) return;
            el.classList.add("is-rotate-text");

            if (!el.querySelector("pt-char")) {
                const frag = splitIntoChars(el, [], textIsNested(el));
                el.innerHTML = "";
                el.appendChild(frag);
            }

            const parts = el.querySelectorAll("pt-char, [data-pt-part]");

            if (!parts.length) return;

            gsap.from(parts, {
                rotate: 20,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "back.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                onComplete: function () {
                    el.querySelectorAll("[data-pt-part]").forEach(function (icon) {
                        gsap.set(icon, { clearProps: "transform,opacity" });
                    });
                }
            });
        });
    }

    //============== 25. image parallax ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector("[data-pt-parallax]")) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.matchMedia().add("(min-width: 1200px)", function () {
            document.querySelectorAll("[data-pt-parallax]").forEach(function (img) {
                const frame = img.parentElement;

                gsap.fromTo(img, { yPercent: 0 }, {
                    yPercent: function () {
                        return -Math.max(0, img.offsetHeight - frame.offsetHeight) / img.offsetHeight * 100;
                    },
                    ease: "none",
                    scrollTrigger: {
                        trigger: frame,
                        start: "clamp(top bottom)",
                        end: "bottom top",
                        scrub: true,
                        invalidateOnRefresh: true
                    }
                });
            });
        });
    }

    //============== 26. image uncover ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector("[data-background][data-speed]")) {
        gsap.registerPlugin(ScrollTrigger);

        document.querySelectorAll("[data-background][data-speed]").forEach(function (box) {
            // "no-uncover" keeps the drift and leaves the slices off
            if (box.classList.contains("no-uncover") || box.classList.contains("no-anim")) return;

            const hasContent = Array.prototype.some.call(box.children, function (child) {
                return !child.classList.contains("pt-parallax-bg");
            });

            if (hasContent) return;

            let colour = "";
            let node = box.parentElement;

            while (node && !colour) {
                const c = getComputedStyle(node).backgroundColor;
                if (c && c !== "transparent" && c.replace(/\s/g, "") !== "rgba(0,0,0,0)") colour = c;
                node = node.parentElement;
            }

            const cover = document.createElement("div");
            cover.className = "pt-uncover";
            cover.setAttribute("aria-hidden", "true");

            for (let i = 0; i < 3; i++) {
                const slice = document.createElement("div");
                slice.className = "pt-uncover-slice";
                if (colour) slice.style.backgroundColor = colour;
                cover.appendChild(slice);
            }

            box.appendChild(cover);

            const uncover = gsap.timeline({
                paused: true,
                onComplete: function () { cover.remove(); }
            });

            uncover.to(cover.children, {
                height: 0,
                duration: 0.6,
                ease: "power4.inOut",
                stagger: { each: 0.3 }
            });

            if (onFirstScreen(box, window.innerHeight - box.offsetHeight / 2)) {
                whenPageShows(function () { uncover.play(); });
                return;
            }

            ScrollTrigger.create({
                trigger: box,
                start: "clamp(50% bottom)",
                once: true,
                onEnter: function () { uncover.play(); }
            });
        });
    }

    //============== 27. ripple image ==============//
    const askIfPictureCanRipple = function (source, answer) {
        const probe = new Image();

        probe.onerror = function () { answer(false); };
        probe.onload = function () {
            const canvas = document.createElement("canvas");
            const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");

            if (!gl) return answer(false);

            try {
                gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, probe);
                answer(gl.getError() === 0);
            } catch (e) {
                answer(false);
            }
        };

        probe.src = source;
    };

    if (window.jQuery && $.fn.ripples && window.ScrollTrigger && document.querySelector(".ripple-image")) {
        const rippleBoxes = $('.ripple-image').filter(function () {
            return !!$(this).find('img').first().attr('src');
        });

        if (rippleBoxes.length) {
            askIfPictureCanRipple(rippleBoxes.eq(0).find('img').first().attr('src'), function (allowed) {
                if (!allowed) return;

                rippleBoxes.each(function () {
                    const $box = $(this);
                    const $img = $box.find('img').first();
                    const source = $img.attr('src');

                    ScrollTrigger.create({
                        trigger: this,
                        start: "top bottom",
                        once: true,
                        onEnter: function () {
                            try {
                                $box.css('background-image', 'url(' + source + ')');
                                $box.ripples({ resolution: 400, perturbance: 0.03, imageUrl: source });
                                $img.hide();
                            } catch (e) {
                                // no webgl here: the plain picture stays as it is
                                $box.css('background-image', '');
                            }
                        }
                    });
                });
            });
        }
    }

    //============== 28. image zoom in ==============//
    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);

        const zoomPictures = ".pt-ca-showcase-img img, .pt-ca-team-img .ripple-image, .pt-ca-team-img > a > img," +
            " .pt-showcase-3-img .ripple-image, .pt-showcase-3-img > img," +
            " .pt-da-hero-img img, .pt-da-blog-thumb img, .pt-cs-hero-swiper," +
            " .pt-cs-service-accordion-img img, .pt-cs-showcase-img .ripple-image, .pt-cs-showcase-img > img," +
            " .pt-pp-gallery-slider .swiper-slide img, .pt-service-inner-item-img img," +
            " .pt-faq-sidebar-img img, .pt-team-details-img img, .pt-branches-thumb img";

        document.querySelectorAll(zoomPictures).forEach(function (img) {
            if (img.hasAttribute("data-speed")) return;

            const drifts = img.hasAttribute("data-pt-parallax") || img.tagName !== "IMG";

            const box = img.parentElement;

            const safeToClip = (box.children.length === 1 && box.children[0] === img) ||
                Array.prototype.every.call(box.children, function (child) {
                    return child.tagName === "IMG";
                });

            if (!safeToClip) return;

            box.classList.add("pt-zoomin-box");
            img.dataset.ptZoomin = "";

            const zoom = gsap.fromTo(img,
                { autoAlpha: 0, scale: 1.2 },
                {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 2,
                    ease: "power2.out",
                    paused: true,
                    clearProps: drifts ? "scale,opacity,visibility" : "all"
                });
            const rowPanel = img.closest(".pt-horizontal-scroll-item");

            if (horizontalScrollTween && rowPanel && rowPanel.previousElementSibling) {
                ScrollTrigger.create({
                    trigger: box,
                    containerAnimation: horizontalScrollTween,
                    start: "left 80%",
                    once: true,
                    onEnter: function () { zoom.play(); }
                });

                horizontalRiders.push(zoom);
                return;
            }

            const panel = img.closest("[data-pt-tab-panel], .accordion-collapse");

            if (panel) {
                const stack = panel.closest("[data-pt-scroll-stack]") ||
                    panel.closest("[data-pt-tab-panels], .accordion") || panel;

                const playWhenInFront = function () {
                    if (panel.classList.contains("pt-tab-active") || panel.classList.contains("show")) {
                        zoom.play();
                        return true;
                    }
                    return false;
                };

                ScrollTrigger.create({
                    trigger: stack,
                    start: "top 80%",
                    once: true,
                    onEnter: function () {
                        if (playWhenInFront()) return;

                        const watch = new MutationObserver(function () {
                            if (playWhenInFront()) watch.disconnect();
                        });

                        watch.observe(panel, { attributes: true, attributeFilter: ["class"] });
                    }
                });

                return;
            }

            if (onFirstScreen(box, window.innerHeight)) {
                whenPageShows(function () { zoom.play(); });
                return;
            }

            ScrollTrigger.create({
                trigger: box,
                start: "top 80%",
                once: true,
                onEnter: function () { zoom.play(); }
            });
        });
    }

    //============== 29. image reveal ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector(".pt-ca-showcase-img, .pt-img-reveal")) {
        gsap.registerPlugin(ScrollTrigger);

        let rowTop = null;
        let placeInRow = 0;

        gsap.utils.toArray(".pt-ca-showcase-img, .pt-img-reveal").forEach(function (frame) {
            const img = frame.querySelector("img");

            if (!img) return;

            const top = Math.round(frame.getBoundingClientRect().top);

            if (rowTop === null || Math.abs(top - rowTop) > 20) {
                rowTop = top;
                placeInRow = 0;
            } else {
                placeInRow++;
            }

            const radius = getComputedStyle(frame).borderTopLeftRadius || "0px";
            const closed = "inset(0% 0% 100% 0% round " + radius + ")";
            const open = "inset(0% 0% 0% 0% round " + radius + ")";

            const zoom = !img.hasAttribute("data-speed") && !("ptZoomin" in img.dataset);

            gsap.set(frame, { clipPath: closed });
            if (zoom) gsap.set(img, { scale: 1.25 });

            const reveal = gsap.timeline({
                delay: placeInRow * 0.15,
                defaults: { duration: 1.1, ease: "power2.out" },
                scrollTrigger: {
                    trigger: frame,
                    start: "top 85%",
                    once: true
                },
                onComplete: function () {
                    // back to the stylesheet, so hovering works as before
                    gsap.set(frame, { clearProps: "clipPath" });
                    if (zoom) gsap.set(img, { clearProps: "transform" });
                }
            });

            reveal.to(frame, { clipPath: open }, 0);
            if (zoom) reveal.to(img, { scale: 1 }, 0);
        });
    }

    //============== 30. fade in ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector(".pt_fade_anim, .pt_left_anim, .pt_right_anim")) {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray(".pt_fade_anim, .pt_left_anim, .pt_right_anim").forEach(function (item) {
            const offset = parseFloat(item.getAttribute("data-fade-offset")) || 70;
            const side = item.classList.contains("pt_left_anim") ? "left" :
                (item.classList.contains("pt_right_anim") ? "right" : "bottom");
            const from = item.getAttribute("data-fade-from") || side;

            const vars = {
                opacity: 0,
                x: from === "left" ? -offset : (from === "right" ? offset : 0),
                y: from === "top" ? -offset : (from === "bottom" ? offset : 0),
                duration: parseFloat(item.getAttribute("data-duration")) || 1.8,
                delay: parseFloat(item.getAttribute("data-delay") || 0.15),
                ease: item.getAttribute("data-ease") || "power2.out",
                clearProps: "transform,opacity"
            };

            if ((item.getAttribute("data-on-scroll") || "1") !== "1") {
                gsap.from(item, vars);
                return;
            }

            const panel = item.closest(".pt-horizontal-scroll-item");

            if (horizontalScrollTween && panel && panel.previousElementSibling) {
                vars.scrollTrigger = {
                    trigger: item,
                    containerAnimation: horizontalScrollTween,
                    start: "left 85%"
                };
                horizontalRiders.push(gsap.from(item, vars));
                return;
            }

            if (onFirstScreen(item, window.innerHeight * 0.8)) {
                const tween = gsap.from(item, Object.assign({ paused: true }, vars));
                whenPageShows(function () { tween.play(); });
                return;
            }
            vars.scrollTrigger = { trigger: item, start: "clamp(top 80%)" };
            gsap.from(item, vars);
        });
    }

    //============== 31. bounce in ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector(".bounce_animation, .bounce__anim")) {
        gsap.registerPlugin(ScrollTrigger);

        const stacked = window.innerWidth < 1023;

        const bounceGroups = Array.prototype.slice.call(document.querySelectorAll(".bounce_animation"));

        document.querySelectorAll(".bounce__anim").forEach(function (item) {
            if (!item.closest(".bounce_animation")) bounceGroups.push(item);
        });

        bounceGroups.forEach(function (group) {
            let items = group.classList.contains("bounce__anim")
                ? [group]
                : Array.prototype.slice.call(group.querySelectorAll(".bounce__anim")).filter(function (item) {
                    return item.closest(".bounce_animation") === group;
                });

            if (!items.length) {
                items = Array.prototype.slice.call(group.children).filter(function (child) {
                    return !child.classList.contains("bounce_animation") &&
                        !child.querySelector(".bounce_animation, .bounce__anim");
                });

                if (!items.length && !group.children.length) items = [group];
            }

            if (!items.length) return;

            gsap.set(items, { y: -100, opacity: 0 });

            const settle = { y: 0, opacity: 1, ease: "bounce", duration: 1.5, clearProps: "transform,opacity" };

            // a group in view from the start drops in one after another as soon
            // as the page is on show; the line is where its trigger would sit
            const line = Math.min(window.innerHeight, window.innerHeight / 2 + (stacked ? 200 : 300));

            if (onFirstScreen(group, line)) {
                whenPageShows(function () {
                    gsap.to(items, Object.assign({ stagger: { each: 0.3 } }, settle));
                });
                return;
            }

            if (stacked) {
                items.forEach(function (item) {
                    gsap.to(item, Object.assign({
                        scrollTrigger: { trigger: item, start: "clamp(top center+=200)" }
                    }, settle));
                });
            } else {
                gsap.to(items, Object.assign({
                    stagger: { each: 0.3 },
                    scrollTrigger: { trigger: group, start: "clamp(top center+=300)" }
                }, settle));
            }
        });
    }

    //============== 32. sticky title ==============//
    if (window.gsap && window.ScrollTrigger && document.querySelector(".pt-ma-sticky-title-area")) {
        const stickyArea = document.querySelector(".pt-ma-sticky-title-area");
        const stickyInner = stickyArea.querySelector(".pt-sticky-title-wrapper-inner");
        const stickyWrapper = stickyArea.querySelector(".pt-sticky-title-wrapper");
        const stickyTitle = stickyArea.querySelector(".pt-sticky-title");
        const stickyHideText = stickyArea.querySelector(".pt-sticky-title .text-hide");
        const stickyText = stickyArea.querySelector(".pt-sticky-title .stick-text");

        if (stickyTitle && stickyText) {
            gsap.matchMedia().add("(min-width: 1200px)", function () {
                const smallSize = parseFloat(
                    getComputedStyle(stickyArea).getPropertyValue("--pt-sticky-title-small")
                ) || 80;

                const layout = function () {
                    gsap.set(stickyText, { clearProps: "all" });
                    gsap.set(stickyTitle, { right: 0, x: 0 });
                    gsap.set(stickyTitle, {
                        x: stickyTitle.offsetWidth - stickyInner.offsetWidth
                    });
                };

                // where the heading has to end up for the word to sit mid container
                const centredX = function () {
                    return (stickyText.offsetWidth - stickyInner.offsetWidth) / 2;
                };

                layout();

                const stickyTl = gsap.timeline({
                    scrollTrigger: {
                        trigger: stickyWrapper,
                        pin: stickyArea,
                        pinSpacing: false,
                        start: "top top",
                        end: "bottom",
                        scrub: 1,
                        invalidateOnRefresh: true,
                        onRefreshInit: layout
                    }
                });

                stickyTl.to(stickyTitle, {
                    x: centredX,
                    ease: "power1.inOut",
                    duration: 3.2
                });

                if (stickyHideText) {
                    stickyTl.to(stickyHideText, {
                        opacity: 0,
                        duration: 0.5
                    }, 2.7);
                }
                stickyTl.to(stickyText, {
                    scale: function () {
                        return smallSize / parseFloat(getComputedStyle(stickyText).fontSize);
                    },
                    transformOrigin: "top center",
                    ease: "power1.inOut",
                    duration: 0.5
                }, 3.2);

                stickyTl.to({}, { duration: 0.45 });
            });
        }
    }

    //============== 33. interactive project hover bg ==============//
    $('.pt-pp-project-names .pt-pp-project-link').on('mouseenter', function () {
        var rel = $(this).attr('rel');
        if (!rel) return;
        $(this).addClass('active').siblings().removeClass('active');
        $('#pt-pp-project-bg-box').removeClass().addClass(rel);
    });

    // keep the section's scroll parallax on the interactive bg layer//
    if (typeof gsap !== 'undefined' && document.getElementById('pt-pp-project-bg-box')) {
        if (gsap.registerPlugin && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
        }
        var ppProjectSpeed = 0.5;
        var ppProjectMovement = Math.max(window.innerHeight * ppProjectSpeed, 60);
        var ppProjectSection = document.querySelector('.pt-pp-project-area');

        // smaller devices: limit movement by section height and extend the box so no gap shows
        if (window.innerWidth < 1200 && ppProjectSection) {
            ppProjectMovement = Math.min(ppProjectMovement, ppProjectSection.offsetHeight * 0.2);
            gsap.set('#pt-pp-project-bg-box', { top: -ppProjectMovement, bottom: -ppProjectMovement, height: 'auto' });
        }
        gsap.fromTo('#pt-pp-project-bg-box',
            { y: -ppProjectMovement, scale: 1.15 },
            {
                y: ppProjectMovement,
                scale: 1.15,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.pt-pp-project-area',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            }
        );
    }

    //============== 34. magic cursor ==============//
    const $ball = $('#ball');

    if ($ball.length && window.gsap && $('body').hasClass('pt-magic-cursor') &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches) {

        const ballSize = 14;
        const mouse = { x: 0, y: 0 };
        const pos = { x: 0, y: 0 };
        let magnetised = false;
        let shown = false;

        $('.pt-magnetic-item').wrap('<div class="pt-magnetic-wrap"></div>');
        $('a.pt-magnetic-item').addClass('pt-keep-cursor');

        gsap.set($ball, { xPercent: -50, yPercent: -50, width: ballSize, height: ballSize, opacity: 1 });

        document.addEventListener('mousemove', function (e) {
            mouse.x = e.clientX;
            mouse.y = e.clientY;

            if (!shown) {
                shown = true;
                gsap.to('#magic-cursor', { duration: 0.3, autoAlpha: 1 });
            }
        });

        gsap.ticker.add(function () {
            if (magnetised) return;

            pos.x += (mouse.x - pos.x) * 0.15;
            pos.y += (mouse.y - pos.y) * 0.15;
            gsap.set($ball, { x: pos.x, y: pos.y });
        });

        $('.pt-magnetic-wrap').on('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const relX = e.clientX - rect.left;
            const relY = e.clientY - rect.top;

            pos.x = rect.left + rect.width / 2 + (relX - rect.width / 2) / 2;
            pos.y = rect.top + rect.height / 2 + (relY - rect.height / 2) / 2;
            gsap.to($ball, { duration: 0.3, x: pos.x, y: pos.y });

            gsap.to(this.querySelector('.pt-magnetic-item'), {
                duration: 0.3,
                x: ((relX - rect.width / 2) / rect.width) * 25,
                y: ((relY - rect.height / 2) / rect.height) * 25,
                ease: 'power2.out'
            });
        }).on('mouseenter', function () {
            magnetised = true;
            gsap.to($ball, { duration: 0.3, scale: 2 });
        }).on('mouseleave', function () {
            magnetised = false;
            gsap.to($ball, { duration: 0.3, scale: 1 });
            gsap.to(this.querySelector('.pt-magnetic-item'), { duration: 0.3, x: 0, y: 0, clearProps: 'all' });
        });

        const $cursor = $('#magic-cursor');
        let labelledBy = null;

        $('[data-cursor]').addClass('pt-keep-cursor').each(function () {
            $(this).parents('a').addClass('pt-keep-cursor');

            $(this).on('mouseenter', function () {
                labelledBy = this;

                // a label still fading out from the last area goes at once
                gsap.killTweensOf('.ball-view');
                $ball.find('.ball-view').remove();

                $cursor.addClass('is-labelled');
                $ball.addClass('with-blur')
                    .append('<div class="ball-view">' + $(this).attr('data-cursor') + '</div>');

                gsap.to($ball, { duration: 0.3, yPercent: -60, width: 110, height: 110, scale: 1, opacity: 1 });
                gsap.to('.ball-view', { duration: 0.3, scale: 1, autoAlpha: 1 });
            }).on('mouseleave', function () {
                labelledBy = null;

                gsap.to($ball, { duration: 0.3, yPercent: -50, width: ballSize, height: ballSize, opacity: 1 });
                gsap.to('.ball-view', {
                    duration: 0.3, scale: 0, autoAlpha: 0,
                    onComplete: function () {
                        // back into another labelled area in the meantime
                        if (labelledBy) return;

                        $ball.find('.ball-view').remove();
                        $ball.removeClass('with-blur');
                        $cursor.removeClass('is-labelled');
                    }
                });
            });
        });

        $('a, button').not('.pt-keep-cursor')
            .on('mouseenter', function () {
                gsap.to($ball, { duration: 0.3, scale: 0, opacity: 0 });
            }).on('mouseleave', function () {
                gsap.to($ball, { duration: 0.3, scale: 1, opacity: 1 });
            });

        $(document).on('mouseleave', function () {
            shown = false;
            gsap.to('#magic-cursor', { duration: 0.3, autoAlpha: 0 });
        });
    }

    //============== 35. blog image swap ==============//
    $('.pt-da-blog-thumb, .pt-blog-sidebar-thumb').each(function () {
        const $img = $(this).find('img').first();

        if (!$img.length) return;

        const $box = $img.parent();

        if ($box.hasClass('pt-img-swap') || $box.children('img').length !== 1) return;

        $box.addClass('pt-img-swap');
        $img.clone().removeAttr('id').removeAttr('style').insertBefore($img);
    });

    //============== 36. header search ==============//
    const $finder = $('.pt-finder');
    const $finderOverlay = $('.pt-finder-overlay');

    const finderInput = $finder.find('input')[0];
    const finderWords = finderInput && finderInput.dataset.words
        ? finderInput.dataset.words.split('|')
        : [];
    const finderPlaceholder = finderInput ? finderInput.placeholder : '';
    let typeTimer = null;

    const typePlaceholder = function (word, letters, deleting) {
        finderInput.placeholder = 'Search ' + finderWords[word].slice(0, letters);
        let next = 70;

        if (!deleting && letters === finderWords[word].length) {
            deleting = true;
            next = 1600;
        } else if (deleting && letters === 0) {
            deleting = false;
            word = (word + 1) % finderWords.length;
            next = 300;
        } else {
            letters += deleting ? -1 : 1;
            if (deleting) next = 35;
        }

        typeTimer = setTimeout(function () {
            typePlaceholder(word, letters, deleting);
        }, next);
    };

    const openFinder = function () {
        $finder.add($finderOverlay).addClass('is-open');
        $finder.attr('aria-hidden', 'false');
        setTimeout(function () {
            $finder.find('input').trigger('focus');
        }, 500);
        if (finderWords.length && !typeTimer) typePlaceholder(0, 0, false);
    };

    const closeFinder = function () {
        $finder.add($finderOverlay).removeClass('is-open');
        $finder.attr('aria-hidden', 'true');
        clearTimeout(typeTimer);
        typeTimer = null;
        if (finderInput) finderInput.placeholder = finderPlaceholder;
    };

    if ($finder.length) {
        $('.pt-search-click').on('click', openFinder);
        $('.pt-finder__close').add($finderOverlay).on('click', closeFinder);
    }

    //============== 37. offcanvas ==============//
    const $panelArea = $('.pt-offcanvas-area');
    const $panel = $panelArea.find('.pt-offcanvas');
    const $overlay = $('.pt-offcanvas-overlay');
    const $fullArea = $('.pt-offcanvas-2-area');
    const $headerMenu = $('.pt-header-menu > ul').first();
    const $offcanvasNav = $('.pt-offcanvas-menu nav');

    if ($offcanvasNav.length && !$offcanvasNav.children('ul').length && $headerMenu.length) {
        $offcanvasNav.append($headerMenu.clone());
    }

    const $offcanvasMenu = $offcanvasNav.children('ul');
    $offcanvasMenu.removeClass('tp-mobile-menu-active d-flex align-items-center justify-content-center');

    $offcanvasMenu.find('li').each(function () {
        const $item = $(this);

        if ($item.children('.pt-sub-menu').length && !$item.children('.pt-menu-close').length) {
            $item.append('<button type="button" class="pt-menu-close" aria-label="Toggle submenu"></button>');
        }
    });

    $offcanvasMenu.on('click', 'li > a, li > button.pt-menu-close', function (e) {
        const $parent = $(this).parent();
        const $submenu = $parent.children('.pt-sub-menu');

        if (!$submenu.length) {
            return;
        }

        e.preventDefault();

        const isOpening = !$parent.hasClass('active');

        $parent.siblings('.active').removeClass('active')
            .children('.pt-sub-menu').stop(true, false).slideUp(400);

        $parent.toggleClass('active', isOpening);
        $submenu.stop(true, false).slideToggle(500);
    });

    // Open / close //
    function closeOffcanvas() {
        $panel.removeClass('opened');
        $overlay.removeClass('apply');

        if ($fullArea.hasClass('menu-open')) {
            $fullArea.removeClass('menu-open').addClass('menu-open-temp');
            setTimeout(function () {
                $fullArea.removeClass('menu-open-temp');
            }, 2000);
        }
    }

    $('.pt-offcanvas-open-btn').on('click', function () {
        if ($panel.length) {
            $panel.addClass('opened');
            $overlay.addClass('apply');
        } else {
            $fullArea.addClass('menu-open');
        }
    });

    $('.pt-offcanvas-close-btn button, .pt-offcanvas-2-close-btn').on('click', closeOffcanvas);
    $overlay.on('click', closeOffcanvas);

    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            closeOffcanvas();
            closeFinder();
        }
    });

    //============== 38. pop up (glightbox) ==============//
    document.addEventListener("DOMContentLoaded", function () {

        if (typeof GLightbox !== "undefined") {

            GLightbox({
                selector: ".glightbox"
            });

        }

    });

    //============== 39. header menu active page ==============//
    // Highlight the menu item (and its parent) that links to the current page.
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const pageOf = (href) => (href || '').split(/[?#]/)[0].split('/').pop().toLowerCase();

    const markCurrentPage = function ($items, className) {
        $items.each(function () {
            const $item = $(this);
            const $subLinks = $item.find('.pt-sub-menu a');

            if ($subLinks.length) {
                const $match = $subLinks.filter(function () {
                    return pageOf($(this).attr('href')) === currentPage;
                });
                if ($match.length) {
                    $match.closest('li').addClass(className);
                    $item.addClass(className);
                }
            } else if (pageOf($item.children('a').attr('href')) === currentPage) {
                $item.addClass(className);
            }
        });
    };

    markCurrentPage($('.pt-header-menu > ul > li'), 'active');
    // the mobile menu already uses "active" for its open sub-menu, so it gets "current"
    markCurrentPage($('.pt-offcanvas-menu nav > ul > li'), 'current');

})(jQuery);