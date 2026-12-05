(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var header = document.querySelector(".site-header");
  var wrap = header && header.querySelector(".wrap");
  var nav = header && header.querySelector("nav");
  if (!nav) return;

  // Highlight the link for the page you're on.
  var norm = function (p) { return p.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/"; };
  var here = norm(location.pathname);
  nav.querySelectorAll("a").forEach(function (a) {
    if (norm(new URL(a.getAttribute("href"), location.href).pathname) === here) {
      a.setAttribute("aria-current", "page");
    }
  });

  // Mobile menu button.
  var btn = document.createElement("button");
  btn.className = "nav-toggle";
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.textContent = "Menu";
  btn.addEventListener("click", function () {
    var open = header.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  wrap.insertBefore(btn, nav);
})();
