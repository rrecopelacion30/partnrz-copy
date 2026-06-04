$(document).ready(function() {
    // toggle share button
    $('.themeShareButton').on('click', function() {
        $(this).toggleClass('active')
    })
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.themeShareButton').length) {
            $('.themeShareButton').removeClass('active');
        }
    });
    $('.backButton').on('click', function() {
        $(this).removeClass('active')
    })
    // toggle hamburger menu
    $('.themeHamburger').on('click', function() {
        $(this).toggleClass('active');
        $('.themeLeftHeader').toggleClass('active')
    })
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.themeHamburger').length) {
            $('.themeHamburger').removeClass('active');
            $('.themeLeftHeader').removeClass('active');
        }
    });
    // toggle theme color
    const savedTheme = localStorage.getItem('theme') || 'dark';
    $('body').addClass(savedTheme + '-theme');
    $('.themeToggle').on('click', function() {
        if ($('body').hasClass('dark-theme')) {
            $('body')
                .removeClass('dark-theme')
                .addClass('light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            $('body')
                .removeClass('light-theme')
                .addClass('dark-theme');
            localStorage.setItem('theme', 'dark');
        }

    });
})