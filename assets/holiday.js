// assets/holiday.js
//
// Holiday logos for the website. During a holiday window, every Captain logo
// on the page (anything showing /icon.png) and the browser tab icon show that
// holiday's logo (several logos → one picked at random per page load). Outside every window nothing changes, so the site goes back to
// the normal logo on its own — no release needed.
//
// Add a new holiday by adding an entry below. Dates are the visitor's local
// time; `end` is the first day it's OFF.
// Emails and link previews (og:image) always keep the normal logo: those get
// saved by mail apps and chat apps and would linger after the holiday.
(function () {
  var HOLIDAYS = [
    {
      name: "christmas-2026",
      start: [2026, 11, 25], // Nov 25, 2026 (months are 1-12 here)
      end: [2027, 1, 1], //     off from Jan 1, 2027
      logos: ["/assets/holiday-lights.png"], // same as the app icon
    },
  ];

  function day(parts) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  var now = new Date();
  var active = null;
  for (var i = 0; i < HOLIDAYS.length; i++) {
    var h = HOLIDAYS[i];
    if (now >= day(h.start) && now < day(h.end)) {
      active = h;
      break;
    }
  }
  if (!active) return;

  // Holiday logos have no background: drop the white tile, rounded corners
  // and glow the normal logo sits in.
  var style = document.createElement("style");
  style.textContent =
    "img.holiday-logo{background:transparent!important;border-radius:0!important;box-shadow:none!important;object-fit:contain!important}";
  document.head.appendChild(style);

  var logo = active.logos[Math.floor(Math.random() * active.logos.length)];
  var imgs = document.querySelectorAll('img[src="/icon.png"]');
  for (var j = 0; j < imgs.length; j++) {
    imgs[j].src = logo;
    imgs[j].classList.add("holiday-logo");
  }

  var icons = document.querySelectorAll('link[rel="icon"]');
  for (var k = 0; k < icons.length; k++) icons[k].href = active.logos[0];
})();
