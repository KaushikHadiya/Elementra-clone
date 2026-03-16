jQuery(document).ready(function ($) {

// accodinat
    $(".at-tab").slideUp();
    $(".at-title").eq(1).addClass("active").next(".at-tab").slideDown();
    $(".at-title").click(function () {
        if ($(this).hasClass("active")) {
            $(this).removeClass("active").next(".at-tab").slideUp();
        } else {
            $(this)
                .addClass("active")
                .next(".at-tab")
                .slideDown()
                .parent()
                .siblings()
                .find(".at-tab")
                .slideUp()
                .prev()
                .removeClass("active");
        }
    });

//animation
    AOS.init();


//home-clients
    $(".clients-slider").slick({
        dots: true,
        infinite: false, 
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
    });


//header toggle btn
    if ($(window).width() < 1024) {
        // Start with main-menu hidden
        $(".main-menu").hide();

        $(".header-toggle-btn").click(function () {
            $(".main-menu").show(); // Always show
        });

        $(".close-btn").click(function () {
            $(".main-menu").hide(); // Always hide
        });
    }

// number counter animation 
    let counters = document.querySelectorAll('.count');
    let observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                let $this = $(entry.target);
                $this.prop('Counter', 0).animate({
                    Counter: $this.text()
                }, {
                    duration: 3000,
                    easing: 'swing',
                    step: function(now) {
                        $(this).text(Math.ceil(now));
                    }
                });
                observer.unobserve(entry.target); // Stop observing after animation
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% visible

    counters.forEach(function(counter) {
        observer.observe(counter);
    });



});
