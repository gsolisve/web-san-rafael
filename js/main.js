(function () {
  "use strict";

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav");

  // Sombra en el header al hacer scroll.
  function onScroll() {
    if (window.scrollY > 12) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Menú móvil.
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  // Animaciones "reveal on scroll".
  // Cada tarjeta dentro de un grupo [data-reveal-stagger] se observa por
  // separado: si se observara el contenedor completo, en pantallas angostas
  // (una sola columna con muchas tarjetas apiladas) su altura total supera
  // varias veces la del viewport y nunca llega a cubrir el 15% requerido,
  // así que la animación no se dispara y el contenido queda con opacity:0.
  var staggerGroups = document.querySelectorAll("[data-reveal-stagger]");
  var staggerChildren = [];
  staggerGroups.forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child) {
      staggerChildren.push(child);
    });
  });

  var revealTargets = Array.prototype.slice
    .call(document.querySelectorAll("[data-reveal]"))
    .concat(staggerChildren);

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Año dinámico en el footer.
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

(function () {
  "use strict";

  // Saludo navideño: se muestra una vez por sesión entre el 1 y el 31 de diciembre.
  // Para retirarlo: borrar este bloque, el #xmas-modal de index.html y el CSS .xmas-modal.
  var modal = document.getElementById("xmas-modal");
  if (!modal) return;

  var now = new Date();
  var inSeason = now.getMonth() === 11 || /[?&]navidad=1/.test(location.search);
  var seen = false;
  try { seen = sessionStorage.getItem("xmas-2026") === "1"; } catch (e) {}
  if (!inSeason || seen) return;

  var lastFocus = null;
  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", onKey);
    try { sessionStorage.setItem("xmas-2026", "1"); } catch (e) {}
    if (lastFocus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }

  setTimeout(function () {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".xmas-modal__close").focus();
    document.addEventListener("keydown", onKey);
  }, 800);

  modal.querySelectorAll("[data-xmas-close]").forEach(function (el) {
    el.addEventListener("click", close);
  });
})();
