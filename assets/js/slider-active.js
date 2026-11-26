
(function ($) {
    "use strict";

    var windowOn = $(window);

    //=========== team-slider ==============//
    var swiper = new Swiper(".team__slider", {
        slidesPerView: 4,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            600: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            },
            1200: {
                slidesPerView: 4,
            },
        },
    });
    //=========== team-slider-2 ==============//
    var swiper = new Swiper(".team__slider__2", {
        slidesPerView: 4,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false,
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            600: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 3,
            },
            1200: {
                slidesPerView: 4,
            },
            1500: {
                slidesPerView: 5,
            },
        },
    });


    //=========== testimonial-slider ==============//
    var swiper = new Swiper(".testimonial__slider", {
        slidesPerView: 4,
        spaceBetween: 24,
        loop: true,
        autoplay: {
            delay: 4500,
            disableOnInteraction: false,
        },
        navigation: {
            nextEl: ".pt-testimonial-slider-nav-next",
            prevEl: ".pt-testimonial-slider-nav-prev",
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            992: {
                slidesPerView: 2,
            },
            1200: {
                slidesPerView: 3,
            },
            1600: {
                slidesPerView: 3.6,
            },
        },
    });


    //============== brand slider ==============//
    // the loop needs well over a screen's width of logos; repeat them when a page has only a few
    document.querySelectorAll(".pt-brand-active").forEach(function (slider) {
        var wrapper = slider.querySelector(".swiper-wrapper");
        var originals = wrapper ? Array.prototype.slice.call(wrapper.children) : [];
        var setWidth = originals.reduce(function (sum, slide) {
            return sum + slide.offsetWidth + 64;
        }, 0);

        if (!originals.length || !setWidth) {
            return;
        }

        var needed = Math.max(window.innerWidth, slider.offsetWidth) * 3;
        for (var total = setWidth; total < needed; total += setWidth) {
            originals.forEach(function (slide) {
                wrapper.appendChild(slide.cloneNode(true));
            });
        }
    });

    var swiper = new Swiper(".pt-brand-active", {
        slidesPerView: 'auto',
        spaceBetween: 64,
        freeMode: {
            enabled: true,
            momentum: false,
        },
        centeredSlides: false,
        loop: true,
        speed: 3000,
        allowTouchMove: false,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            0: {
                spaceBetween: 30,
            },
            768: {
                spaceBetween: 40,
            },
            992: {
                spaceBetween: 45,
            },
        },
    });

    //============== gallery slider ==============//
    function initGallerySlider(element, reverseDirection = false) {
        if (!element) {
            return;
        }

        new Swiper(element, {
            slidesPerView: 'auto',
            spaceBetween: 20,
            freeMode: {
                enabled: true,
                momentum: false,
            },
            centeredSlides: false,
            loop: true,
            speed: 3000,
            allowTouchMove: false,
            autoplay: {
                delay: 0,
                disableOnInteraction: false,
                reverseDirection: reverseDirection,
            },
        });
    }

    var gallerySliders = $(".pt-gallery-active");
    initGallerySlider(gallerySliders.get(0), false);
    initGallerySlider(gallerySliders.get(1), true);


    //=========== Brand-02-Slider ==============//
    // mark every second card before swiper reorders the slides for the loop
    document.querySelectorAll(".brand__slider .swiper-slide").forEach(function (slide, index) {
        if (index % 2 === 1) {
            slide.classList.add("is-zoom");
        }
    });

    var swiper = new Swiper(".brand__slider", {
        slidesPerView: 4,
        spaceBetween: 24,
        loop: true,
        // keep extra slides ready on the right, the section is open on that side
        loopAdditionalSlides: 4,
        speed: 1000,

        // starts on page load and moves one card every 2.5s
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },

        breakpoints: {
            0: {
                slidesPerView: 1,
                spaceBetween: 24,
            },

            460: {
                slidesPerView: 2,
                spaceBetween: 24,
            },

            768: {
                slidesPerView: 3,
                spaceBetween: 30,
            },

            992: {
                slidesPerView: 3,
                spaceBetween: 30,
            },

            1200: {
                slidesPerView: 3,
                spaceBetween: 40,
            },
            1600: {
                slidesPerView: 4,
                spaceBetween: 40,
            },
        },
    });

    //============= Hero Fade Slider ============//
    var swiper = new Swiper(".pt-cs-hero-swiper", {
        loop: true,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        speed: 1200,
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
    });

    //============= testimonial Slider ============//
    var swiper = new Swiper('.testimonial-slider', {
        spaceBetween: 10,
        slidesPerView: 3,
        freeMode: true,
        watchSlidesProgress: true,
        initialSlide: 1,
    });
    var swiper2 = new Swiper('.testimonial-slider-2', {
        spaceBetween: 0,
        slidesPerView: 1,
        loop: true,
        initialSlide: 1,
        navigation: {
            nextEl: '.pt-cs-testimonial-button-next',
            prevEl: '.pt-cs-testimonial-button-prev',
        },
        thumbs: {
            swiper: swiper,
        },
        speed: 1200,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
    });

    //============== slogan slider ==============//
    function initMarquee(selector, speed = 120) {
        const update = () => {
            $(selector).each(function () {
                const width = this.scrollWidth / 2;
                $(this).css('animation-duration', `${width / speed}s`);
            });
        };

        update();
        $(window).on('resize', update);
    }
    initMarquee('.pt-slogan-track', 120);

})(jQuery);

