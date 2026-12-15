/* ==========================================================================
   Portfolio Interactive & Animation Engine — Jay Vincent G. Motol
   ========================================================================== */

(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA || { email: "jayvincentmotol5@gmail.com", projects: {} };
  var announcer = document.getElementById("live-announcer");
  var announceTimer = null;
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function announce(message, delayMs) {
    if (!announcer) return;
    window.clearTimeout(announceTimer);
    announcer.textContent = "";
    announceTimer = window.setTimeout(function () {
      announcer.textContent = message;
    }, delayMs || 40);
  }

  /* ------------------------------------------------------------------------
     1. Hero Pointer Spotlight, 3D Portrait Tilt & Animated Counter
     ------------------------------------------------------------------------ */
  function initHeroAnimations() {
    var hero = document.getElementById("hero-stage");
    var tiltCard = document.getElementById("hero-tilt-card");
    var finePointer = window.matchMedia("(pointer: fine)").matches;

    if (hero && finePointer && !prefersReducedMotion) {
      var targetX = 50;
      var targetY = 42;
      var tiltRx = 0;
      var tiltRy = 0;
      var rafId = 0;

      function applyPointerFrame() {
        rafId = 0;
        hero.style.setProperty("--pointer-x", targetX.toFixed(2) + "%");
        hero.style.setProperty("--pointer-y", targetY.toFixed(2) + "%");
        if (tiltCard) {
          tiltCard.style.transform =
            "perspective(900px) rotateX(" +
            tiltRx.toFixed(2) +
            "deg) rotateY(" +
            tiltRy.toFixed(2) +
            "deg)";
        }
      }

      hero.addEventListener(
        "pointermove",
        function (e) {
          var rect = hero.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var nx = (e.clientX - rect.left) / rect.width;
          var ny = (e.clientY - rect.top) / rect.height;
          targetX = Math.max(0, Math.min(100, nx * 100));
          targetY = Math.max(0, Math.min(100, ny * 100));
          tiltRy = (nx - 0.5) * 8;
          tiltRx = (0.5 - ny) * 8;
          if (!rafId) rafId = window.requestAnimationFrame(applyPointerFrame);
        },
        { passive: true }
      );

      hero.addEventListener("pointerleave", function () {
        targetX = 50;
        targetY = 42;
        tiltRx = 0;
        tiltRy = 0;
        if (!rafId) rafId = window.requestAnimationFrame(applyPointerFrame);
      });
    }

    // Soft-edged circular cursor spotlight reveal on portrait
    if (tiltCard) {
      var updateSpotlight = function (clientX, clientY) {
        var r = tiltCard.getBoundingClientRect();
        if (!r.width || !r.height) return;
        tiltCard.style.setProperty("--x", (clientX - r.left).toFixed(1) + "px");
        tiltCard.style.setProperty("--y", (clientY - r.top).toFixed(1) + "px");
        tiltCard.style.setProperty("--r", "125px");
      };
      var hideSpotlight = function () {
        tiltCard.style.setProperty("--r", "0px");
      };
      tiltCard.addEventListener("mousemove", function (e) { updateSpotlight(e.clientX, e.clientY); }, { passive: true });
      tiltCard.addEventListener("pointermove", function (e) { updateSpotlight(e.clientX, e.clientY); }, { passive: true });
      tiltCard.addEventListener("touchmove", function (e) {
        if (e.touches && e.touches[0]) updateSpotlight(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      tiltCard.addEventListener("mouseleave", hideSpotlight);
      tiltCard.addEventListener("pointerleave", hideSpotlight);
      tiltCard.addEventListener("touchend", hideSpotlight);
    }

    // Click-to-reveal hero animation (PORTFOLIO, name, and stats)
    function runHeroCounters() {
      document.querySelectorAll("[data-count-target]").forEach(function (el) {
        var target = Number(el.dataset.countTarget || 0);
        var suffix = el.dataset.countSuffix || "";
        if (prefersReducedMotion || !target) {
          el.textContent = target + suffix;
          return;
        }
        var duration = 950;
        var start = performance.now();
        function tick(now) {
          var elapsed = Math.min(1, (now - start) / duration);
          var eased = 1 - Math.pow(1 - elapsed, 3);
          var val = Math.round(eased * target);
          el.textContent = val + suffix;
          if (elapsed < 1) {
            window.requestAnimationFrame(tick);
          }
        }
        el.textContent = "0" + suffix;
        window.requestAnimationFrame(tick);
      });
    }

    if (hero) {
      if (prefersReducedMotion) {
        hero.classList.add("is-revealed");
        runHeroCounters();
      } else {
        hero.addEventListener("click", function (e) {
          if (hero.classList.contains("is-revealed")) return;
          if (e.target.closest("a, button")) return;
          hero.classList.add("is-revealed");
          runHeroCounters();
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     2. Scroll Progress, Parallax Fallback, Scroll Reveals & Signature Draw
     ------------------------------------------------------------------------ */
  function initScrollEffects() {
    var signatureWrap = document.querySelector(".signature-wrap");
    if (signatureWrap) {
      if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        signatureWrap.classList.add("is-drawn");
      } else {
        var sigObserver = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                signatureWrap.classList.add("is-drawn");
                obs.unobserve(signatureWrap);
              }
            });
          },
          { threshold: 0.35 }
        );
        sigObserver.observe(signatureWrap);
      }
    }

    if (prefersReducedMotion) return;

    var progressBar = document.getElementById("scroll-progress");
    if (progressBar && !CSS.supports("animation-timeline", "scroll()")) {
      var updateProgress = function () {
        var scrollable = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressBar.style.transform = "scaleX(" + ratio + ")";
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
    }

    var supportsViewTimeline =
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    if (!supportsViewTimeline) {
      // Reveal elements fallback
      if ("IntersectionObserver" in window) {
        document.documentElement.classList.add("js-scroll-reveal-fallback");
        var revealObserver = new IntersectionObserver(
          function (entries, obs) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
                obs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        document.querySelectorAll(".reveal-item").forEach(function (item) {
          revealObserver.observe(item);
        });
      }

      // Hero parallax fallback
      var heroEl = document.getElementById("hero-stage");
      var backdropWord = document.querySelector(".hero-backdrop-word");
      if (heroEl && backdropWord) {
        var onParallaxScroll = function () {
          var rect = heroEl.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight) {
            var offset = Math.max(0, -rect.top * 0.22);
            backdropWord.style.transform = "translateY(" + offset.toFixed(1) + "px)";
          }
        };
        window.addEventListener("scroll", onParallaxScroll, { passive: true });
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Swipeable Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initNavigationDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    var openBtn = document.getElementById("drawer-open");
    var closeBtn = document.getElementById("drawer-close");
    if (!drawer || !openBtn || !closeBtn) return;

    var scroller = drawer.querySelector(".drawer-scroller");
    var sheet = drawer.querySelector(".drawer-sheet");
    if (!scroller || !sheet) return;

    var isOpening = false;

    function openDrawer() {
      isOpening = true;
      drawer.showModal();

      if (prefersReducedMotion) {
        scroller.scrollTo({ left: 0, behavior: "instant" });
        openBtn.setAttribute("aria-expanded", "true");
        isOpening = false;
        return;
      }

      if (!CSS.supports("scroll-initial-target", "nearest")) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            scroller.scrollTo({ left: 0, behavior: "auto" });
            window.setTimeout(function () {
              isOpening = false;
            }, 350);
          });
        });
      } else {
        scroller.scrollTo({ left: 0, behavior: "auto" });
        window.setTimeout(function () {
          isOpening = false;
        }, 350);
      }
    }

    function closeDrawer() {
      isOpening = false;
      if (prefersReducedMotion) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
        drawer.close();
        openBtn.setAttribute("aria-expanded", "false");
        return;
      }
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    }

    var visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));
    var observer = new IntersectionObserver(
      function (entries) {
        var entry = entries[entries.length - 1];
        if (!entry || !drawer.open) return;
        if (entry.intersectionRatio >= 0.98) {
          isOpening = false;
          openBtn.setAttribute("aria-expanded", "true");
        } else if (!isOpening && entry.intersectionRatio < visibleThreshold) {
          drawer.close();
          openBtn.setAttribute("aria-expanded", "false");
        }
      },
      { root: drawer, threshold: [visibleThreshold, 0.98] }
    );
    observer.observe(sheet);

    if (!CSS.supports("animation-timeline", "scroll()")) {
      scroller.addEventListener(
        "scroll",
        function () {
          var width = sheet.offsetWidth || 1;
          var ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
          drawer.style.setProperty("--drawer-backdrop", String(ratio));
        },
        { passive: true }
      );
    }

    openBtn.addEventListener("click", openDrawer);
    closeBtn.addEventListener("click", closeDrawer);

    drawer.addEventListener("click", function (event) {
      if (!sheet.contains(event.target)) {
        closeDrawer();
      }
    });

    drawer.addEventListener("cancel", function (event) {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });

    drawer.querySelectorAll(".drawer-link").forEach(function (link) {
      link.addEventListener("click", function () {
        closeDrawer();
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Active Section Highlighting
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    var navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));
    if (!navLinks.length || !("IntersectionObserver" in window)) return;

    var sections = navLinks
      .map(function (link) {
        var id = link.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetId = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              if (link.getAttribute("href") === targetId) {
                link.setAttribute("aria-current", "location");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     5. Project Showcase Filter, Drag Scroll & Auto-Advance with Pause Control
     ------------------------------------------------------------------------ */
  function initShowcase() {
    var track = document.getElementById("showcase-track");
    var prevBtn = document.getElementById("carousel-prev");
    var nextBtn = document.getElementById("carousel-next");
    var autoBtn = document.getElementById("carousel-autoplay");
    var filterButtons = document.querySelectorAll(".filter-btn");
    var cards = Array.from(document.querySelectorAll(".showcase-card"));
    var filterStatus = document.getElementById("filter-status");
    if (!track || !cards.length) return;

    function getStepSize() {
      var visibleCard = cards.find(function (c) {
        return !c.hidden;
      });
      return visibleCard ? visibleCard.getBoundingClientRect().width + 24 : 360;
    }

    function stepTrack(direction) {
      var maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 4) return;
      var step = getStepSize();
      if (direction > 0) {
        if (track.scrollLeft >= maxScroll - 8) {
          track.scrollTo({ left: 0, behavior: prefersReducedMotion ? "instant" : "smooth" });
        } else {
          track.scrollBy({ left: step, behavior: prefersReducedMotion ? "instant" : "smooth" });
        }
      } else {
        if (track.scrollLeft <= 8) {
          track.scrollTo({ left: maxScroll, behavior: prefersReducedMotion ? "instant" : "smooth" });
        } else {
          track.scrollBy({ left: -step, behavior: prefersReducedMotion ? "instant" : "smooth" });
        }
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        stepTrack(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stepTrack(1);
      });
    }

    // Gentle auto-advance every 4.2s with explicit Pause/Play control (WCAG 2.2.2)
    var userAutoEnabled = !prefersReducedMotion;
    var pointerInside = false;
    var focusInside = false;
    var autoTimer = null;

    function syncAutoButton() {
      if (!autoBtn) return;
      if (userAutoEnabled) {
        autoBtn.textContent = "Pause drift";
        autoBtn.setAttribute("aria-pressed", "true");
      } else {
        autoBtn.textContent = "Play drift";
        autoBtn.setAttribute("aria-pressed", "false");
      }
    }

    function scheduleAuto() {
      window.clearInterval(autoTimer);
      if (!userAutoEnabled || prefersReducedMotion) return;
      autoTimer = window.setInterval(function () {
        if (!pointerInside && !focusInside && !document.querySelector("dialog[open]")) {
          stepTrack(1);
        }
      }, 4200);
    }

    if (autoBtn) {
      if (prefersReducedMotion) {
        autoBtn.hidden = true;
      } else {
        syncAutoButton();
        scheduleAuto();
        autoBtn.addEventListener("click", function () {
          userAutoEnabled = !userAutoEnabled;
          syncAutoButton();
          scheduleAuto();
          announce(userAutoEnabled ? "Project showcase auto-advance resumed." : "Project showcase paused.");
        });
      }
    }

    track.addEventListener("mouseenter", function () {
      pointerInside = true;
    });
    track.addEventListener("mouseleave", function () {
      pointerInside = false;
    });
    track.addEventListener("focusin", function () {
      focusInside = true;
    });
    track.addEventListener("focusout", function () {
      focusInside = track.contains(document.activeElement);
    });

    // Pointer drag-to-scroll on horizontal showcase
    var isDragging = false;
    var dragMoved = false;
    var startX = 0;
    var startScroll = 0;

    track.addEventListener("pointerdown", function (e) {
      if (e.button !== 0 || e.pointerType === "touch") return;
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.classList.add("is-dragging");
    });

    window.addEventListener("pointermove", function (e) {
      if (!isDragging) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragMoved = true;
      track.scrollLeft = startScroll - dx;
    });

    window.addEventListener("pointerup", function () {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove("is-dragging");
      if (dragMoved) {
        window.setTimeout(function () {
          dragMoved = false;
        }, 40);
      }
    });

    track.addEventListener(
      "click",
      function (e) {
        if (dragMoved) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );

    // Filter controls
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.dataset.filter || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        });

        var visibleCount = 0;
        cards.forEach(function (card) {
          var matches = filter === "all" || card.dataset.category === filter;
          card.hidden = !matches;
          if (matches) visibleCount += 1;
        });

        track.scrollTo({ left: 0, behavior: "auto" });
        if (filterStatus) {
          filterStatus.textContent =
            "Showing " + visibleCount + " project" + (visibleCount === 1 ? "" : "s") + ".";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Case Study Modal (<dialog> + Top-Layer Exit Fallback)
     ------------------------------------------------------------------------ */
  function initDetailDialog() {
    var dialog = document.getElementById("detail-dialog");
    if (!dialog) return;

    var kickerEl = document.getElementById("dialog-kicker");
    var titleEl = document.getElementById("dialog-title");
    var subtitleEl = document.getElementById("dialog-subtitle");
    var mediaWrapEl = document.getElementById("dialog-media-wrap");
    var imageEl = document.getElementById("dialog-image");
    var metricsEl = document.getElementById("dialog-metrics");
    var sectionsEl = document.getElementById("dialog-sections");
    var tagsEl = document.getElementById("dialog-tags");
    var externalLinkEl = document.getElementById("dialog-external-link");

    var supportsDisplayTransition;
    function canTransitionDisplay() {
      if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
      if (!window.CSS || !CSS.supports("transition-behavior", "allow-discrete") || !document.body) {
        return false;
      }
      var probe = document.createElement("div");
      probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
      document.body.appendChild(probe);
      getComputedStyle(probe).display;
      probe.style.display = "none";
      supportsDisplayTransition = getComputedStyle(probe).display === "block";
      probe.remove();
      return supportsDisplayTransition;
    }

    function supportsTopLayerExit() {
      return Boolean(window.CSS && CSS.supports("overlay", "auto") && canTransitionDisplay());
    }

    function closeTopLayer(element) {
      if (!element.open) return;
      if (!supportsTopLayerExit()) {
        element.setAttribute("data-closing", "");
        var animations = element.getAnimations ? element.getAnimations({ subtree: true }) : [];
        if (animations.length > 0) {
          Promise.race([
            Promise.allSettled(
              animations.map(function (a) {
                return a.finished;
              })
            ),
            new Promise(function (resolve) {
              setTimeout(resolve, 600);
            })
          ]).then(function () {
            if (!element.hasAttribute("data-closing")) return;
            element.removeAttribute("data-closing");
            if (element.open) element.close();
          });
          return;
        }
        element.removeAttribute("data-closing");
      }
      element.close();
    }

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      var outside = function (e) {
        var r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      var pressedOutside = false;
      dialog.addEventListener("pointerdown", function (e) {
        pressedOutside = outside(e);
      });
      dialog.addEventListener("pointerup", function (e) {
        if (pressedOutside && outside(e)) {
          closeTopLayer(dialog);
        }
      });
    }

    dialog.addEventListener("cancel", function (event) {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    dialog.addEventListener("submit", function (event) {
      var form = event.target;
      if (form && form.getAttribute("method") === "dialog" && !supportsTopLayerExit()) {
        event.preventDefault();
        closeTopLayer(dialog);
      }
    });

    dialog.addEventListener("close", function () {
      dialog.removeAttribute("data-closing");
      dialog.returnValue = "";
    });

    function clearChildren(node) {
      while (node.firstChild) {
        node.removeChild(node.firstChild);
      }
    }

    function openEntry(entry) {
      if (!entry) return;

      kickerEl.textContent = entry.kicker || "";
      titleEl.textContent = entry.title || "";
      subtitleEl.textContent = entry.subtitle || "";

      if (entry.image) {
        imageEl.src = entry.image;
        imageEl.alt = entry.imageAlt || "";
        mediaWrapEl.hidden = false;
      } else {
        imageEl.removeAttribute("src");
        imageEl.alt = "";
        mediaWrapEl.hidden = true;
      }

      clearChildren(metricsEl);
      if (Array.isArray(entry.metrics) && entry.metrics.length) {
        entry.metrics.forEach(function (item) {
          var wrap = document.createElement("div");
          var dt = document.createElement("dt");
          dt.textContent = item.label;
          var dd = document.createElement("dd");
          dd.textContent = item.value;
          wrap.appendChild(dt);
          wrap.appendChild(dd);
          metricsEl.appendChild(wrap);
        });
        metricsEl.hidden = false;
      } else {
        metricsEl.hidden = true;
      }

      clearChildren(sectionsEl);
      (entry.sections || []).forEach(function (sec) {
        var sectionBlock = document.createElement("section");
        var h2 = document.createElement("h2");
        h2.textContent = sec.heading;
        sectionBlock.appendChild(h2);
        (sec.paragraphs || []).forEach(function (paraText) {
          var p = document.createElement("p");
          p.textContent = paraText;
          sectionBlock.appendChild(p);
        });
        sectionsEl.appendChild(sectionBlock);
      });

      clearChildren(tagsEl);
      (entry.tags || []).forEach(function (tagText) {
        var li = document.createElement("li");
        li.textContent = tagText;
        tagsEl.appendChild(li);
      });

      if (entry.ctaLabel && entry.ctaHref) {
        externalLinkEl.textContent = entry.ctaLabel;
        externalLinkEl.setAttribute("href", entry.ctaHref);
        externalLinkEl.hidden = false;
      } else {
        externalLinkEl.hidden = true;
      }

      dialog.removeAttribute("data-closing");
      dialog.showModal();
      var dialogBody = dialog.querySelector(".dialog-body");
      if (dialogBody) dialogBody.scrollTop = 0;
    }

    externalLinkEl.addEventListener("click", function () {
      closeTopLayer(dialog);
    });

    document.querySelectorAll(".open-project-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.dataset.project;
        openEntry(data.projects[key]);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Copy Email & Print Resume
     ------------------------------------------------------------------------ */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      try {
        document.execCommand("copy");
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        temp.remove();
      }
    });
  }

  function initUtilityActions() {
    document.querySelectorAll(".copy-email-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var email = btn.dataset.copyEmail || data.email;
        copyText(email).then(function () {
          var prevText = btn.textContent;
          btn.textContent = "Copied!";
          announce("Copied email address " + email + " to clipboard.");
          window.setTimeout(function () {
            btn.textContent = prevText;
          }, 2000);
        });
      });
    });

    document.querySelectorAll("[data-print-cv]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.print();
      });
    });

    var resumeBtn = document.getElementById("open-resume-btn");
    var resumeDialog = document.getElementById("resume-dialog");
    if (resumeBtn && resumeDialog) {
      resumeBtn.addEventListener("click", function () {
        resumeDialog.showModal();
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. Accessible Contact Form Validation (:user-invalid + ARIA Sync)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var form = document.getElementById("contact-form");
    var successBox = document.getElementById("form-success");
    var successSummary = document.getElementById("success-summary");
    var mailtoLink = document.getElementById("mailto-launch");
    var copyMessageBtn = document.getElementById("copy-message-btn");
    var resetFormBtn = document.getElementById("reset-form-btn");
    if (!form || !successBox) return;

    var supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    var dirtyState = new WeakMap();
    var flagged = new WeakSet();
    var announced = new WeakSet();
    var announcedField = null;
    var lastComposedMessage = "";

    function linkError(el, shown) {
      var errorId = el.dataset.error;
      if (!errorId) return;
      var ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter(function (id) {
          return id && id !== errorId;
        });
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    }

    function spokenText(node) {
      var copy = node.cloneNode(true);
      copy.querySelectorAll('[aria-hidden="true"]').forEach(function (n) {
        n.remove();
      });
      copy.querySelectorAll('[role="img"][aria-label]').forEach(function (n) {
        n.replaceWith(n.getAttribute("aria-label") + ": ");
      });
      return copy.textContent.replace(/\s+/g, " ").trim();
    }

    function announceFieldError(el) {
      var error = document.getElementById(el.dataset.error);
      if (!error) return;
      var label = el.labels && el.labels[0] ? spokenText(el.labels[0]) + ": " : "";
      announcedField = el;
      announce(label + spokenText(error), 500);
    }

    function isFieldUserInvalid(el) {
      if (el.classList.contains("user-invalid-fallback")) return true;
      return supportsUserInvalid ? el.matches(":user-invalid") : false;
    }

    function syncAria(el, shouldAnnounce) {
      if (!el.matches || !el.matches("input, select, textarea")) return;
      if (el.type === "radio") return;

      var invalid = isFieldUserInvalid(el);
      if (invalid) {
        if (shouldAnnounce && !announced.has(el)) {
          announceFieldError(el);
          announced.add(el);
        }
        el.setAttribute("aria-invalid", "true");
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el && announcer) {
          window.clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    }

    function updateFallbackState(input) {
      var isValid = input.validity.valid;
      input.classList.toggle("user-invalid-fallback", !isValid);
      input.classList.toggle("user-valid-fallback", isValid);
      syncAria(input, !isValid);
    }

    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      syncAria(el, false);
    });

    form.addEventListener(
      "blur",
      function (e) {
        var el = e.target;
        if (el.checkValidity && el.type !== "radio") {
          if (!supportsUserInvalid || el.classList.contains("user-invalid-fallback")) {
            var state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
            state.hasBlurred = true;
            dirtyState.set(el, state);
            if (state.hasInteracted || el.classList.contains("user-invalid-fallback")) {
              updateFallbackState(el);
              return;
            }
          }
        }
        syncAria(el, true);
      },
      true
    );

    form.addEventListener("input", function (e) {
      var el = e.target;
      if (el.checkValidity && el.type !== "radio") {
        if (el.classList.contains("user-invalid-fallback") && el.validity.valid) {
          el.classList.remove("user-invalid-fallback");
          el.classList.add("user-valid-fallback");
        } else if (!supportsUserInvalid) {
          var state = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
          state.hasInteracted = true;
          dirtyState.set(el, state);
          if (state.hasBlurred) {
            updateFallbackState(el);
            return;
          }
        }
      }
      if (el.hasAttribute("aria-invalid")) {
        syncAria(el, false);
      }
    });

    form.addEventListener(
      "invalid",
      function (e) {
        var el = e.target;
        announced.add(el);
        dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
        updateFallbackState(el);
      },
      true
    );

    form.addEventListener("reset", function () {
      window.setTimeout(function () {
        Array.from(form.elements).forEach(function (el) {
          dirtyState.delete(el);
          el.classList.remove("user-invalid-fallback", "user-valid-fallback");
          syncAria(el, false);
        });
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var controls = Array.from(form.querySelectorAll("input, textarea")).filter(function (el) {
        return el.type !== "radio";
      });

      var firstInvalid = null;
      controls.forEach(function (el) {
        if (!el.checkValidity()) {
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (firstInvalid) {
        controls.forEach(function (el) {
          dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
          if (!el.validity.valid) {
            el.classList.add("user-invalid-fallback");
            el.classList.remove("user-valid-fallback");
          } else {
            el.classList.remove("user-invalid-fallback");
            el.classList.add("user-valid-fallback");
          }
          syncAria(el, false);
        });
        firstInvalid.focus();
        announce("Please fix the highlighted form fields before sending.");
        return;
      }

      var formData = new FormData(form);
      var senderName = String(formData.get("name") || "").trim();
      var senderEmail = String(formData.get("email") || "").trim();
      var topic = String(formData.get("topic") || "General Inquiry");
      var body = String(formData.get("message") || "").trim();

      lastComposedMessage =
        "Topic: " + topic + "\nFrom: " + senderName + " (" + senderEmail + ")\n\n" + body;

      var mailSubject = encodeURIComponent("[" + topic + "] Message from " + senderName);
      var mailBody = encodeURIComponent(lastComposedMessage);
      mailtoLink.href = "mailto:" + data.email + "?subject=" + mailSubject + "&body=" + mailBody;

      successSummary.textContent =
        "Thanks, " +
        senderName +
        ". Launch your email app below or copy your formatted message to send directly to " +
        data.email +
        ".";

      form.hidden = true;
      successBox.hidden = false;
      successBox.focus();
      announce("Your message is prepared and ready to send.");
    });

    if (copyMessageBtn) {
      copyMessageBtn.addEventListener("click", function () {
        if (!lastComposedMessage) return;
        copyText(lastComposedMessage).then(function () {
          copyMessageBtn.textContent = "Copied!";
          announce("Formatted message copied to clipboard.");
          window.setTimeout(function () {
            copyMessageBtn.textContent = "Copy message text";
          }, 2000);
        });
      });
    }

    if (resetFormBtn) {
      resetFormBtn.addEventListener("click", function () {
        form.reset();
        successBox.hidden = true;
        form.hidden = false;
        var nameInput = document.getElementById("contact-name");
        if (nameInput) nameInput.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     9. Initialize
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  initHeroAnimations();
  initScrollEffects();
  initNavigationDrawer();
  initActiveNav();
  initShowcase();
  initDetailDialog();
  initUtilityActions();
  initContactForm();
})();
