/* ============================================================
   Riyadvi — Growth Staircase Trust Section (#trustStaircase)
   GSAP ScrollTrigger pins #tsPin (~300px per step) on both
   desktop and mobile.
   - Desktop (>1000px): 6 columns side-by-side; each column's
     icon+text slides down 30px and fades in as its step grows.
   - Mobile (<=1000px): 1 centered item at a time in the middle
     (old item fades up/out as next fades in), with the 6-step
     staircase growing at the bottom.
   ============================================================ */
(function () {
  function initTrustStaircase() {
    var section = document.getElementById("trustStaircase");
    var pinEl = document.getElementById("tsPin");
    var cols = Array.prototype.slice.call(document.querySelectorAll("#trustStaircase .ts-col"));
    var counterEl = document.getElementById("tsCounter");
    if (!section || !pinEl || cols.length !== 6) return;

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isDesktop = window.innerWidth >= 1000;

    // Clone each pillar's SVG icon into its mobile bar header
    cols.forEach(function (col) {
      var srcSvg = col.querySelector(".ts-icon svg");
      var dest = col.querySelector(".ts-bar-icon");
      if (srcSvg && dest && !dest.firstChild) {
        var clone = srcSvg.cloneNode(true);
        clone.removeAttribute("class");
        dest.appendChild(clone);
      }
    });

    function setActiveStep(activeIdx) {
      cols.forEach(function (col, idx) {
        col.classList.toggle("is-active", idx === activeIdx);
        col.classList.toggle("is-past", idx < activeIdx);
      });
      if (counterEl) {
        var num = String(activeIdx + 1).padStart(2, "0");
        counterEl.textContent = num + " / 06 \u00B7 Scroll to grow";
      }
    }

    function showAllStatic() {
      cols.forEach(function (col) {
        col.style.setProperty("--grow", "1");
        col.classList.add("is-visible");
        var copy = col.querySelector(".ts-copy");
        if (copy) {
          copy.style.opacity = "1";
          copy.style.transform = "translateY(0px)";
        }
      });
      setActiveStep(5);
    }

    if (reducedMotion || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      showAllStatic();
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);

    // On entry: step 01 is already up and active; steps 02..06 start at ground (--grow: 0)
    cols.forEach(function (col, idx) {
      var copy = col.querySelector(".ts-copy");
      if (idx === 0) {
        col.style.setProperty("--grow", "1");
        col.classList.add("is-visible");
        if (isDesktop && copy) {
          copy.style.opacity = "1";
          copy.style.transform = "translateY(0px)";
        }
      } else {
        col.style.setProperty("--grow", "0");
        col.classList.remove("is-visible");
        if (isDesktop && copy) {
          copy.style.opacity = "0";
          copy.style.transform = "translateY(-30px)";
        }
      }
    });
    setActiveStep(0);

    var stepsCount = cols.length - 1; // 5 growing steps (02..06)
    var scrollPerStep = 300; // ~300px of scroll per step

    function applyProgress(progress) {
      var scaled = Math.max(0, Math.min(1, progress)) * stepsCount;
      var newestIdx = 0;

      for (var i = 1; i < cols.length; i++) {
        var local = Math.max(0, Math.min(1, scaled - (i - 1)));
        var eased = 1 - Math.pow(1 - local, 2.2);
        cols[i].style.setProperty("--grow", eased.toFixed(4));
        cols[i].classList.toggle("is-visible", local > 0.08);

        if (isDesktop) {
          var copy = cols[i].querySelector(".ts-copy");
          if (copy) {
            copy.style.opacity = eased.toFixed(3);
            var ty = -30 * (1 - eased);
            copy.style.transform = "translateY(" + ty.toFixed(2) + "px)";
          }
        }

        if (local > 0.15) {
          newestIdx = i;
        }
      }

      setActiveStep(newestIdx);
    }

    var st = window.ScrollTrigger.create({
      trigger: section,
      pin: pinEl,
      start: "top top",
      end: "+=" + stepsCount * scrollPerStep,
      scrub: 0.25,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: function (self) {
        applyProgress(self.progress);
      },
      onLeaveBack: function () {
        applyProgress(0);
      }
    });

    // Rebuild if crossing 1000px breakpoint
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        var nowDesktop = window.innerWidth >= 1000;
        if (nowDesktop !== isDesktop) {
          if (st) st.kill();
          window.location.reload();
        }
      }, 220);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTrustStaircase);
  } else {
    initTrustStaircase();
  }
})();
