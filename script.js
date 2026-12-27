(function(){
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* loader cleanup (kept) */
  var cineIntro = document.querySelector(".cine-intro");
  if (cineIntro) {
    if (reduceMotion.matches) cineIntro.remove();
    else setTimeout(function(){ cineIntro.remove(); }, 1900);
  }
  /* marquee content */
  var track = document.getElementById("marquee-track");
  if (track) {
    var star = '<svg viewBox="0 0 100 100" aria-hidden="true"><g stroke="#f01824" stroke-width="11" stroke-linecap="round"><path d="M50 6v88M10 28l80 44M90 28L10 72"/></g></svg>';
    var phrases = ["IDEAS INTO IMPACT — SINCE DAY ONE","WEBSITE DEVELOPMENT","MOBILE APPS","SOCIAL MEDIA","DIGITAL MARKETING"];
    var seq = phrases.map(function(p){ return "<span>"+p+"</span>"+star; }).join("");
    track.innerHTML = seq + seq;
  }
  /* reveals with safety fallback */
  var revealAll = function(){ document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("visible"); }); document.documentElement.classList.add("hero-settled"); };
  if (reduceMotion.matches) { revealAll(); }
  else {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){ if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });
    } else { revealAll(); }
    setTimeout(revealAll, 3600);
  }
  /* scroll progress */
  var progress = document.querySelector(".scroll-progress");
  var onScroll = function(){
    var limit = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = limit > 0 ? window.scrollY / limit : 0;
    if (progress) progress.style.transform = "scaleX(" + ratio + ")";
    updateStatement();
  };
  /* statement scrub */
  var stmtTitle = document.querySelector(".statement-title");
  var stmtWords = stmtTitle ? Array.prototype.slice.call(stmtTitle.querySelectorAll(".sw")) : [];
  function updateStatement(){
    if (!stmtTitle || !stmtWords.length || reduceMotion.matches) return;
    var r = stmtTitle.getBoundingClientRect();
    var vh = window.innerHeight;
    var p = Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (r.height * 1.05 + vh * 0.25)));
    stmtWords.forEach(function(w, i){
      var local = Math.min(1, Math.max(0, p * stmtWords.length - i));
      w.style.opacity = (0.16 + 0.84 * local).toFixed(3);
    });
  }
  var ticking = false;
  window.addEventListener("scroll", function(){
    if (!ticking) { ticking = true; requestAnimationFrame(function(){ onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("load", onScroll);
  onScroll();
  /* smooth anchor offset for fixed header */
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(e){
      var id = a.getAttribute("href");
      if (id.length > 1) {
        var target = document.querySelector(id);
        if (target) { e.preventDefault(); var y = target.getBoundingClientRect().top + window.scrollY - 86; window.scrollTo({ top: Math.max(y,0), behavior: reduceMotion.matches ? "auto" : "smooth" }); }
      }
    });
  });
  /* WhatsApp enquiry */
  var form = document.getElementById("project-form");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var data = new FormData(form);
      var lines = [
        "Hi Faveo, I would like to enquire about a project.",
        "",
        "Name: " + (data.get("name") || ""),
        "Email: " + (data.get("email") || ""),
        "Service needed: " + (data.get("service") || ""),
        "",
        "About the project:",
        (data.get("message") || "")
      ];
      window.open("https://wa.me/917356137106?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  }
})();
