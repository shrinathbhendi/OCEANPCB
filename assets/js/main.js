/* ==========================================================================
   OCEAN PCB MACHINERY - Interactive Animations & Logic
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll Progress, Sticky Header & Back to Top
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");
  const backToTop = document.getElementById("backToTop");

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 40);
    if (backToTop) backToTop.classList.toggle("visible", scrollTop > 420);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. Mobile Navigation Drawer
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Scroll Reveal Observer
  const revealItems = document.querySelectorAll(
    ".reveal-up, .reveal-left, .reveal-right, .reveal-scale"
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  // 5. Animated Stat Counters
  const counters = document.querySelectorAll(".stat-number");
  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 1600;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const current = target * eased;

      el.textContent =
        decimals > 0
          ? current.toFixed(decimals) + suffix
          : Math.floor(current).toLocaleString() + suffix;

      if (ratio < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent =
          (decimals > 0 ? target.toFixed(decimals) : target.toLocaleString()) + suffix;
      }
    };

    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  // 6. 3D Tilt Effect on Hero Showcase Card
  const tiltCard = document.getElementById("tiltCard");
  if (tiltCard) {
    tiltCard.addEventListener("mousemove", (e) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });

    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg)";
    });
  }

  // 7. Interactive Production Line Stage Switcher
  const stageData = [
    {
      badge: "STAGE 01 • LDI & DEVELOPING",
      title: "Laser Direct Imaging & Inner-Layer Prep",
      desc: "High-contrast UV laser exposure transfers fine-line circuit patterns directly onto photoresist without film masks, eliminating thermal distortion and boosting registration yield.",
      metrics: [
        { label: "Resolution", value: "15 μm L/S" },
        { label: "Cycle Time", value: "12 sec / side" },
        { label: "Automation", value: "Full AGV Ready" },
      ],
    },
    {
      badge: "STAGE 02 • VACUUM LAMINATION",
      title: "Multi-Daylight Vacuum Press Bonding",
      desc: "Precision thermal-oil and electric platens bond prepreg and copper foils under deep vacuum, ensuring void-free dielectric layers for up to 32-layer HDI boards.",
      metrics: [
        { label: "Max Layers", value: "32 Layers" },
        { label: "Temp Uniformity", value: "±1.5°C" },
        { label: "Vacuum Level", value: "< 5 mbar" },
      ],
    },
    {
      badge: "STAGE 03 • CNC MICRO-DRILLING",
      title: "300,000 RPM Linear Motor Drilling",
      desc: "6-spindle air-bearing heads drill micro-vias with laser broken-bit verification and real-time depth control for blind and buried via stacks.",
      metrics: [
        { label: "Min Hole Size", value: "0.10 mm" },
        { label: "Hit Rate", value: "1,200 / min" },
        { label: "Positioning", value: "±2.0 μm" },
      ],
    },
    {
      badge: "STAGE 04 • ETCHING & PLATING",
      title: "Closed-Loop Wet Processing & Copper Plating",
      desc: "Horizontal oscillating spray manifolds and pulse-reverse copper plating deliver uniform trace geometry and high aspect-ratio through-hole throwing power.",
      metrics: [
        { label: "Etch Uniformity", value: "> 96%" },
        { label: "Water Recovery", value: "34% Saved" },
        { label: "Conveyor", value: "Zero-Drip" },
      ],
    },
    {
      badge: "STAGE 05 • AOI & FLYING PROBE",
      title: "AI Optical Inspection & Electrical Verification",
      desc: "Telecentric multi-angle AOI paired with 8-head flying probe testers catches opens, shorts, and impedance drift before final routing and packaging.",
      metrics: [
        { label: "AOI Resolution", value: "5 μm" },
        { label: "Probe Speed", value: "160 pts/sec" },
        { label: "False Call Rate", value: "< 0.2%" },
      ],
    },
  ];

  const stepButtons = document.querySelectorAll(".process-step");
  const detailBadge = document.getElementById("detailBadge");
  const detailTitle = document.getElementById("detailTitle");
  const detailDesc = document.getElementById("detailDesc");
  const detailMetrics = document.getElementById("detailMetrics");

  let activeStep = 0;

  const setProcessStep = (idx) => {
    const item = stageData[idx];
    if (!item || !detailBadge || !detailTitle || !detailDesc || !detailMetrics) return;

    stepButtons.forEach((btn, i) => {
      const isActive = i === idx;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    detailBadge.textContent = item.badge;
    detailTitle.textContent = item.title;
    detailDesc.textContent = item.desc;
    detailMetrics.innerHTML = item.metrics
      .map((m) => `<div class="d-metric"><span>${m.label}</span><strong>${m.value}</strong></div>`)
      .join("");
  };

  stepButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStep = parseInt(btn.dataset.step || "0", 10);
      setProcessStep(activeStep);
    });
  });

  // Auto-cycle stage every 6 seconds when visible
  setInterval(() => {
    activeStep = (activeStep + 1) % stageData.length;
    setProcessStep(activeStep);
  }, 6000);

  // 8. Hero HTML5 Canvas: Animated PCB Circuit Traces & Signal Pulses
  const canvas = document.getElementById("pcbCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let traces = [];
    let pulses = [];

    const resizeCanvas = () => {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      buildCircuitGrid();
    };

    const buildCircuitGrid = () => {
      traces = [];
      pulses = [];
      const count = Math.max(18, Math.floor(width / 65));

      for (let i = 0; i < count; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        const points = [{ x: startX, y: startY }];
        let cx = startX;
        let cy = startY;
        const segments = 3 + Math.floor(Math.random() * 4);

        for (let s = 0; s < segments; s++) {
          const len = 50 + Math.random() * 110;
          const dir = Math.floor(Math.random() * 4);
          if (dir === 0) cx += len;
          else if (dir === 1) cy += len;
          else if (dir === 2) {
            cx += len * 0.7;
            cy += len * 0.7;
          } else {
            cx += len * 0.7;
            cy -= len * 0.7;
          }
          points.push({ x: cx, y: cy });
        }

        const isGreen = i % 2 === 0;
        traces.push({
          points,
          color: isGreen ? "rgba(29, 185, 53, 0.22)" : "rgba(0, 180, 240, 0.22)",
          nodeColor: isGreen ? "rgba(40, 223, 70, 0.55)" : "rgba(0, 180, 240, 0.55)",
        });

        pulses.push({
          traceIndex: i,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
          color: isGreen ? "#28DF46" : "#00B4F0",
        });
      }
    };

    const drawCircuit = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw traces & solder pads
      traces.forEach((trace) => {
        ctx.beginPath();
        trace.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = trace.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        const first = trace.points[0];
        const last = trace.points[trace.points.length - 1];
        [first, last].forEach((node) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = trace.nodeColor;
          ctx.fill();
        });
      });

      // Draw moving data pulses along traces
      pulses.forEach((p) => {
        const trace = traces[p.traceIndex];
        if (!trace) return;

        p.progress += p.speed;
        if (p.progress >= 1) p.progress = 0;

        const pts = trace.points;
        const totalSegs = pts.length - 1;
        const scaled = p.progress * totalSegs;
        const segIdx = Math.min(Math.floor(scaled), totalSegs - 1);
        const segT = scaled - segIdx;

        const a = pts[segIdx];
        const b = pts[segIdx + 1];
        const px = a.x + (b.x - a.x) * segT;
        const py = a.y + (b.y - a.y) * segT;

        ctx.beginPath();
        ctx.arc(px, py, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(drawCircuit);
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    drawCircuit();
  }

  // 9. Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});

