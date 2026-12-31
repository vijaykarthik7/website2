/* ============================================================
   Riyadvi — Sideways Zig-Zag Trust Section (#trustWave)
   GSAP ScrollTrigger pins #twPin and translates .tw-track
   horizontally from node 01 centered to node 06 centered.
   Draws straight zig-zag SVG lines connecting all 6 circle
   centers, illuminates the golden path, moves the comet dot,
   syncs the 6 bottom pill buttons, and scrolls smoothly to any
   pillar when a pill is clicked.
   ============================================================ */
(function () {
  function initTrustWave() {
    var section = document.getElementById("trustWave");
    var pinEl = document.getElementById("twPin");
    var track = document.getElementById("twTrack");
    var constellation = document.getElementById("twConstellation");
    var nodes = Array.prototype.slice.call(document.querySelectorAll("#trustWave .tw-node"));
    var pills = Array.prototype.slice.call(document.querySelectorAll("#trustWave .tw-pill"));
    var waveBase = document.getElementById("twWaveBase");
    var waveEchoTop = document.getElementById("twWaveEchoTop");
    var waveEchoBot = document.getElementById("twWaveEchoBot");
    var waveGlow = document.getElementById("twWaveGlow");
    var comet = document.getElementById("twComet");
    var counterEl = document.getElementById("twCounter");
    var progressFill = document.getElementById("twProgressFill");

    if (!section || !pinEl || !track || nodes.length !== 6) return;

    var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || typeof window.gsap === "undefined" || typeof window.ScrollTrigger === "undefined") {
      return;
    }

    window.gsap.registerPlugin(window.ScrollTrigger);

    var nodeXs = [];
    var nodeLengths = [];
    var totalPathLen = 0;
    var startX = 0;
    var endX = 0;

    function buildZigZagPath(pts, dy) {
      if (!pts.length) return "";
      var d = "M " + pts[0].x.toFixed(1) + " " + (pts[0].y + dy).toFixed(1);
      for (var i = 1; i < pts.length; i++) {
        d += " L " + pts[i].x.toFixed(1) + " " + (pts[i].y + dy).toFixed(1);
      }
      return d;
    }

    function measureAndDraw() {
      var vw = window.innerWidth;
      var vh = window.innerHeight;
      var isMob = vw < 1000;
      var pts = [];

      nodeXs = nodes.map(function (node) {
        var cx = node.offsetLeft + node.offsetWidth / 2;
        var isCrest = node.classList.contains("is-crest");
        var cy;
        if (isMob) {
          var circle = node.querySelector(".tw-circle");
          var baseTop = circle ? circle.offsetTop + circle.offsetHeight / 2 : 46;
          cy = baseTop + (isCrest ? -20 : 20);
        } else {
          var dy = vh <= 800 ? 52 : 76;
          cy = track.offsetHeight / 2 + (isCrest ? -dy : dy);
        }
        pts.push({ x: cx, y: cy });
        return cx;
      });

      var midY = isMob ? (pts[0].y + pts[1].y) / 2 : track.offsetHeight / 2;
      var lead = Math.round(vw * 0.35);
      var allPts = [{ x: pts[0].x - lead, y: midY }].concat(pts).concat([{ x: pts[pts.length - 1].x + lead, y: midY }]);

      var mainD = buildZigZagPath(allPts, 0);
      waveBase.setAttribute("d", mainD);
      waveGlow.setAttribute("d", mainD);
      waveEchoTop.setAttribute("d", buildZigZagPath(allPts, -7));
      waveEchoBot.setAttribute("d", buildZigZagPath(allPts, 7));

      totalPathLen = waveGlow.getTotalLength();
      waveGlow.style.strokeDasharray = totalPathLen + " " + totalPathLen;

      nodeLengths = nodeXs.map(function (targetX) {
        var lo = 0;
        var hi = totalPathLen;
        for (var iter = 0; iter < 16; iter++) {
          var mid = (lo + hi) / 2;
          if (waveGlow.getPointAtLength(mid).x < targetX) lo = mid;
          else hi = mid;
        }
        return (lo + hi) / 2;
      });

      if (isMob) {
        startX = vw / 2 - nodeXs[0];
        endX = vw / 2 - nodeXs[nodeXs.length - 1];
      } else {
        // 0% progress: first topic ~22% from left edge (with card clearance)
        // 100% progress: last topic ~78% from left edge (with card clearance)
        var firstScreenX = Math.max(205, Math.round(vw * 0.22));
        var lastScreenX = Math.min(vw - 205, Math.round(vw * 0.78));
        startX = firstScreenX - nodeXs[0];
        endX = lastScreenX - nodeXs[nodeXs.length - 1];
      }
    }

    function applyProgress(progress) {
      var p = Math.max(0, Math.min(1, progress));
      var curX = startX + (endX - startX) * p;
      track.style.transform = "translate3d(" + curX.toFixed(1) + "px, 0, 0)";

      if (constellation) {
        var paraX = -p * (window.innerWidth * 0.35);
        constellation.style.transform = "translate3d(" + paraX.toFixed(1) + "px, 0, 0)";
      }

      var floatIdx = p * (nodes.length - 1);
      var activeIdx = Math.round(floatIdx);

      nodes.forEach(function (node, idx) {
        node.classList.toggle("is-active", idx === activeIdx);
        node.classList.toggle("is-past", idx < activeIdx);
      });

      pills.forEach(function (pill, idx) {
        pill.classList.toggle("is-active", idx === activeIdx);
      });

      if (totalPathLen > 0 && nodeLengths.length === 6) {
        var i0 = Math.min(4, Math.floor(floatIdx));
        var frac = floatIdx - i0;
        var curLen = nodeLengths[i0] + (nodeLengths[i0 + 1] - nodeLengths[i0]) * frac;
        waveGlow.style.strokeDashoffset = (totalPathLen - curLen).toFixed(1);
        var pt = waveGlow.getPointAtLength(curLen);
        if (comet && pt) {
          comet.setAttribute("cx", pt.x.toFixed(1));
          comet.setAttribute("cy", pt.y.toFixed(1));
        }
      }

      if (counterEl) {
        var num = String(activeIdx + 1).padStart(2, "0");
        counterEl.textContent = num + " / 06 \u00B7 Scroll to travel";
      }
      if (progressFill) {
        var fillScale = (1 + floatIdx) / nodes.length;
        progressFill.style.transform = "scaleX(" + fillScale.toFixed(4) + ")";
      }
    }

    measureAndDraw();
    applyProgress(0);

    var st = window.ScrollTrigger.create({
      trigger: section,
      pin: pinEl,
      start: "top top",
      end: function () {
        return "+=" + Math.max(600, Math.round(Math.abs(startX - endX) * 0.55));
      },
      scrub: 0.2,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: function () {
        measureAndDraw();
        applyProgress(st ? st.progress : 0);
      },
      onUpdate: function (self) {
        applyProgress(self.progress);
      }
    });

    // Click any bottom pill to scroll smoothly to that pillar
    pills.forEach(function (pill, idx) {
      pill.addEventListener("click", function () {
        if (!st) return;
        var targetY = st.start + (idx / (nodes.length - 1)) * (st.end - st.start);
        window.scrollTo({ top: targetY, behavior: "smooth" });
      });
    });

    window.addEventListener("resize", function () {
      measureAndDraw();
      applyProgress(st ? st.progress : 0);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTrustWave);
  } else {
    initTrustWave();
  }
})();
