$(document).ready(function () {

    /* ===== Animations au défilement (wow.js) ===== */
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }

    /* ===== Barre de recherche ===== */
    $(".icone-search").click(function () {
        $(".bloc-search-bar--").toggleClass("show-search-bar---");
    });

    $("#close").click(function () {
        $(".bloc-search-bar--").removeClass("show-search-bar---");
    });

    $(".search").click(function () {
        $(".bloc-search-bar--").toggleClass("show-search-bar---");
        return false;
    });

    /* ===== Menu mobile (ancien menu) ===== */
    $(".content-menu").click(function () {
        $("#content-menu").toggleClass("show-menu-header");
        $(this).toggleClass("active-menu--");
    });

    var isMenuOpen = false;
    var largeur = $(window).width();

    if (largeur <= 1100) {
        $('.content-menu').click(function () {
            if (isMenuOpen === false) {
                $("#content-menu").css({
                    right: '0%'
                });
                isMenuOpen = true;
            }
        });

        $('.close').click(function () {
            if (isMenuOpen === true) {
                $("#content-menu").clearQueue().animate({
                    right: '-100vh'
                });
            }
        });
    }

    /* ===== Compteurs ===== */
    if ($.fn.countUp) {
        $('.value-resultat').countUp({
            'time': 2000,
            'delay': 10
        });
    }

    /* ===== Simulateur : onglets ===== */
    $(".onglet-simulateur").click(function () {
        $(".onglet-simulateur").removeClass('actif');
        $(this).addClass('actif');
        $(".form-simulateur-credit").hide();
        $("#" + $(this).attr("data-id")).show();
        return false;
    });

    /* ===== Volets latéraux (GAB, agence, simulateur) ===== */
    $(".elt-aside").click(function () {
        var cible = $(this).attr("data-id");

        if (!cible) {
            return true;
        }

        $(".wrap-bloc-aside").removeClass('visible');
        $("#" + cible).addClass('visible');
        return false;
    });

    $(".wrap-close").click(function () {
        $(".wrap-bloc-aside").removeClass('visible');
        return false;
    });

    /* ===== Popup d'accueil : fermeture ===== */
    $("#closePopup").click(function () {
        $("#popup").removeClass('visible');
    });

    /* ===== Retour en haut de page ===== */
    $('.content-button-scroll-top a[href^="#"]').click(function () {
        var the_id = $(this).attr("href");

        $('html, body').animate({
            scrollTop: $(the_id).offset().top
        }, 800);
        return false;
    });

    /* ===== Menu responsive ===== */
    $('.menu-responsive').click(function () {
        if ($('.menu').hasClass('visible')) $('.menu').removeClass('visible');
        else $('.menu').addClass('visible');

        $('.menu > li > a').click(function () {
            if ($(this).parents('li').find('ul.sous-menu').hasClass('svisible')) {
                $(this).parents('li').find('ul.sous-menu').removeClass('svisible');
                return false;
            }
            else $(this).parents('li').find('ul.sous-menu').addClass('svisible');
        });
    });

    /* ===== Carrousels ===== */
    $('.feedback-item-slides').owlCarousel({
        loop: true,
        nav: false,
        dots: false,
        autoplayHoverPause: true,
        autoplay: true,
        mouseDrag: true,
        margin: 30,
        navText: [
            "<i class='flaticon-left-chevron'></i>",
            "<i class='flaticon-right-chevron'></i>"
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 2 },
            1200: { items: 3 }
        }
    });

    // Bandeaux
    $(".conteneur-bloc-banniere").owlCarousel({
        loop: true,
        margin: 0,
        smartSpeed: 6000,
        nav: false,
        dots: true,
        autoplay: true,
        animateOut: 'slideOutDown',
        animateIn: 'slideInDown',
        responsive: {
            0: { items: 1 },
            600: { items: 1 },
            1000: { items: 1 }
        }
    });

    // Actualités
    $(".conteneur-bloc-actualite").owlCarousel({
        margin: 30,
        items: 1,
        loop: true,
        dots: false,
        autoplay: true,
        nav: true,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        smartSpeed: 2000,
        animateOut: 'slideOutDown',
        animateIn: 'slideInDown',
        navText: [
            "<div class='nav-btn prev-slide'><i class=\"fa fa-angle-left\"></i></div>",
            "<div class='nav-btn next-slide'><i class=\"fa fa-angle-right\"></i></div>"
        ],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 3 }
        }
    });

    // Services
    $('.services-slides').owlCarousel({
        loop: true,
        nav: true,
        dots: true,
        autoplayHoverPause: true,
        autoplay: true,
        margin: 20,
        navText: [
            "<div class='nav-btn prev-slide'><i class=\"fa fa-angle-left\"></i></div>",
            "<div class='nav-btn next-slide'><i class=\"fa fa-angle-right\"></i></div>"
        ],
        responsive: {
            0: { items: 1 },
            576: { items: 2 },
            768: { items: 2 },
            1200: { items: 3 }
        }
    });

    $('.wrap-block-slider').owlCarousel({
        loop: true,
        nav: true,
        dots: false,
        autoplayHoverPause: true,
        animateOut: "slideOutDown",
        animateIn: "slideInDown",
        autoplay: true,
        smartSpeed: 1000,
        singleItem: true,
        items: 1,
        navText: [
            "<div class='nav-btn prev-slide'><i class=\"fa fa-angle-left\"></i></div>",
            "<div class='nav-btn next-slide'><i class=\"fa fa-angle-right\"></i></div>"
        ],
        responsive: {
            0: { autoHeight: true }
        }
    });

    $(".flex-pourquoi-bicec-card").owlCarousel({
        margin: 0,
        items: 1,
        loop: true,
        dots: false,
        autoplay: true,
        nav: true,
        autoplayTimeout: 6000,
        autoplayHoverPause: true,
        smartSpeed: 2000,
        animateOut: 'slideOutDown',
        animateIn: 'slideInDown',
        navText: [
            "<div class='nav-btn prev-slide'><i class=\"fa fa-angle-left\"></i></div>",
            "<div class='nav-btn next-slide'><i class=\"fa fa-angle-right\"></i></div>"
        ],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 3 }
        }
    });

    // Popup d'accueil
    $('.popup-content-img').owlCarousel({
        items: 1,
        loop: true,
        dots: false,
        nav: false,
        autoplay: true,
        autoplayTimeout: 9000,
        autoplayHoverPause: true,
        autoplaySpeed: 1000,
        smartSpeed: 2000,
        navText: [
            "<div class='nav-btn prev-slide'><i class=\"fa fa-angle-left\"></i></div>",
            "<div class='nav-btn next-slide'><i class=\"fa fa-angle-right\"></i></div>"
        ]
    });

});