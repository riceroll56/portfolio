// Lizzy Collins portfolio — hash routing, filters, side-nav scrollspy,
// carousels, app-icon tooltips, scroll restore. No dependencies.
(function () {
  "use strict";
  var routes = {
    "": "view-home", "/": "view-home", "/work": "view-home", "/about": "view-home",
    "/project/local-grown-salads": "view-local-grown-salads",
    "/project/a-touch-of-warmth": "view-a-touch-of-warmth",
    "/project/dewy": "view-dewy",
    "/project/westwood-robotics": "view-westwood-robotics"
  };
  var titles = {
    "view-home": "Lizzy Collins — UX Designer",
    "view-local-grown-salads": "Local Grown Salads — Lizzy Collins",
    "view-a-touch-of-warmth": "A Touch of Warmth — Lizzy Collins",
    "view-dewy": "dewy. — Lizzy Collins",
    "view-westwood-robotics": "Westwood Robotics — Lizzy Collins"
  };
  var homeScrollY = 0;      // where the visitor was on the homepage
  var restoreHome = false;  // set by close-project
  var currentView = null;

  function currentPath() {
    var h = window.location.hash.replace(/^#/, "");
    return h === "" ? "/" : h;
  }
  function isProject(id) { return id !== "view-home"; }

  function render() {
    var path = currentPath();
    if (path === "contact") {
      var c = document.getElementById("contact");
      if (c) c.scrollIntoView({ behavior: "smooth" });
      setNav("contact");
      return;
    }
    var id = routes[path] || "view-home";
    var changed = id !== currentView;
    document.querySelectorAll(".view").forEach(function (v) { v.hidden = v.id !== id; });
    document.title = titles[id] || titles["view-home"];
    setNav(path === "/about" ? "about" : "work");
    currentView = id;
    if (!changed && path !== "/work" && path !== "/about") return;
    if (id === "view-home") {
      if (restoreHome) {
        window.scrollTo(0, homeScrollY);
        restoreHome = false;
      } else if (path === "/work") {
        var w = document.getElementById("works");
        if (w) w.scrollIntoView();
      } else if (path === "/about") {
        var a = document.getElementById("about");
        if (a) a.scrollIntoView();
      } else if (changed) {
        window.scrollTo(0, 0);
      }
    } else {
      window.scrollTo(0, 0);
      initSpy(document.getElementById(id));
    }
  }
  function setNav(key) {
    document.querySelectorAll("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("hashchange", render);

  // Remember homepage position when opening a project; close returns there.
  document.querySelectorAll("[data-open-project]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (currentView === "view-home") homeScrollY = window.scrollY;
    });
  });
  document.querySelectorAll("[data-close-project]").forEach(function (b) {
    b.addEventListener("click", function () {
      restoreHome = true;
      if (currentPath() === "/work") { render(); }
      else window.location.hash = "#/work";
    });
  });

  // Side-nav section jumps (intercepted so the hash route is preserved)
  document.querySelectorAll("[data-jump]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var target = document.querySelector(a.getAttribute("href"));
      lockSpy(a.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
      var nav = a.closest(".side-nav");
      if (nav) nav.querySelectorAll("[data-jump]").forEach(function (x) { x.classList.toggle("active", x === a); });
      var list = a.closest(".side-nav-list");
      if (list) list.classList.remove("open");
      var toggle = list && list.parentElement.querySelector(".side-nav-toggle");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });
  // Mobile side-nav collapsible
  document.querySelectorAll(".side-nav-toggle").forEach(function (t) {
    t.addEventListener("click", function () {
      var list = document.getElementById(t.getAttribute("aria-controls"));
      if (!list) return;
      var open = list.classList.toggle("open");
      t.setAttribute("aria-expanded", String(open));
    });
  });
  // Scrollspy: highlight the section currently in view.
  // After a side-nav click, the clicked tab stays selected while the
  // smooth scroll travels — the spy must not undo the click mid-flight.
  var spyView = null;
  var spyLockHref = null;
  var spyLockTimer = null;
  function unlockSpy() {
    spyLockHref = null;
    if (spyLockTimer) { clearTimeout(spyLockTimer); spyLockTimer = null; }
  }
  function lockSpy(href) {
    spyLockHref = href;
    if (spyLockTimer) clearTimeout(spyLockTimer);
    spyLockTimer = setTimeout(function () { unlockSpy(); updateSpy(); }, 2500);
  }
  window.addEventListener("scrollend", function () {
    if (spyLockHref) { unlockSpy(); updateSpy(); }
  });
  window.addEventListener("wheel", unlockSpy, { passive: true });
  window.addEventListener("touchstart", unlockSpy, { passive: true });
  function updateSpy() {
    if (currentView === "view-home") {
      var probeY = window.innerHeight * 0.35;
      var key = null;
      [["works", "work"], ["about", "about"], ["contact", "contact"]].forEach(function (pair) {
        var el = document.getElementById(pair[0]);
        if (el && el.getBoundingClientRect().top <= probeY) key = pair[1];
      });
      setNav(key);
    }
    if (!spyView || spyLockHref) return;
    var sections = Array.prototype.slice.call(spyView.querySelectorAll("[data-spy]"));
    if (!sections.length) return;
    var probe = window.innerHeight * 0.35;
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.getBoundingClientRect().top <= probe) current = sec;
    });
    spyView.querySelectorAll("[data-jump]").forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + current.id);
    });
  }
  function initSpy(view) {
    spyView = view;
    updateSpy();
  }
  window.addEventListener("scroll", updateSpy, { passive: true });
  window.addEventListener("resize", updateSpy);

  // Work filters (all / uxui / graphic)
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var projects = Array.prototype.slice.call(document.querySelectorAll(".project-row[data-cats]"));
  var status = document.getElementById("filter-status");
  function applyFilter(cat) {
    var shown = 0;
    projects.forEach(function (p) {
      var cats = (p.getAttribute("data-cats") || "").split(/\s+/);
      var show = cat === "all" || cats.indexOf(cat) !== -1;
      p.hidden = !show;
      if (show) shown++;
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === cat));
    });
    var count = document.getElementById("filter-count");
    if (count) count.textContent = shown + (shown === 1 ? " item" : " items");
    var num = document.getElementById("works-num");
    var label = document.getElementById("works-label");
    var headings = { all: ["1.0", "all works"], uxui: ["1.1", "uxui works"], graphic: ["1.2", "graphic works"] };
    if (num && label && headings[cat]) { num.textContent = headings[cat][0]; label.textContent = headings[cat][1]; }
    return shown;
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });

  // Carousels: horizontal swipe track, overlay prev/next, dots, keyboard, touch swipe
// Mobile: dewy final screens show 2 per slide (split 4-groups)
if (window.matchMedia("(max-width:40rem)").matches) {
  document.querySelectorAll(".screen-group-4").forEach(function (g) {
    var slide = g.closest(".carousel-slide");
    var imgs = Array.from(g.querySelectorAll("img"));
    if (imgs.length !== 4 || !slide) return;
    var cap = slide.querySelector("figcaption");
    var clone = slide.cloneNode(true);
    var g2 = clone.querySelector(".screen-group-4");
    g2.innerHTML = ""; imgs.slice(2).forEach(function(i){g2.appendChild(i.cloneNode(true));});
    g.innerHTML = ""; imgs.slice(0,2).forEach(function(i){g.appendChild(i);});
    slide.after(clone);
  });
}
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var viewportEl = root.querySelector(".carousel-viewport");
    var track = document.createElement("div");
    track.className = "carousel-track";
    Array.prototype.slice.call(viewportEl.querySelectorAll(".carousel-slide")).forEach(function (sl) {
      track.appendChild(sl);
    });
    viewportEl.appendChild(track);
    var slides = Array.prototype.slice.call(root.querySelectorAll(".carousel-slide"));
    var count = root.querySelector("[data-carousel-count]");
    if (count) root.appendChild(count);
    var dotsBox = root.querySelector("[data-carousel-dots]");
    var idx = 0;
    var dots = slides.map(function (_, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "carousel-dot";
      d.setAttribute("aria-label", "Go to image " + (i + 1) + " of " + slides.length);
      d.addEventListener("click", function () { go(i); });
      if (dotsBox) dotsBox.appendChild(d);
      return d;
    });
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
      slides.forEach(function (s, j) {
        s.classList.toggle("active", j === idx);
        s.setAttribute("aria-hidden", String(j !== idx));
      });
      dots.forEach(function (d, j) {
        if (j === idx) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      if (count) count.textContent = (idx + 1) + " / " + slides.length;
    }
    var prev = root.querySelector("[data-carousel-prev]");
    var next = root.querySelector("[data-carousel-next]");
    if (prev) prev.addEventListener("click", function () { go(idx - 1); });
    if (next) next.addEventListener("click", function () { go(idx + 1); });
    var viewport = viewportEl;
    // Touch / pointer swipe
    var startX = null;
    viewport.addEventListener("pointerdown", function (e) { startX = e.clientX; });
    viewport.addEventListener("pointerup", function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 48) go(idx + (dx < 0 ? 1 : -1));
      startX = null;
    });
    viewport.addEventListener("pointercancel", function () { startX = null; });
    if (viewport) viewport.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); go(idx - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); go(idx + 1); }
    });
    go(0);
  });


  // Resume placeholder: prevent dead navigation until the PDF is wired in.
  document.querySelectorAll("[data-resume-placeholder]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); });
  });


  // Fixed side nav: fade it out once the footer scrolls into view so it
  // never overlays the footer at the end of a case study.
  var footer = document.querySelector(".site-footer");
  var sideNavs = Array.prototype.slice.call(document.querySelectorAll(".side-nav"));
  if (footer && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      var away = entries[0].isIntersecting;
      sideNavs.forEach(function (n) { n.classList.toggle("side-nav--away", away); });
    }, { rootMargin: "-120px 0px 0px 0px" }).observe(footer);
  }

  applyFilter("all");
  render();
  // Hero rotating ending
  var swap = document.getElementById("hero-swap");
  if (swap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var phrases = [
      "people feel comfortable with complex systems",
      "new users learn through care, not pressure",
      "teams turn messy systems into calm, clear tools"
    ];
    var pi = 0;
    setInterval(function () {
      swap.classList.add("swap-out");
      setTimeout(function () {
        pi = (pi + 1) % phrases.length;
        swap.textContent = phrases[pi];
        swap.classList.remove("swap-out");
      }, 350);
    }, 4500);
  }
})();

/* Gentle reveal on scroll */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els=document.querySelectorAll('.project-panel,.about-main,.about-side,.project-content>section,.site-footer .wrap>*');
  els.forEach(function(el){el.classList.add('reveal')});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
  },{threshold:.12});
  els.forEach(function(el){io.observe(el)});
})();

// Custom video controls (brown gradient bar instead of native black)
document.querySelectorAll(".video-wrap").forEach(function (wrap) {
  var v = wrap.querySelector("video");
  var btn = wrap.querySelector(".video-toggle");
  var fill = wrap.querySelector(".video-progress-fill");
  function sync() {
    btn.textContent = v.paused ? "▶" : "❚❚";
    btn.setAttribute("aria-label", v.paused ? "Play gameplay video" : "Pause gameplay video");
  }
  btn.addEventListener("click", function () { v.paused ? v.play() : v.pause(); });
  v.addEventListener("click", function () { v.paused ? v.play() : v.pause(); });
  v.addEventListener("play", sync); v.addEventListener("pause", sync);
  var bar = wrap.querySelector(".video-progress");
  function seek(e) {
    var r = bar.getBoundingClientRect();
    var ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    if (v.duration) v.currentTime = ratio * v.duration;
  }
  var scrubbing = false;
  bar.addEventListener("pointerdown", function (e) { scrubbing = true; bar.setPointerCapture(e.pointerId); seek(e); });
  bar.addEventListener("pointermove", function (e) { if (scrubbing) seek(e); });
  bar.addEventListener("pointerup", function () { scrubbing = false; });
  v.addEventListener("timeupdate", function () {
    if (v.duration) fill.style.width = (v.currentTime / v.duration * 100) + "%";
  });
  var muteBtn = wrap.querySelector(".video-mute");
  var volume = wrap.querySelector(".video-volume");
  volume.addEventListener("input", function () {
    volume.style.setProperty("--vol", (volume.value * 100) + "%");
    v.volume = parseFloat(volume.value);
    v.muted = v.volume === 0;
  });
  muteBtn.addEventListener("click", function () {
    v.muted = !v.muted;
    muteBtn.innerHTML = v.muted ? '<svg viewBox="0 0 24 24" width="18" height="18" fill="#54493F" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M16 9l6 6M22 9l-6 6" stroke="#54493F" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>' : '<svg viewBox="0 0 24 24" width="18" height="18" fill="#54493F" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" stroke="#54493F" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>';
    muteBtn.setAttribute("aria-label", v.muted ? "Unmute gameplay video" : "Mute gameplay video");
    volume.hidden = v.muted;
  });
  var qualityBtn = wrap.querySelector(".video-quality");
  var qualityMenu = wrap.querySelector(".video-quality-menu");
  qualityBtn.addEventListener("click", function () {
    var open = qualityMenu.hidden;
    qualityMenu.hidden = !open;
    qualityBtn.setAttribute("aria-expanded", String(open));
  });
  qualityMenu.querySelectorAll("li").forEach(function (li) {
    li.addEventListener("click", function () {
      qualityMenu.querySelectorAll("li").forEach(function (x) { x.removeAttribute("aria-selected"); });
      li.setAttribute("aria-selected", "true");
      qualityBtn.textContent = li.textContent;
      qualityMenu.hidden = true;
      qualityBtn.setAttribute("aria-expanded", "false");
      var t = v.currentTime, wasPaused = v.paused, wasMuted = v.muted;
      v.src = li.getAttribute("data-src");
      v.addEventListener("loadedmetadata", function once() {
        v.removeEventListener("loadedmetadata", once);
        v.currentTime = t; v.muted = wasMuted;
        if (!wasPaused) v.play();
      });
    });
  });
  sync();
});

// Counter sits in the caption row, not the arrow overlay
document.querySelectorAll("[data-carousel]").forEach(function (c) {
  var count = c.querySelector("[data-carousel-count]");
  if (count) c.appendChild(count);
});

// Theme toggle (light default, remembers choice)
(function(){
  var btn=document.getElementById('theme-toggle');
  var saved=null;
  try{saved=localStorage.getItem('theme')}catch(e){}
  function apply(t){
    if(t==='dark'){document.documentElement.setAttribute('data-theme','dark');if(btn){btn.setAttribute('aria-label','Switch to light mode');document.querySelector('.toggle-tip').textContent='Switch to light';document.querySelector('.theme-icon').textContent='☀'}}
    else{document.documentElement.removeAttribute('data-theme');if(btn){btn.setAttribute('aria-label','Switch to dark mode');document.querySelector('.toggle-tip').textContent='Switch to dark';document.querySelector('.theme-icon').textContent='☾'}}
  }
  apply(saved==='dark'?'dark':'light');
  if(btn)btn.addEventListener('click',function(){
    var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    apply(next);
    try{localStorage.setItem('theme',next)}catch(e){}
  });
})();
document.querySelectorAll('.label-dark,.label-light').forEach(function(el){
  el.addEventListener('click',function(){
    var want=el.classList.contains('label-dark')?'dark':'light';
    var cur=document.documentElement.getAttribute('data-theme')==='dark'?'dark':'light';
    if(want!==cur)document.getElementById('theme-toggle').click();
  });
});
