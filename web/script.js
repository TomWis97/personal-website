console.log("Hi there! Nothing to see here, aside from my probably ugly code.");

var root = document.documentElement;

// Lets style.css know JavaScript is on (random photos).
root.classList.add('js');

// Chrome and Edge can bend what is behind the glass bar (see .lens in style.css).
// userAgentData only exists on https and localhost, hence the second check.
var chromium = navigator.userAgentData
    ? navigator.userAgentData.brands.some(function (b) { return b.brand == 'Chromium'; })
    : / Chrome\//.test(navigator.userAgent);
if (chromium) root.classList.add('lens');

// Every <img data-photos="a.jpg b.jpg ..."> shows one of those photos at random.
// They are looked up in the same folder as the image's src.
function showRandomPhoto(img) {
    var names = img.dataset.photos.trim().split(/\s+/);
    var name = names[Math.floor(Math.random() * names.length)];
    var src = img.getAttribute('src');
    img.src = src.slice(0, src.lastIndexOf('/') + 1) + name;
    img.classList.add('picked');
}

document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img[data-photos]').forEach(showRandomPhoto);

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // The logo in the bar shows once the big one has scrolled out of view
    // (past the top 72px, where the bar floats).
    var logo = document.querySelector('.logo');
    if (logo && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            root.classList.toggle('scrolled', !entries[0].isIntersecting);
        }, { rootMargin: '-72px 0px 0px 0px' }).observe(logo);
    }
});
