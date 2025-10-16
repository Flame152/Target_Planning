(() => {
    "use strict";
    function isWebp() {
        function testWebP(callback) {
            let webP = new Image;
            webP.onload = webP.onerror = function() {
                callback(webP.height == 2);
            };
            webP.src = "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
        }
        testWebP((function(support) {
            let className = support === true ? "webp" : "no-webp";
            document.documentElement.classList.add(className);
        }));
    }
    let addWindowScrollEvent = false;
    setTimeout((() => {
        if (addWindowScrollEvent) {
            let windowScroll = new Event("windowScroll");
            window.addEventListener("scroll", (function(e) {
                document.dispatchEvent(windowScroll);
            }));
        }
    }), 0);
    const menuBurger = document.querySelector(".icon-menu");
    const menuNav = document.querySelector(".menu__body");
    const menuBody = document.querySelector("body");
    if (menuBurger) menuBurger.addEventListener("click", (function(e) {
        menuBurger.classList.toggle("menu-open");
        menuNav.classList.toggle("body-active");
        menuBody.classList.toggle("lock");
        if (menuNav) menuNav.addEventListener("click", (function(e) {
            menuBurger.classList.remove("menu-open");
            menuNav.classList.remove("body-active");
            menuBody.classList.remove("lock");
        }));
    }));
    function initSliders() {
        if (document.querySelector(".screenshots__slider")) new Swiper(".screenshots__slider", {
            slidesPerView: 1,
            spaceBetween: 20,
            autoHeight: true,
            speed: 1100,
            loop: true,
            grabCursor: true,
            pagination: {
                el: ".screenshots__swiper-pagination",
                clickable: true
            },
            navigation: {
                prevEl: ".screenshots__button-prev",
                nextEl: ".screenshots__button-next"
            },
            breakpoints: {
                320: {
                    spaceBetween: 20
                },
                768: {
                    spaceBetween: 30
                },
                992: {
                    spaceBetween: 50
                }
            }
        });
        if (document.querySelector(".reviews__slider")) new Swiper(".reviews__slider", {
            slidesPerView: 1,
            spaceBetween: 30,
            autoHeight: true,
            speed: 1100,
            loop: true,
            grabCursor: true,
            pagination: {
                el: ".reviews__swiper-pagination",
                clickable: true
            },
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 20
                },
                768: {
                    slidesPerView: 1.5,
                    spaceBetween: 30
                },
                900: {
                    slidesPerView: 2,
                    spaceBetween: 30
                },
                1250: {
                    slidesPerView: 3
                }
            }
        });
    }
    window.addEventListener("load", (function(e) {
        initSliders();
    }));
    document.querySelectorAll(".wrapper-video").forEach((el => el.addEventListener("click", (() => {
        let wrapperVideo = el.firstElementChild;
        let btnStop = el.lastElementChild;
        if (btnStop) btnStop.classList.add("btn-play_active");
        if (wrapperVideo) {
            wrapperVideo.controls = "controls";
            el.classList.add("video-active");
        }
        if (/Firefox|Mac68K|MacPPC|MacIntel|Macintosh|macOS|iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) wrapperVideo.play();
    }))));
    window["FLS"] = true;
    isWebp();
})();