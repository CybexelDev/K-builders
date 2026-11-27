function onReady(fn) {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fn, { once: true });
  } else {
    fn();
  }
}

/* ---------------------------------------------------------
   1. EMAILJS CONTACT FORM + POPUP MESSAGE
--------------------------------------------------------- */

function showModal(title, message, type) {

  // remove any popup that is already open
  var old = document.getElementById("kb-modal");
  if (old) old.remove();

  var isError = type === "error";
  var accent  = isError ? "#e5534b" : "#e8b98a";
  var DURATION = 4000; // 4 seconds

  var modal = document.createElement("div");
  modal.id = "kb-modal";
  modal.setAttribute("role", "status");
  modal.setAttribute("aria-live", "polite");
  modal.style.cssText =
    "position:fixed;top:20px;right:20px;z-index:9999;" +
    "width:calc(100% - 40px);max-width:340px;overflow:hidden;" +
    "background:#fff;border:1.5px solid " + accent + ";border-radius:16px;" +
    "box-shadow:0 10px 40px rgba(0,0,0,.18);font-family:Poppins,sans-serif;" +
    "opacity:0;transform:translateY(-14px);" +
    "transition:opacity .35s ease, transform .35s ease;";

  // content row
  var row = document.createElement("div");
  row.style.cssText = "display:flex;align-items:flex-start;gap:12px;padding:16px 44px 18px 16px;position:relative;";

  var icon = document.createElement("div");
  icon.textContent = isError ? "!" : "✓";
  icon.style.cssText =
    "flex:none;width:28px;height:28px;border-radius:50%;background:" + accent + ";" +
    "color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;";

  var text = document.createElement("div");
  var h = document.createElement("div");
  h.textContent = title;
  h.style.cssText = "font-size:13px;font-weight:700;color:#0c0d0f;line-height:1.3;";
  var p = document.createElement("div");
  p.textContent = message;            // textContent keeps it safe
  p.style.cssText = "margin-top:3px;font-size:11.5px;line-height:1.5;color:#6b7280;";
  text.appendChild(h);
  text.appendChild(p);

  // small close button
  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close message");
  closeBtn.innerHTML = "&times;";
  closeBtn.style.cssText =
    "position:absolute;top:10px;right:10px;width:24px;height:24px;border:0;border-radius:50%;" +
    "background:#f1f2f4;color:#4b5060;font-size:16px;line-height:1;cursor:pointer;";

  row.appendChild(icon);
  row.appendChild(text);
  row.appendChild(closeBtn);

  // progress bar (shrinks over 4 seconds)
  var bar = document.createElement("div");
  bar.style.cssText =
    "height:3px;width:100%;background:" + accent + ";transform-origin:left;" +
    "transition:transform " + DURATION + "ms linear;";

  modal.appendChild(row);
  modal.appendChild(bar);
  document.body.appendChild(modal);

  // close function
  var timer;
  function closeModal() {
    clearTimeout(timer);
    modal.style.opacity = "0";
    modal.style.transform = "translateY(-14px)";
    setTimeout(function () { modal.remove(); }, 350);
  }

  closeBtn.addEventListener("click", closeModal);

  // animate in, start the bar, auto close after 4s
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      modal.style.opacity = "1";
      modal.style.transform = "translateY(0)";
      bar.style.transform = "scaleX(0)";
    });
  });
  timer = setTimeout(closeModal, DURATION);
}

onReady(function () {

  if (window.emailjs) {
    emailjs.init({ publicKey: "OeyatMOFypuLH8kgk" });
  }

  const form = document.getElementById("specForm");
  if (!form) return;

  const btnText = document.getElementById("btnText");
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = btnText.textContent;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    btnText.textContent = "Sending Request...";

    const templateParams = {
      name:  form.elements["name"].value.trim(),
      phone: form.elements["phone"].value.trim(),
      email: form.elements["email"].value.trim(),
      area:  form.elements["area"].value.trim(),
      type:  form.elements["type"].value,
      notes: form.elements["notes"].value.trim()
    };

    try {
      const response = await emailjs.send("service_a9g9hvr", "template_rl9nnlg", templateParams);

      if (response.status === 200) {
        btnText.textContent = "Request sent — we will call you shortly";
        form.reset();
        showModal("Request Sent", "Your consultation request has been sent successfully. We will call you shortly.", "success");
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      btnText.textContent = "Sending Failed — Try Again";
      showModal("Sending Failed", "Unable to send your request. Please try again.", "error");
    } finally {
      submitButton.disabled = false;
      if (btnText.textContent !== originalText) {
        setTimeout(function () { btnText.textContent = originalText; }, 4000);
      }
    }
  });
});
/* ---------------------------------------------------------
   2. MOBILE MENU + ACTIVE LINKS + TABS
--------------------------------------------------------- */
onReady(function () {

  const burger = document.getElementById("burger");
  const mobileMenu = document.getElementById("mobileMenu");

  if (burger && mobileMenu) {
    const mobileLinks = mobileMenu.querySelectorAll(".mobile-menu-link");
    const burgerLines = burger.querySelectorAll(".burger-line");
    let menuOpen = false;

    function openMobileMenu() {
      menuOpen = true;
      mobileMenu.classList.remove("invisible", "pointer-events-none", "opacity-0", "translate-y-[-10px]", "scale-[0.98]");
      mobileMenu.classList.add("visible", "pointer-events-auto", "opacity-100", "translate-y-0", "scale-100");
      mobileMenu.setAttribute("aria-hidden", "false");
      burger.setAttribute("aria-expanded", "true");
      burgerLines[0].classList.add("translate-y-[7px]", "rotate-45");
      burgerLines[1].classList.add("opacity-0", "scale-0");
      burgerLines[2].classList.add("-translate-y-[7px]", "-rotate-45");
    }

    function closeMobileMenu() {
      menuOpen = false;
      mobileMenu.classList.remove("visible", "pointer-events-auto", "opacity-100", "translate-y-0", "scale-100");
      mobileMenu.classList.add("invisible", "pointer-events-none", "opacity-0", "translate-y-[-10px]", "scale-[0.98]");
      mobileMenu.setAttribute("aria-hidden", "true");
      burger.setAttribute("aria-expanded", "false");
      burgerLines[0].classList.remove("translate-y-[7px]", "rotate-45");
      burgerLines[1].classList.remove("opacity-0", "scale-0");
      burgerLines[2].classList.remove("-translate-y-[7px]", "-rotate-45");
    }

    burger.addEventListener("click", function (e) {
      e.stopPropagation();
      menuOpen ? closeMobileMenu() : openMobileMenu();
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        closeMobileMenu();
        mobileLinks.forEach(function (item) {
          item.classList.remove("bg-sand", "text-white");
          item.classList.add("text-[#e6e6e7]");
        });
        this.classList.remove("text-[#e6e6e7]");
        this.classList.add("bg-sand", "text-white");
      });
    });

    document.addEventListener("click", function (e) {
      if (menuOpen && !mobileMenu.contains(e.target) && !burger.contains(e.target)) closeMobileMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuOpen) { closeMobileMenu(); burger.focus(); }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024 && menuOpen) closeMobileMenu();
    });
  }

  // desktop active link
  document.querySelectorAll(".menu-link").forEach(function (l) {
    l.addEventListener("click", function () {
      document.querySelectorAll(".menu-link").forEach(function (x) { x.classList.remove("bg-sand", "text-white"); });
      l.classList.add("bg-sand", "text-white");
    });
  });

  // tabs
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () {
      document.querySelectorAll(".tab").forEach(function (x) {
        x.classList.remove("text-black");
        x.classList.add("text-[#5b5f69]");
        var s = x.querySelector("span");
        if (s) s.remove();
      });
      t.classList.remove("text-[#5b5f69]");
      t.classList.add("text-black");
      t.insertAdjacentHTML("beforeend", '<span class="absolute -bottom-px left-0 h-px w-full bg-black"></span>');
    });
  });
});

/* ---------------------------------------------------------
   3. GSAP ANIMATIONS
--------------------------------------------------------- */
(function () {

  function init() {

    if (!window.gsap || !window.ScrollTrigger) {
      console.error("GSAP libraries are not loaded.");
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    if (window.__gsapAnimationsInitialized) return;
    window.__gsapAnimationsInitialized = true;

    const mobile = window.innerWidth < 768;
    const MOVE = mobile ? 35 : 70;
    const CLEAR = "transform,opacity,visibility";

    gsap.defaults({ ease: "power3.out", duration: 1 });

    /* ---------- helpers ---------- */

    function reveal(el, o) {
      o = o || {};
      if (!el || el.dataset.gsapReveal === "true") return;
      el.dataset.gsapReveal = "true";
      gsap.fromTo(el,
        { autoAlpha: 0, x: o.x || 0, y: o.y !== undefined ? o.y : MOVE, scale: o.scale || 0.97 },
        {
          autoAlpha: 1, x: 0, y: 0, scale: 1,
          duration: o.duration || 1.1,
          clearProps: CLEAR,
          scrollTrigger: { trigger: el, start: o.start || "top 90%", once: true }
        });
    }

    function stagger(list, o) {
      o = o || {};
      const els = gsap.utils.toArray(list).filter(function (el) { return el && el.dataset.gsapReveal !== "true"; });
      if (!els.length) return;
      els.forEach(function (el) { el.dataset.gsapReveal = "true"; });
      gsap.fromTo(els,
        { autoAlpha: 0, x: o.x || 0, y: o.y !== undefined ? o.y : MOVE, scale: o.scale || 0.96 },
        {
          autoAlpha: 1, x: 0, y: 0, scale: 1,
          duration: o.duration || 1,
          stagger: o.stagger || 0.15,
          clearProps: CLEAR,
          scrollTrigger: { trigger: o.trigger || els[0], start: o.start || "top 90%", once: true }
        });
    }

    /* ---------- 1. PAGE LOAD INTRO ---------- */

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    const nav = document.querySelector("#nav");
    const hero = document.querySelector("main > section:first-of-type");

    if (nav) {
      tl.fromTo(nav, { y: -80, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, clearProps: CLEAR });
    }

    if (hero) {
      const badge = hero.querySelector("span.inline-flex");
      const title = hero.querySelector("h1");
      const para  = hero.querySelector("p");
      const stats = hero.querySelectorAll("aside > div");

      if (badge) tl.fromTo(badge, { y: 35, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, clearProps: CLEAR }, "-=0.5");
      if (title) tl.fromTo(title, { y: 90, autoAlpha: 0, scale: 0.94 }, { y: 0, autoAlpha: 1, scale: 1, duration: 1.2, clearProps: CLEAR }, "-=0.45");
      if (para)  tl.fromTo(para,  { y: 45, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, clearProps: CLEAR }, "-=0.6");
      if (stats.length) {
        tl.fromTo(stats, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.15, duration: 0.8, clearProps: CLEAR }, "-=0.5");
      }
    }

    /* ---------- 2. HERO IMAGE + SEARCH PANEL ---------- */

    reveal(document.querySelector("#works > div"), { y: 60, scale: 0.96, duration: 1.3, start: "top 95%" });
    gsap.utils.toArray("#works .z-10 > *").forEach(function (el, i) {
      gsap.from(el, { y: 30, autoAlpha: 0, delay: 0.6 + i * 0.15, duration: 0.8, clearProps: CLEAR });
    });
    reveal(document.querySelector("#inquire"), { y: 50 });

    /* ---------- 3. SECTION HEADINGS ---------- */

    gsap.utils.toArray("section").forEach(function (section, index) {
      if (index === 0 || section.id === "estimate") return;

      const row = section.querySelector(":scope > div > div.grid");

      if (row && row.querySelector("h2")) {
        stagger(row.children, { y: 45, stagger: 0.18, scale: 1 });
      } else {
        reveal(section.querySelector("h2"), { y: 60 });
        section.querySelectorAll(":scope > div > p").forEach(function (p) { reveal(p, { y: 35, duration: 0.9 }); });
      }
    });

    /* ---------- 4. CARD GRIDS ---------- */

    ["#process", "#services", "#materials", "#standards"].forEach(function (id) {
      document.querySelectorAll(id + " .grid").forEach(function (grid) {
        const cards = grid.querySelectorAll(":scope > article");
        if (cards.length) stagger(cards, { y: 75, scale: 0.94, stagger: 0.14, duration: 1.1 });
      });
    });

    reveal(document.querySelector("#watch"), { y: 60, scale: 0.96, duration: 1.3 });
    reveal(document.querySelector("#materials .mt-8"), { y: 40 });

    /* ---------- 5. IMAGE ZOOM IN → ZOOM OUT ON SCROLL ---------- */

    ["#works", "#watch"].forEach(function (sel) {
      const box = document.querySelector(sel);
      const img = box && box.querySelector("img");
      if (!img) return;

      gsap.set(img, { scale: 1, transformOrigin: "50% 50%" });

      gsap.timeline({
        scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: 1 }
      })
      .to(img, { scale: 1.25, ease: "none", duration: 1 })   // zoom in while entering
      .to(img, { scale: 1,    ease: "none", duration: 1 });  // zoom out while leaving
    });

    /* ---------- 6. ESTIMATE ---------- */

    stagger(document.querySelectorAll("#estimate > div > div"), { y: 85, scale: 0.95, duration: 1.2 });

    /* ---------- 7. CONTACT ---------- */

    const contact = document.querySelector("#contact");
    if (contact) {
      stagger(contact.querySelectorAll(".flex.flex-col.gap-6 > div"), { x: -65, y: 0, scale: 1, stagger: 0.18 });
      reveal(contact.querySelector("#specForm"), { x: 75, y: 0, scale: 0.98, duration: 1.2 });
    }

    /* ---------- 8. FOOTER ---------- */

    const footer = document.querySelector("#footer");
    if (footer) {
      stagger(footer.querySelectorAll(":scope > div > div"), { y: 45, stagger: 0.15, scale: 1, start: "top 98%" });
      stagger(footer.querySelectorAll(".grid > div"), { y: 55, stagger: 0.15, start: "top 98%" });
    }

    /* ---------- 9. NUMBER COUNT-UP ---------- */

    document.querySelectorAll("aside b, #process article b").forEach(function (el) {
      if (el.dataset.counterInitialized === "true") return;
      const m = el.textContent.trim().match(/^(\d+)(\D*)$/);
      if (!m) return;
      const end = Number(m[1]);
      if (end > 1900) return;                       // keep the year 2014
      el.dataset.counterInitialized = "true";

      const original = el.textContent;
      const suffix = m[2];
      const counter = { value: 0 };
      el.textContent = "0" + suffix;

      gsap.to(counter, {
        value: end, duration: 2, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 92%", once: true },
        onUpdate: function () { el.textContent = Math.round(counter.value) + suffix; },
        onComplete: function () { el.textContent = original; }
      });
    });

    /* ---------- 10. BUTTON HOVER LIFT (desktop) ---------- */

    if (!mobile) {
      document.querySelectorAll("section a, section button").forEach(function (btn) {
        if (btn.closest("#nav")) return;
        btn.style.transitionProperty = "color, background-color, border-color, box-shadow";
        btn.addEventListener("mouseenter", function () { gsap.to(btn, { y: -4, duration: 0.25, ease: "power2.out", overwrite: "auto" }); });
        btn.addEventListener("mouseleave", function () { gsap.to(btn, { y: 0,  duration: 0.3,  ease: "power2.out", overwrite: "auto" }); });
      });
    }

    /* ---------- 11. SMOOTH SCROLL TO ANCHORS ---------- */

    document.documentElement.style.scrollBehavior = "auto";

    function pageTop(el) {
      let y = 0;
      while (el) { y += el.offsetTop; el = el.offsetParent; }
      return y;
    }

    let scrollTween = null;
    const scrollState = { y: 0 };

    function smoothScrollTo(targetY) {
      if (scrollTween) scrollTween.kill();

      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const endY = Math.max(0, Math.min(targetY, maxY));
      const dist = Math.abs(endY - window.pageYOffset);
      if (dist < 2) return;

      scrollState.y = window.pageYOffset;

      scrollTween = gsap.to(scrollState, {
        y: endY,
        duration: Math.min(Math.max(dist / 1400, 0.8), 2.2),
        ease: "power3.inOut",
        overwrite: true,
        onUpdate: function () { window.scrollTo(0, scrollState.y); },
        onComplete: function () { scrollTween = null; }
      });
    }

    ["wheel", "touchstart", "keydown"].forEach(function (evt) {
      window.addEventListener(evt, function () {
        if (scrollTween) { scrollTween.kill(); scrollTween = null; }
      }, { passive: true });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        const href = link.getAttribute("href");

        if (href === "#") {
          e.preventDefault();
          smoothScrollTo(0);
          return;
        }

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        smoothScrollTo(pageTop(target));
        history.pushState(null, "", href);
      });
    });

    /* ---------- 12. REFRESH AFTER IMAGES / FONTS LOAD ---------- */

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    setTimeout(function () { ScrollTrigger.refresh(); }, 500);
    console.log("GSAP OK – ScrollTriggers created:", ScrollTrigger.getAll().length);
  }

  /* ---------- load GSAP from a backup CDN if the first one failed ---------- */

  function loadScript(src, cb) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = cb;
    s.onerror = function () { console.error("Failed to load:", src); };
    document.head.appendChild(s);
  }

  function ensureGsap(cb) {
    if (window.gsap && window.ScrollTrigger) return cb();
    loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js", function () {
      loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js", cb);
    });
  }

  onReady(function () { ensureGsap(init); });

})();