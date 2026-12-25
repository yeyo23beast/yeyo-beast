(function () {
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Visitor stats (GoatCounter, no cookies). Etsy clicks are counted as events.
  var listings = { "4642317430": "patio-cover", "4644565710": "box-stairs", "4644576127": "bundle" };
  document.querySelectorAll('a[href*="etsy.com/listing/"]').forEach(function (a) {
    var id = (a.href.match(/listing\/(\d+)/) || [])[1];
    a.setAttribute("data-goatcounter-click", "etsy-" + (listings[id] || id));
  });
  var counter = document.createElement("script");
  counter.async = true;
  counter.src = "https://gc.zgo.at/count.js";
  counter.setAttribute("data-goatcounter", "https://yeyo23beast.goatcounter.com/count");
  document.body.appendChild(counter);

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
