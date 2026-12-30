(function () {
  const DATA = window.PORTFOLIO_DATA;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReducedMotion = () => reducedMotionQuery.matches;

  /* --------------------------------------------------
   * 1. Dynamic Copyright Year
   * -------------------------------------------------- */
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------
   * 1b. Top Scroll Progress Bar
   * -------------------------------------------------- */
  const initScrollProgress = () => {
    const bar = document.getElementById("scroll-progress-bar");
    if (!bar) return;

    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  };

  /* --------------------------------------------------
   * 3. Neural / Orbital Node Canvas + Click Ripples
   * -------------------------------------------------- */
  const initNeuralCanvas = () => {
    const canvas = document.getElementById("neural-canvas");
    if (!(canvas instanceof HTMLCanvasElement)) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hero = canvas.parentElement;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const nodes = [];
    const ripples = [];
    const NODE_COUNT = 34;

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (nodes.length === 0) {
        for (let i = 0; i < NODE_COUNT; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.38,
            vy: (Math.random() - 0.5) * 0.38,
            r: 1.8 + Math.random() * 1.8,
          });
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Expanding click ripples
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rp = ripples[rIdx];
        rp.radius += 3.6;
        rp.alpha *= 0.95;
        ctx.strokeStyle = `rgba(101, 163, 13, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
        if (rp.alpha < 0.02) ripples.splice(rIdx, 1);
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!isReducedMotion()) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 190) {
            n.x += (dx / dist) * 0.45;
            n.y += (dy / dist) * 0.45;

            // Live constellation line to cursor
            const pAlpha = (1 - dist / 190) * 0.38;
            ctx.strokeStyle = `rgba(22, 163, 74, ${pAlpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 155) {
            const alpha = (1 - dist / 155) * 0.28;
            ctx.strokeStyle = `rgba(101, 163, 13, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = i % 3 === 0 ? "rgba(22, 163, 74, 0.78)" : "rgba(101, 163, 13, 0.85)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!isReducedMotion()) {
        requestAnimationFrame(drawFrame);
      }
    };

    window.addEventListener("resize", () => {
      resize();
      if (isReducedMotion()) drawFrame();
    });

    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    hero.addEventListener("mouseleave", () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    hero.addEventListener("click", (e) => {
      if (isReducedMotion()) return;
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      ripples.push({ x: cx, y: cy, radius: 8, alpha: 0.55 });
      nodes.forEach((n) => {
        const dx = n.x - cx;
        const dy = n.y - cy;
        const d = Math.hypot(dx, dy);
        if (d > 0 && d < 160) {
          n.vx += (dx / d) * 0.45;
          n.vy += (dy / d) * 0.45;
        }
      });
    });

    resize();
    drawFrame();
  };

  /* --------------------------------------------------
   * 3b. Interactive Hero Spotlight, Pillar Switcher & Magnetic CTAs
   * -------------------------------------------------- */
  const initHeroInteractions = () => {
    const hero = document.getElementById("home");
    const spotlight = document.getElementById("hero-spotlight");
    const pillarBtns = document.querySelectorAll("[data-hero-pillar]");
    const captionEl = document.getElementById("hero-pillar-caption");

    const PILLAR_NOTES = {
      healthcare: "Grounded in B.Pharm — designing calmer, faster care coordination.",
      ai: "Exploring assistive & reflective AI concepts like HospEase AI and D.ARK.",
      technology: "Building offline-first mobile tools, AR spatial play, and digital products.",
      creativity: "Crafting human-centered experiences, storytelling, and interactive design.",
    };

    pillarBtns.forEach((btn) => {
      const activate = () => {
        const key = btn.getAttribute("data-hero-pillar");
        pillarBtns.forEach((b) => {
          const isCurrent = b === btn;
          b.setAttribute("aria-pressed", String(isCurrent));
          b.classList.toggle("bg-[#ECFCCB]", isCurrent);
          b.classList.toggle("font-semibold", isCurrent);
          b.classList.toggle("text-[#3F6212]", isCurrent);
          b.classList.toggle("text-[#475569]", !isCurrent);
          b.classList.toggle("font-medium", !isCurrent);
        });
        if (captionEl && key && PILLAR_NOTES[key]) {
          captionEl.textContent = PILLAR_NOTES[key];
        }
      };

      btn.addEventListener("click", activate);
      btn.addEventListener("mouseenter", activate);
    });

    if (!isReducedMotion() && !window.matchMedia("(pointer: coarse)").matches) {
      if (hero && spotlight) {
        hero.addEventListener("mousemove", (e) => {
          const rect = hero.getBoundingClientRect();
          const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
          const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
          spotlight.style.background = `radial-gradient(520px circle at ${xPct}% ${yPct}%, rgba(132,204,22,0.24) 0%, rgba(34,197,94,0.11) 42%, transparent 74%)`;
        });
      }

      document.querySelectorAll("[data-magnetic]").forEach((el) => {
        el.addEventListener("mousemove", (e) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          el.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "";
        });
      });
    }
  };

  /* --------------------------------------------------
   * 3b-2. Upper-Right Dossier Plane -> Official AP Logo Streamline Flow
   * -------------------------------------------------- */
  const initHeroDossierLogoFlow = () => {
    const card = document.getElementById("hero-dossier-card");
    const frontView = document.getElementById("dossier-front-view");
    const logoView = document.getElementById("dossier-logo-view");
    const closeBtn = document.getElementById("dossier-logo-close");
    const canvas = document.getElementById("ap-logo-particle-canvas");
    if (!card || !frontView || !logoView || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const SIZE = 210;
    const PADDING = 12;
    const LOGO_W = SIZE - PADDING * 2;
    const LOGO_H = SIZE - PADDING * 2;

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = SIZE;
    maskCanvas.height = SIZE;
    const maskCtx = maskCanvas.getContext("2d", { willReadFrequently: true });

    const streamCanvas = document.createElement("canvas");
    streamCanvas.width = SIZE;
    streamCanvas.height = SIZE;
    const streamCtx = streamCanvas.getContext("2d");

    let maskData = null;
    let validPoints = [];
    let logoLoaded = false;
    let isActive = false;
    let rafId = null;
    let time = 0;
    const pointer = { x: -999, y: -999, active: false };

    const logoImg = new Image();
    logoImg.src = "./logos/ap-icon-transparent.png";

    const setupCanvasResolution = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = SIZE * dpr;
      canvas.height = SIZE * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const isInsideLogo = (x, y) => {
      if (!maskData) return false;
      const ix = Math.round(x);
      const iy = Math.round(y);
      if (ix < 0 || ix >= SIZE || iy < 0 || iy >= SIZE) return false;
      const alpha = maskData[(iy * SIZE + ix) * 4 + 3];
      return alpha > 45;
    };

    const getRegionColor = (x, y) => {
      if (!maskData) return "#00A389";
      const ix = Math.max(0, Math.min(SIZE - 1, Math.round(x)));
      const iy = Math.max(0, Math.min(SIZE - 1, Math.round(y)));
      const idx = (iy * SIZE + ix) * 4;
      const r = maskData[idx];
      const g = maskData[idx + 1];
      // Navy 'A' side has low green vs Teal 'P' side
      if (g > r + 40) {
        return Math.random() > 0.28 ? "#00E5B8" : "#84CC16";
      }
      return Math.random() > 0.35 ? "#60A5FA" : "#38BDF8";
    };

    const particles = [];
    const PARTICLE_COUNT = 165;

    const spawnParticle = (p) => {
      if (validPoints.length === 0) return;
      const pt = validPoints[Math.floor(Math.random() * validPoints.length)];
      p.x = pt.x;
      p.y = pt.y;
      p.trail = [{ x: pt.x, y: pt.y }];
      p.speed = 0.75 + Math.random() * 0.95;
      p.life = 0;
      p.maxLife = 42 + Math.floor(Math.random() * 58);
      p.width = 1.1 + Math.random() * 1.4;
      p.color = getRegionColor(pt.x, pt.y);
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        const p = { x: 0, y: 0, trail: [], speed: 1, life: 0, maxLife: 60, width: 1.5, color: "#00E5B8" };
        spawnParticle(p);
        p.life = Math.floor(Math.random() * p.maxLife);
        particles.push(p);
      }
    };

    const getStreamVelocity = (x, y, t) => {
      const nx = x / SIZE;
      const ny = y / SIZE;
      const wave = Math.sin(nx * 10 + ny * 8 - t * 2.1) * 0.22;

      let vx = 0;
      let vy = 0;

      if (nx < 0.47) {
        // Left 'A' diagonal leg & crossbar: upward-right streamline
        vx = 0.52 + wave * 0.5;
        vy = -0.84 + Math.cos(nx * 9 + t * 1.8) * 0.16;
      } else {
        // Right 'P' stem & upper bowl: upward along stem, curving clockwise around bowl
        const cx = 0.62;
        const cy = 0.41;
        const dx = nx - cx;
        const dy = ny - cy;
        if (ny < 0.58 && nx > 0.52) {
          // Tangential clockwise streamline around P loop
          vx = -dy * 1.65 + 0.22;
          vy = dx * 1.65 - 0.18;
        } else {
          vx = 0.08 + wave * 0.45;
          vy = -0.96;
        }
      }

      if (pointer.active) {
        const pdx = x - pointer.x;
        const pdy = y - pointer.y;
        const dist = Math.hypot(pdx, pdy);
        if (dist > 4 && dist < 64) {
          const force = (1 - dist / 64) * 1.1;
          vx += (-pdy / dist) * force;
          vy += (pdx / dist) * force;
        }
      }

      const mag = Math.hypot(vx, vy) || 1;
      return { vx: vx / mag, vy: vy / mag };
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      if (!logoLoaded) return;

      // 1. Crisp official AP logo base
      ctx.save();
      ctx.globalAlpha = 0.92;
      ctx.drawImage(logoImg, PADDING, PADDING, LOGO_W, LOGO_H);
      ctx.restore();

      // 2. Render streamline trails & particles on offscreen buffer
      if (streamCtx) {
        streamCtx.clearRect(0, 0, SIZE, SIZE);
        streamCtx.save();
        streamCtx.lineCap = "round";

        particles.forEach((p) => {
          if (!isReducedMotion()) {
            const vel = getStreamVelocity(p.x, p.y, time);
            p.x += vel.vx * p.speed;
            p.y += vel.vy * p.speed;
            p.life += 1;
            p.trail.push({ x: p.x, y: p.y });
            if (p.trail.length > 11) p.trail.shift();

            if (p.life >= p.maxLife || !isInsideLogo(p.x, p.y)) {
              spawnParticle(p);
            }
          }

          if (p.trail.length > 1) {
            const lifeRatio = Math.sin((p.life / p.maxLife) * Math.PI);
            const alpha = Math.max(0.15, Math.min(0.95, lifeRatio));

            streamCtx.beginPath();
            streamCtx.moveTo(p.trail[0].x, p.trail[0].y);
            for (let i = 1; i < p.trail.length; i += 1) {
              streamCtx.lineTo(p.trail[i].x, p.trail[i].y);
            }
            streamCtx.strokeStyle = p.color;
            streamCtx.globalAlpha = alpha * 0.72;
            streamCtx.lineWidth = p.width;
            streamCtx.stroke();

            // Glowing particle head
            streamCtx.beginPath();
            streamCtx.arc(p.x, p.y, p.width * 0.95, 0, Math.PI * 2);
            streamCtx.fillStyle = "#FFFFFF";
            streamCtx.globalAlpha = alpha * 0.95;
            streamCtx.fill();
          }
        });

        // Strictly clip streamlines to the official AP logo silhouette
        streamCtx.globalCompositeOperation = "destination-in";
        streamCtx.globalAlpha = 1;
        streamCtx.drawImage(logoImg, PADDING, PADDING, LOGO_W, LOGO_H);
        streamCtx.restore();

        ctx.drawImage(streamCanvas, 0, 0, SIZE, SIZE);
      }

      // 3. Subtle pulse at the central medical-cross circuit node
      const nodeX = PADDING + LOGO_W * 0.502;
      const nodeY = PADDING + LOGO_H * 0.548;
      const pulse = 0.5 + 0.5 * Math.sin(time * 3.2);
      ctx.save();
      ctx.beginPath();
      ctx.arc(nodeX, nodeY, 4 + pulse * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 163, 137, ${(0.45 - pulse * 0.35).toFixed(2)})`;
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    };

    const loop = () => {
      if (!isActive) return;
      time += 0.024;
      drawFrame();
      if (!isReducedMotion()) {
        rafId = requestAnimationFrame(loop);
      }
    };

    logoImg.onload = () => {
      logoLoaded = true;
      setupCanvasResolution();
      if (maskCtx) {
        maskCtx.clearRect(0, 0, SIZE, SIZE);
        maskCtx.drawImage(logoImg, PADDING, PADDING, LOGO_W, LOGO_H);
        const imgData = maskCtx.getImageData(0, 0, SIZE, SIZE);
        maskData = imgData.data;
        validPoints = [];
        for (let y = 0; y < SIZE; y += 2) {
          for (let x = 0; x < SIZE; x += 2) {
            if (maskData[(y * SIZE + x) * 4 + 3] > 100) {
              validPoints.push({ x, y });
            }
          }
        }
        initParticles();
      }
      if (isActive) drawFrame();
    };

    const setLogoMode = (open) => {
      isActive = open;
      card.setAttribute("aria-expanded", String(open));
      card.classList.toggle("is-flipped", open);
      frontView.setAttribute("aria-hidden", String(open));
      logoView.setAttribute("aria-hidden", String(!open));

      if (open) {
        frontView.classList.add("pointer-events-none");
        logoView.classList.remove("pointer-events-none");
        logoView.classList.add("pointer-events-auto");
        if (rafId) cancelAnimationFrame(rafId);
        loop();
      } else {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        frontView.classList.remove("pointer-events-none");
        logoView.classList.add("pointer-events-none");
        logoView.classList.remove("pointer-events-auto");
      }
    };

    card.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("a")) return;
      e.stopPropagation();
      if (e.target instanceof Element && e.target.closest("#dossier-logo-close")) {
        setLogoMode(false);
        return;
      }
      setLogoMode(!isActive);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target instanceof Element && e.target.closest("a")) return;
        e.preventDefault();
        setLogoMode(!isActive);
      } else if (e.key === "Escape" && isActive) {
        setLogoMode(false);
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * SIZE;
      pointer.y = ((e.clientY - rect.top) / rect.height) * SIZE;
      pointer.active = true;
    });

    canvas.addEventListener("pointerleave", () => {
      pointer.active = false;
    });
  };

  /* --------------------------------------------------
   * 3c. Interactive Human Skeleton Portfolio Atlas
   * -------------------------------------------------- */
  const initSkeletonAtlas = () => {
    const card = document.getElementById("skeleton-atlas-card");
    const svg = document.getElementById("human-skeleton-svg");
    const ring = document.getElementById("skeleton-hotspot-ring");
    const xrayBtn = document.getElementById("skeleton-xray-toggle");
    const badgeEl = document.getElementById("bone-badge");
    const titleEl = document.getElementById("bone-title");
    const descEl = document.getElementById("bone-desc");
    const jumpEl = document.getElementById("bone-jump-link");
    const atlasTitle = document.getElementById("skeleton-atlas-title");
    const boneGroups = document.querySelectorAll("[data-bone]");
    const bonePills = document.querySelectorAll("[data-bone-pill]");
    if (!card || !svg) return;

    const BONES = {
      cranium: {
        cx: 120,
        cy: 42,
        badge: "CRANIUM · IDENTITY",
        title: "Mindset & B.Pharm Lens",
        desc: "Where pharmaceutical sciences meet curiosity, human empathy, and creative problem-solving.",
        href: "#about",
        cta: "Jump to A Little About Me →",
      },
      thorax: {
        cx: 120,
        cy: 118,
        badge: "RIBCAGE · DOMAINS",
        title: "What I Explore",
        desc: "Healthcare, Artificial Intelligence, Digital Health, Pharmaceutical Sciences, and Product Development.",
        href: "#expertise",
        cta: "Jump to What I Explore →",
      },
      hands: {
        cx: 180,
        cy: 159,
        badge: "HANDS · CREATION",
        title: "Ideas. Experiments. Real Projects.",
        desc: "7 concepts & builds—from HospEase AI and Tap & Learn to Only4U, D.ARK, Bubble Panda, REALM WARS, and Spryzen.",
        href: "#projects",
        cta: "Jump to Projects →",
      },
      spine: {
        cx: 120,
        cy: 170,
        badge: "SPINE · BACKBONE",
        title: "Every Idea Has a Beginning.",
        desc: "The timeline connecting B.Pharm foundations, AI exploration, and hands-on product building.",
        href: "#journey",
        cta: "Jump to My Journey →",
      },
      legs: {
        cx: 143,
        cy: 308,
        badge: "STRIDE · PERSPECTIVE",
        title: "There's More Than Just Projects.",
        desc: "Digital journal notes on quiet technology, emergency design, and offline-first thinking.",
        href: "#beyond",
        cta: "Jump to Beyond the Screen →",
      },
      pelvis: {
        cx: 120,
        cy: 212,
        badge: "CORE · COLLABORATION",
        title: "Have an Idea? Let's Make It Matter.",
        desc: "Start a Collaboration Quest or connect on LinkedIn to build something meaningful together.",
        href: "#connect",
        cta: "Jump to Connect →",
      },
    };

    let isXray = false;

    const selectBone = (key) => {
      const info = BONES[key];
      if (!info) return;

      if (ring) {
        ring.setAttribute("cx", String(info.cx));
        ring.setAttribute("cy", String(info.cy));
      }
      if (badgeEl) badgeEl.textContent = info.badge;
      if (titleEl) titleEl.textContent = info.title;
      if (descEl) descEl.textContent = info.desc;
      if (jumpEl) {
        jumpEl.setAttribute("href", info.href);
        jumpEl.textContent = info.cta;
      }

      boneGroups.forEach((g) => {
        const active = g.getAttribute("data-bone") === key;
        g.style.opacity = active ? "1" : "0.55";
      });

      bonePills.forEach((pill) => {
        const active = pill.getAttribute("data-bone-pill") === key;
        pill.classList.toggle("bg-[#ECFCCB]", active);
        pill.classList.toggle("border-[#65A30D]/60", active);
        pill.classList.toggle("font-semibold", active);
        pill.classList.toggle("text-[#3F6212]", active);
        pill.classList.toggle("bg-[#F4FAF0]", !active);
        pill.classList.toggle("text-[#475569]", !active);
      });
    };

    boneGroups.forEach((g) => {
      const key = g.getAttribute("data-bone");
      g.addEventListener("mouseenter", () => selectBone(key));
      g.addEventListener("click", () => selectBone(key));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectBone(key);
        }
      });
    });

    bonePills.forEach((pill) => {
      pill.addEventListener("click", () => selectBone(pill.getAttribute("data-bone-pill")));
    });

    xrayBtn?.addEventListener("click", () => {
      isXray = !isXray;
      const anatomySec = document.getElementById("anatomy");
      xrayBtn.setAttribute("aria-pressed", String(isXray));
      xrayBtn.textContent = `Parrot X-Ray: ${isXray ? "ON" : "OFF"}`;
      if (anatomySec) {
        anatomySec.classList.toggle("bg-[#071A0E]", isXray);
        anatomySec.classList.toggle("bg-[#F4FAF0]/60", !isXray);
      }
      if (titleEl) {
        titleEl.classList.toggle("text-[#F8FAFC]", isXray);
        titleEl.classList.toggle("text-[#0F172A]", !isXray);
      }
      if (descEl) {
        descEl.classList.toggle("text-[#CBD5E1]", isXray);
        descEl.classList.toggle("text-[#334155]", !isXray);
      }
      if (atlasTitle) {
        atlasTitle.classList.toggle("text-[#65E61C]", isXray);
        atlasTitle.classList.toggle("text-[#15803D]", !isXray);
      }
      if (jumpEl) {
        jumpEl.classList.toggle("text-[#65E61C]", isXray);
        jumpEl.classList.toggle("text-[#15803D]", !isXray);
      }
      svg.querySelectorAll("path, line, ellipse, circle, rect").forEach((el) => {
        if (el.id === "skeleton-hotspot-ring") return;
        const stroke = el.getAttribute("stroke");
        if (stroke === "#0F172A" || stroke === "#65E61C") {
          el.setAttribute("stroke", isXray ? "#65E61C" : "#0F172A");
        }
      });
    });

    selectBone("cranium");

    /* Articulated Movement: Poses + Cursor Tracking + Drag-to-Move */
    const stageBox = document.getElementById("skeleton-stage-box");
    const poseBtns = document.querySelectorAll("[data-skeleton-pose]");
    const joints = {
      head: document.getElementById("sk-joint-head"),
      lArm: document.getElementById("sk-joint-left-arm"),
      lFore: document.getElementById("sk-joint-left-forearm"),
      rArm: document.getElementById("sk-joint-right-arm"),
      rFore: document.getElementById("sk-joint-right-forearm"),
      lLeg: document.getElementById("sk-joint-left-leg"),
      rLeg: document.getElementById("sk-joint-right-leg"),
    };

    const POSES = {
      idle: { head: 0, lArm: 0, lFore: 0, rArm: 0, rFore: 0, lLeg: 0, rLeg: 0 },
      wave: { head: -6, lArm: 8, lFore: 12, rArm: -115, rFore: -35, lLeg: 2, rLeg: -2 },
      thinker: { head: 10, lArm: 14, lFore: 40, rArm: -55, rFore: -105, lLeg: 3, rLeg: -3 },
      builder: { head: 4, lArm: -38, lFore: -58, rArm: 38, rFore: 58, lLeg: 4, rLeg: -4 },
    };

    let currentPose = "idle";
    const target = { ...POSES.idle };
    const current = { ...POSES.idle };
    let pointerOffset = { x: 0, y: 0 };
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    let dragDelta = { x: 0, y: 0 };
    let tick = 0;

    const applyJointTransforms = () => {
      joints.head?.setAttribute("transform", `rotate(${current.head.toFixed(2)} 120 76)`);
      joints.lArm?.setAttribute("transform", `rotate(${current.lArm.toFixed(2)} 74 95)`);
      joints.lFore?.setAttribute("transform", `rotate(${current.lFore.toFixed(2)} 60 159)`);
      joints.rArm?.setAttribute("transform", `rotate(${current.rArm.toFixed(2)} 166 95)`);
      joints.rFore?.setAttribute("transform", `rotate(${current.rFore.toFixed(2)} 180 159)`);
      joints.lLeg?.setAttribute("transform", `rotate(${current.lLeg.toFixed(2)} 95 224)`);
      joints.rLeg?.setAttribute("transform", `rotate(${current.rLeg.toFixed(2)} 145 224)`);
    };

    poseBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const poseKey = btn.getAttribute("data-skeleton-pose") || "idle";
        currentPose = poseKey;
        Object.assign(target, POSES[poseKey] || POSES.idle);
        poseBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-[#ECFCCB]", active);
          b.classList.toggle("border-[#65A30D]/50", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("text-[#3F6212]", active);
          b.classList.toggle("bg-white", !active);
          b.classList.toggle("text-[#475569]", !active);
        });
        if (isReducedMotion()) {
          Object.assign(current, target);
          applyJointTransforms();
        }
      });
    });

    const resetPosBtn = document.getElementById("skeleton-reset-pos");
    let activeLimb = null;
    const vel = { head: 0, lArm: 0, lFore: 0, rArm: 0, rFore: 0, lLeg: 0, rLeg: 0 };

    const toSvgPoint = (clientX, clientY) => {
      const ctm = svg.getScreenCTM();
      if (!ctm) return { x: 120, y: 210 };
      const pt = svg.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const res = pt.matrixTransform(ctm.inverse());
      return { x: res.x, y: res.y };
    };

    const normalizeAngle = (deg) => {
      let a = deg;
      while (a > 180) a -= 360;
      while (a < -180) a += 360;
      return a;
    };

    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));

    resetPosBtn?.addEventListener("click", () => {
      Object.assign(target, POSES.idle);
      Object.keys(vel).forEach((k) => {
        vel[k] = 0;
      });
      currentPose = "idle";
      resetPosBtn.classList.add("hidden");
      if (isReducedMotion()) {
        Object.assign(current, target);
        applyJointTransforms();
      }
    });

    svg.addEventListener("pointerdown", (e) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      if (el.closest("#sk-joint-left-arm")) activeLimb = "lArm";
      else if (el.closest("#sk-joint-right-arm")) activeLimb = "rArm";
      else if (el.closest("#sk-joint-head")) activeLimb = "head";
      else if (el.closest("#sk-joint-left-leg")) activeLimb = "lLeg";
      else if (el.closest("#sk-joint-right-leg")) activeLimb = "rLeg";
      else return;

      isDragging = true;
      vel[activeLimb] = 0;
      svg.setPointerCapture(e.pointerId);
      resetPosBtn?.classList.remove("hidden");
    });

    svg.addEventListener("pointermove", (e) => {
      if (!isDragging || !activeLimb) return;
      const pt = toSvgPoint(e.clientX, e.clientY);

      if (activeLimb === "lArm") {
        const angle = (Math.atan2(pt.y - 95, pt.x - 74) * 180) / Math.PI - 100.2;
        const next = normalizeAngle(angle);
        vel.lArm = clamp(next - target.lArm, -18, 18);
        target.lArm = next;
        target.lFore = pt.y < 140 ? -26 : 0;
      } else if (activeLimb === "rArm") {
        const angle = (Math.atan2(pt.y - 95, pt.x - 166) * 180) / Math.PI - 79.8;
        const next = normalizeAngle(angle);
        vel.rArm = clamp(next - target.rArm, -18, 18);
        target.rArm = next;
        target.rFore = pt.y < 140 ? 26 : 0;
      } else if (activeLimb === "head") {
        const angle = (Math.atan2(pt.y - 76, pt.x - 120) * 180) / Math.PI + 90;
        const next = clamp(normalizeAngle(angle), -35, 35);
        vel.head = clamp(next - target.head, -12, 12);
        target.head = next;
      } else if (activeLimb === "lLeg") {
        const angle = (Math.atan2(pt.y - 224, pt.x - 95) * 180) / Math.PI - 90;
        const next = clamp(normalizeAngle(angle), -60, 60);
        vel.lLeg = clamp(next - target.lLeg, -14, 14);
        target.lLeg = next;
      } else if (activeLimb === "rLeg") {
        const angle = (Math.atan2(pt.y - 224, pt.x - 145) * 180) / Math.PI - 90;
        const next = clamp(normalizeAngle(angle), -60, 60);
        vel.rLeg = clamp(next - target.rLeg, -14, 14);
        target.rLeg = next;
      }

      if (isReducedMotion()) {
        Object.assign(current, target);
        applyJointTransforms();
      }
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      activeLimb = null;
      if (e.pointerId !== undefined && svg.hasPointerCapture(e.pointerId)) {
        svg.releasePointerCapture(e.pointerId);
      }
    };

    svg.addEventListener("pointerup", endDrag);
    svg.addEventListener("pointercancel", endDrag);

    if (stageBox && !isReducedMotion()) {
      stageBox.addEventListener("mousemove", (e) => {
        if (isDragging) return;
        const rect = stageBox.getBoundingClientRect();
        pointerOffset.x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        pointerOffset.y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      });

      stageBox.addEventListener("mouseleave", () => {
        pointerOffset = { x: 0, y: 0 };
      });

      const GRAVITY = 0.085;
      const DAMPING = 0.88;

      const stepGravity = (key, restAngle) => {
        if (activeLimb === key) return;
        const diff = target[key] - restAngle;
        // Pendulum gravity pull back toward resting pose
        const torque = -Math.sin((diff * Math.PI) / 180) * 18 * GRAVITY - diff * 0.035;
        vel[key] = (vel[key] + torque) * DAMPING;
        target[key] += vel[key];
        if (Math.abs(diff) < 0.08 && Math.abs(vel[key]) < 0.05) {
          target[key] = restAngle;
          vel[key] = 0;
        }
      };

      const animateSkeleton = () => {
        tick += 0.035;
        const poseRest = POSES[currentPose] || POSES.idle;

        // Apply angular gravity to all released limbs
        stepGravity("head", poseRest.head);
        stepGravity("lArm", poseRest.lArm);
        stepGravity("lFore", poseRest.lFore);
        stepGravity("rArm", poseRest.rArm);
        stepGravity("rFore", poseRest.rFore);
        stepGravity("lLeg", poseRest.lLeg);
        stepGravity("rLeg", poseRest.rLeg);

        const breathe = Math.sin(tick) * 2.0;
        const waveMotion = currentPose === "wave" ? Math.sin(tick * 2.6) * 14 : 0;

        const goalHead = target.head + (isDragging ? 0 : pointerOffset.x * 8);
        const goalLArm = target.lArm + (activeLimb === "lArm" ? 0 : breathe);
        const goalLFore = target.lFore + (activeLimb === "lArm" ? 0 : breathe * 0.7);
        const goalRArm = target.rArm + (activeLimb === "rArm" ? 0 : -breathe + waveMotion);
        const goalRFore = target.rFore + (activeLimb === "rArm" ? 0 : -breathe * 0.7 + waveMotion * 0.6);
        const goalLLeg = target.lLeg + (activeLimb === "lLeg" ? 0 : Math.sin(tick * 0.7) * 1.0);
        const goalRLeg = target.rLeg - (activeLimb === "rLeg" ? 0 : Math.sin(tick * 0.7) * 1.0);

        const speed = isDragging ? 0.45 : 0.25;
        current.head += (goalHead - current.head) * speed;
        current.lArm += (goalLArm - current.lArm) * speed;
        current.lFore += (goalLFore - current.lFore) * speed;
        current.rArm += (goalRArm - current.rArm) * speed;
        current.rFore += (goalRFore - current.rFore) * speed;
        current.lLeg += (goalLLeg - current.lLeg) * speed;
        current.rLeg += (goalRLeg - current.rLeg) * speed;

        applyJointTransforms();
        requestAnimationFrame(animateSkeleton);
      };

      requestAnimationFrame(animateSkeleton);
    }
  };

  /* --------------------------------------------------
   * 4. Floating Navbar Active State & Mobile Drawer
   * -------------------------------------------------- */
  const initNavigation = () => {
    const navLinks = document.querySelectorAll("[data-nav-link]");
    const sections = document.querySelectorAll("main section[id]");

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("text-[#0F172A]", isActive);
        link.classList.toggle("bg-[#84CC16]/20", isActive);
        link.classList.toggle("text-[#475569]", !isActive);
        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));

    // Mobile drawer
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-nav-drawer");
    const mobileLinks = document.querySelectorAll("[data-mobile-nav-link]");

    if (!toggleBtn || !drawer) return;

    const openDrawer = () => {
      drawer.classList.remove("hidden");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn?.focus();
    };

    const closeDrawer = () => {
      drawer.classList.add("hidden");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      toggleBtn.focus();
    };

    toggleBtn.addEventListener("click", openDrawer);
    closeBtn?.addEventListener("click", closeDrawer);
    mobileLinks.forEach((link) => link.addEventListener("click", closeDrawer));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.classList.contains("hidden")) {
        closeDrawer();
      }
    });
  };

  /* --------------------------------------------------
   * 4b. About Section Bidirectional Venn Lens + 3D Tilt
   * -------------------------------------------------- */
  const initAboutInteractions = () => {
    const lenses = document.querySelectorAll("[data-about-lens]");
    const pillars = document.querySelectorAll("[data-about-pillar]");
    const lensCard = document.getElementById("about-lens-card");
    const insightEl = document.getElementById("about-lens-insight");
    if (!lenses.length || !pillars.length) return;

    const LENS_INSIGHTS = {
      healthcare: "Pharma & Healthcare → Patient safety, clinical clarity, and accessible care.",
      ai: "AI & Tech → Assistive tools like HospEase AI and reflective concepts like D.ARK.",
      media: "Media & Communication → Turning complex systems into clear human stories.",
      product: "Product Execution → Moving from raw human friction to structured experiences.",
    };

    const activateKey = (key) => {
      pillars.forEach((card) => {
        const match = card.getAttribute("data-about-pillar") === key;
        card.classList.toggle("border-[#65A30D]", match);
        card.classList.toggle("bg-[#F4FAF0]", match);
        card.classList.toggle("shadow-lg", match);
        card.classList.toggle("-translate-y-1", match);
      });
      lenses.forEach((lens) => {
        const match = lens.getAttribute("data-about-lens") === key;
        lens.style.opacity = match ? "1" : "0.45";
        const circle = lens.querySelector("circle");
        if (circle) {
          circle.setAttribute("stroke-width", match ? "2.5" : "1.5");
        }
      });
      if (insightEl && key && LENS_INSIGHTS[key]) {
        insightEl.textContent = LENS_INSIGHTS[key];
      }
    };

    const clearAll = () => {
      pillars.forEach((card) => {
        card.classList.remove("border-[#65A30D]", "bg-[#F4FAF0]", "shadow-lg", "-translate-y-1");
      });
      lenses.forEach((lens) => {
        lens.style.opacity = "1";
        const circle = lens.querySelector("circle");
        if (circle) circle.setAttribute("stroke-width", "1.5");
      });
      if (insightEl) {
        insightEl.textContent = "Hover or tap any circle or pillar card to explore →";
      }
    };

    lenses.forEach((lens) => {
      const key = lens.getAttribute("data-about-lens");
      lens.addEventListener("mouseenter", () => activateKey(key));
      lens.addEventListener("click", () => activateKey(key));
      lens.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activateKey(key);
        }
      });
      lens.addEventListener("mouseleave", clearAll);
    });

    pillars.forEach((card) => {
      const key = card.getAttribute("data-about-pillar");
      card.addEventListener("mouseenter", () => activateKey(key));
      card.addEventListener("mouseleave", clearAll);
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });

    // Subtle 3D tilt on Academic Lens card
    if (lensCard && !isReducedMotion() && !window.matchMedia("(pointer: coarse)").matches) {
      lensCard.addEventListener("mousemove", (e) => {
        const rect = lensCard.getBoundingClientRect();
        const rx = (((e.clientY - rect.top) / rect.height - 0.5) * -6).toFixed(2);
        const ry = (((e.clientX - rect.left) / rect.width - 0.5) * 6).toFixed(2);
        lensCard.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      lensCard.addEventListener("mouseleave", () => {
        lensCard.style.transform = "";
      });
    }
  };

  /* --------------------------------------------------
   * 5. Render Expertise Interactive Explorer + Spotlight Grid
   * -------------------------------------------------- */
  const renderExpertise = () => {
    const grid = document.getElementById("expertise-grid");
    const filterBtns = document.querySelectorAll("[data-expertise-filter]");
    const explorerTag = document.getElementById("explorer-tag");
    const explorerTitle = document.getElementById("explorer-title");
    const explorerQuestion = document.getElementById("explorer-question");
    const explorerProjects = document.getElementById("explorer-projects");
    if (!grid) return;

    let activeGroup = "all";
    let selectedIndex = DATA.expertise[0].index;

    const updateExplorer = (domain) => {
      if (!domain) return;
      if (explorerTag) explorerTag.textContent = domain.tag;
      if (explorerTitle) explorerTitle.textContent = domain.title;
      if (explorerQuestion) explorerQuestion.textContent = domain.guidingQuestion;
      if (explorerProjects) {
        explorerProjects.innerHTML = domain.relatedProjects
          .map((pid) => {
            const proj = DATA.projects.find((p) => p.id === pid);
            if (!proj) return "";
            return `
              <button
                type="button"
                data-jump-project="${proj.id}"
                class="inline-flex items-center gap-1 rounded-full border border-[#65A30D]/40 bg-[#F4FAF0] px-3 py-1 font-mono-tech text-xs font-medium text-[#15803D] transition-colors hover:bg-[#ECFCCB]"
              >
                ${proj.name} ↗
              </button>
            `;
          })
          .join("");

        explorerProjects.querySelectorAll("[data-jump-project]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const pid = btn.getAttribute("data-jump-project");
            const trigger = document.querySelector(`[data-open-project="${pid}"]`);
            if (trigger instanceof HTMLElement) {
              trigger.click();
            } else {
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }
          });
        });
      }
    };

    const drawGrid = () => {
      const items =
        activeGroup === "all"
          ? DATA.expertise
          : DATA.expertise.filter((item) => item.group === activeGroup);

      if (!items.some((i) => i.index === selectedIndex) && items.length > 0) {
        selectedIndex = items[0].index;
      }

      const activeDomain = items.find((i) => i.index === selectedIndex) || items[0];
      updateExplorer(activeDomain);

      grid.innerHTML = items
        .map((item) => {
          const isSelected = item.index === selectedIndex;
          return `
            <button
              type="button"
              data-expertise-card="${item.index}"
              aria-pressed="${isSelected}"
              class="spotlight-card glass-panel group flex h-full flex-col rounded-2xl p-4 text-left transition-all duration-200 sm:p-6 ${
                isSelected
                  ? "border-[#65A30D] bg-white shadow-md sm:shadow-lg -translate-y-0.5"
                  : "hover:border-[#65A30D]/45"
              }"
            >
              <div class="mb-2.5 flex w-full items-center justify-between sm:mb-4">
                <span class="font-mono-tech text-xs font-semibold tracking-wider ${
                  isSelected ? "text-[#15803D]" : "text-[#475569] group-hover:text-[#15803D]"
                }">
                  ${item.index}
                </span>
                <span class="rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#334155] sm:text-[11px]">
                  ${item.tag}
                </span>
              </div>
              <div class="mb-2 flex items-center gap-3 sm:block">
                <div class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#84CC16]/30 sm:mb-3 sm:h-10 sm:w-10 ${
                  isSelected ? "bg-[#ECFCCB] text-[#3F6212]" : "bg-[#F4FAF0] text-[#15803D]"
                }">
                  ${item.icon}
                </div>
                <h3 class="text-base font-semibold text-[#0F172A] sm:mb-2 sm:text-lg">${item.title}</h3>
              </div>
              <p class="line-clamp-3 text-xs leading-relaxed text-[#334155] sm:line-clamp-none sm:text-sm">${item.description}</p>
            </button>
          `;
        })
        .join("");

      grid.querySelectorAll("[data-expertise-card]").forEach((card) => {
        const idx = card.getAttribute("data-expertise-card");
        const domain = items.find((i) => i.index === idx);

        card.addEventListener("click", () => {
          selectedIndex = idx;
          drawGrid();
        });

        card.addEventListener("mouseenter", () => {
          if (domain) updateExplorer(domain);
        });

        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeGroup = btn.getAttribute("data-expertise-filter") || "all";
        filterBtns.forEach((b) => {
          const isCurrent = b === btn;
          b.setAttribute("aria-pressed", String(isCurrent));
          b.classList.toggle("bg-[#ECFCCB]", isCurrent);
          b.classList.toggle("text-[#0F172A]", isCurrent);
          b.classList.toggle("font-medium", isCurrent);
          b.classList.toggle("border-[#65A30D]/60", isCurrent);
          b.classList.toggle("bg-white/70", !isCurrent);
          b.classList.toggle("text-[#475569]", !isCurrent);
        });
        drawGrid();
      });
    });

    drawGrid();
  };

  /* --------------------------------------------------
   * 6. Render Projects Interactive Stage + Grid + Drawer
   * -------------------------------------------------- */
  const initProjects = () => {
    const stageWrapper = document.getElementById("projects-stage-wrapper");
    const stageEl = document.getElementById("project-stage");
    const dockEl = document.getElementById("project-dock");
    const grid = document.getElementById("projects-grid");
    const viewButtons = document.querySelectorAll("[data-projects-view]");
    const filterButtons = document.querySelectorAll("[data-project-filter]");
    const searchInput = document.getElementById("project-search");
    const shuffleBtn = document.getElementById("projects-shuffle-btn");
    const countEl = document.getElementById("projects-count");
    const drawer = document.getElementById("project-drawer");
    const drawerBackdrop = document.getElementById("project-drawer-backdrop");
    const drawerCloseBtn = document.getElementById("drawer-close-btn");
    const drawerPrevBtn = document.getElementById("drawer-prev-btn");
    const drawerNextBtn = document.getElementById("drawer-next-btn");

    if (!grid || !drawer || !stageEl || !dockEl) return;

    let activeView = "stage";
    let activeFilter = "all";
    let searchQuery = "";
    let projectOrder = [...DATA.projects];
    let stageProjectId = projectOrder[0].id;
    let stageTab = "summary";
    let pendingDealAnim = false;
    let pendingGridShuffle = false;
    let isShuffling = false;
    let activeProjectId = null;
    let lastTriggerEl = null;

    const getVisibleProjects = () => {
      const q = searchQuery.trim().toLowerCase();
      return projectOrder.filter((p) => {
        const matchesFilter = activeFilter === "all" || p.filterGroup === activeFilter;
        const matchesQuery =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.problem.toLowerCase().includes(q) ||
          p.solution.toLowerCase().includes(q);
        return matchesFilter && matchesQuery;
      });
    };

    const renderStage = (items) => {
      if (items.length === 0) {
        stageEl.innerHTML = `
          <div class="p-12 text-center">
            <p class="font-display mb-2 text-xl font-bold text-[#0F172A]">No matching projects found</p>
            <p class="font-mono-tech text-xs text-[#475569]">Try clearing the search box or switching to "All (7)".</p>
          </div>
        `;
        dockEl.innerHTML = "";
        return;
      }

      if (!items.some((p) => p.id === stageProjectId)) {
        stageProjectId = items[0].id;
      }

      const activeIdx = items.findIndex((p) => p.id === stageProjectId);
      const frontProject = items[activeIdx] || items[0];

      // Build layered deck: up to 4 cards starting from activeIdx
      const visibleCount = Math.min(items.length, 4);
      const stackCards = [];
      for (let offset = visibleCount - 1; offset >= 0; offset--) {
        const idx = (activeIdx + offset) % items.length;
        const cardProj = items[idx];
        const isFront = offset === 0;
        const scale = 1 - offset * 0.04;
        const ty = offset * 14;
        const rot = offset === 0 ? 0 : offset % 2 === 1 ? 1.4 : -1.4;
        const z = 40 - offset * 10;
        const opacity = 1 - offset * 0.14;

        const tabContent =
          stageTab === "problem"
            ? `<p class="text-sm leading-relaxed text-[#334155] sm:text-base">${cardProj.problem}</p>`
            : stageTab === "solution"
            ? `<p class="text-sm leading-relaxed text-[#334155] sm:text-base">${cardProj.solution}</p>`
            : `<p class="text-sm leading-relaxed text-[#334155] sm:text-base">${cardProj.shortDescription}</p>`;

        const dealClass = isFront && pendingDealAnim ? "deck-deal-in" : "";

        stackCards.push(`
          <article
            ${isFront ? 'id="swap-front-card"' : `data-swap-jump="${cardProj.id}"`}
            data-stack-card="true"
            data-cursor-project="true"
            style="z-index: ${z}; transform: translate3d(0, ${ty}px, 0) scale(${scale}) rotate(${rot}deg); opacity: ${opacity}; ${isFront ? "touch-action: pan-y;" : ""}"
            class="${isFront ? `relative cursor-grab active:cursor-grabbing ${dealClass}` : "absolute inset-0 hidden cursor-pointer sm:block"} overflow-hidden rounded-2xl border border-[#0F172A]/12 bg-white shadow-md transition-all duration-300 sm:rounded-3xl sm:shadow-xl"
          >
            <div class="grid grid-cols-1 lg:grid-cols-12">
              <div class="relative min-h-[164px] overflow-hidden border-b border-[#0F172A]/[0.08] sm:min-h-[220px] lg:col-span-6 lg:min-h-[380px] lg:border-r lg:border-b-0">
                ${window.createProjectArtwork(cardProj)}
                <div class="absolute top-3 right-3 left-3 flex flex-wrap items-center justify-between gap-1.5 sm:top-4 sm:right-4 sm:left-4">
                  <span class="rounded-full border border-[#0F172A]/10 bg-white/90 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#334155] backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
                    ${cardProj.category}
                  </span>
                  <span class="rounded-full border border-[#65A30D]/40 bg-[#ECFCCB]/95 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#3F6212] backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
                    ${cardProj.status}
                  </span>
                </div>
                <div class="absolute bottom-3 left-3 rounded-full border border-[#0F172A]/10 bg-white/85 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#15803D] backdrop-blur-md sm:bottom-4 sm:left-4 sm:px-3 sm:py-1 sm:text-xs">
                  ${cardProj.index} / 0${DATA.projects.length}
                </div>
              </div>

              <div class="flex flex-col justify-between bg-white p-4 sm:p-8 lg:col-span-6">
                <div>
                  <div class="mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-4">
                    <span class="font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[#15803D] sm:text-[11px]">
                      Drag Card to Swap ↔
                    </span>
                    <div class="inline-flex rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] p-1" role="tablist" aria-label="Project details tabs">
                      <button type="button" data-stage-tab="summary" role="tab" aria-selected="${stageTab === "summary"}" class="rounded-full px-2.5 py-1 font-mono-tech text-[10px] transition-colors sm:px-3 sm:text-[11px] ${stageTab === "summary" ? "bg-white font-semibold text-[#15803D] shadow-sm" : "text-[#475569] hover:text-[#0F172A]"}">
                        Overview
                      </button>
                      <button type="button" data-stage-tab="problem" role="tab" aria-selected="${stageTab === "problem"}" class="rounded-full px-2.5 py-1 font-mono-tech text-[10px] transition-colors sm:px-3 sm:text-[11px] ${stageTab === "problem" ? "bg-white font-semibold text-[#15803D] shadow-sm" : "text-[#475569] hover:text-[#0F172A]"}">
                        Problem
                      </button>
                      <button type="button" data-stage-tab="solution" role="tab" aria-selected="${stageTab === "solution"}" class="rounded-full px-2.5 py-1 font-mono-tech text-[10px] transition-colors sm:px-3 sm:text-[11px] ${stageTab === "solution" ? "bg-white font-semibold text-[#15803D] shadow-sm" : "text-[#475569] hover:text-[#0F172A]"}">
                        Concept
                      </button>
                    </div>
                  </div>

                  <h3 class="font-display mb-2 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:mb-3 sm:text-4xl">
                    ${cardProj.name}
                  </h3>

                  <div class="mb-4 min-h-0 sm:mb-5 sm:min-h-[84px]">
                    ${tabContent}
                  </div>

                  <div class="mb-4 flex flex-wrap gap-1.5 sm:mb-5 sm:gap-2">
                    ${cardProj.techStack
                      .map(
                        (t) =>
                          `<span class="rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#334155] sm:px-3 sm:py-1 sm:text-[11px]">${t}</span>`
                      )
                      .join("")}
                  </div>
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#0F172A]/[0.08] pt-3.5 sm:gap-3 sm:pt-4">
                  <div class="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      id="stage-prev-btn"
                      aria-label="Swap to previous project card"
                      class="rounded-full border border-[#0F172A]/15 bg-[#F4FAF0] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#0F172A] transition-colors hover:border-[#65A30D]/50 sm:px-3.5 sm:py-2"
                    >
                      ← Swap
                    </button>
                    <button
                      type="button"
                      id="stage-next-btn"
                      aria-label="Swap to next project card"
                      class="rounded-full border border-[#0F172A]/15 bg-[#F4FAF0] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#0F172A] transition-colors hover:border-[#65A30D]/50 sm:px-3.5 sm:py-2"
                    >
                      Swap →
                    </button>
                  </div>
                  <button
                    type="button"
                    data-open-project="${cardProj.id}"
                    class="gradient-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-white sm:gap-2 sm:px-5 sm:py-2.5"
                  >
                    Open Brief
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </div>
          </article>
        `);
      }

      stageEl.innerHTML = stackCards.join("");
      pendingDealAnim = false;

      const p = frontProject;
      dockEl.innerHTML = items
        .map((item) => {
          const isCurrent = item.id === p.id;
          return `
            <button
              type="button"
              data-dock-project="${item.id}"
              aria-pressed="${isCurrent}"
              class="glass-panel group flex min-w-[164px] shrink-0 snap-start flex-col justify-between rounded-2xl p-3 text-left transition-all sm:min-w-0 ${
                isCurrent
                  ? "border-[#65A30D] bg-[#ECFCCB]/75 shadow-sm -translate-y-0.5"
                  : "bg-white/85 hover:border-[#65A30D]/45 hover:bg-[#F4FAF0]"
              }"
            >
              <div class="mb-2 flex items-center justify-between">
                <span class="font-mono-tech text-[10px] font-semibold ${isCurrent ? "text-[#3F6212]" : "text-[#475569]"}">
                  ${item.index}
                </span>
                <span class="h-1.5 w-1.5 rounded-full ${isCurrent ? "bg-[#65E61C]" : "bg-[#0F172A]/15"}"></span>
              </div>
              <div>
                <p class="font-display truncate text-sm font-bold text-[#0F172A]">${item.name}</p>
                <p class="truncate font-mono-tech text-[10px] text-[#475569]">${item.category}</p>
              </div>
            </button>
          `;
        })
        .join("");

      const swapBy = (dir) => {
        const front = document.getElementById("swap-front-card");
        const nextIdx = (activeIdx + dir + items.length) % items.length;
        if (front && !isReducedMotion()) {
          front.style.transition = "transform 0.24s ease, opacity 0.24s ease";
          front.style.transform = `translate3d(${dir > 0 ? -180 : 180}px, -12px, 0) rotate(${dir > 0 ? -6 : 6}deg)`;
          front.style.opacity = "0";
          setTimeout(() => {
            stageProjectId = items[nextIdx].id;
            pendingDealAnim = true;
            renderStage(items);
          }, 200);
        } else {
          stageProjectId = items[nextIdx].id;
          renderStage(items);
        }
      };

      // Swipe / Drag-to-Swap on front card
      const frontCard = document.getElementById("swap-front-card");
      if (frontCard) {
        let cardDragging = false;
        let startX = 0;
        let dx = 0;

        frontCard.addEventListener("pointerdown", (e) => {
          if (e.target instanceof Element && e.target.closest("button, a")) return;
          cardDragging = true;
          startX = e.clientX;
          dx = 0;
          frontCard.style.transition = "none";
          frontCard.setPointerCapture(e.pointerId);
        });

        frontCard.addEventListener("pointermove", (e) => {
          if (!cardDragging) return;
          dx = e.clientX - startX;
          const rot = (dx * 0.035).toFixed(2);
          frontCard.style.transform = `translate3d(${dx}px, 0, 0) rotate(${rot}deg)`;
        });

        const releaseCard = (e) => {
          if (!cardDragging) return;
          cardDragging = false;
          if (e.pointerId !== undefined && frontCard.hasPointerCapture(e.pointerId)) {
            frontCard.releasePointerCapture(e.pointerId);
          }
          if (Math.abs(dx) > 85) {
            swapBy(dx < 0 ? 1 : -1);
          } else {
            frontCard.style.transition = "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)";
            frontCard.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
          }
        };

        frontCard.addEventListener("pointerup", releaseCard);
        frontCard.addEventListener("pointercancel", releaseCard);
      }

      stageEl.querySelectorAll("[data-swap-jump]").forEach((bgCard) => {
        bgCard.addEventListener("click", () => {
          stageProjectId = bgCard.getAttribute("data-swap-jump");
          pendingDealAnim = true;
          renderStage(items);
        });
      });

      stageEl.querySelectorAll("[data-stage-tab]").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
          stageTab = tabBtn.getAttribute("data-stage-tab") || "summary";
          renderStage(items);
        });
      });

      document.getElementById("stage-prev-btn")?.addEventListener("click", () => swapBy(-1));
      document.getElementById("stage-next-btn")?.addEventListener("click", () => swapBy(1));

      stageEl.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lastTriggerEl = btn;
          openDrawer(btn.getAttribute("data-open-project"), true);
        });
      });

      dockEl.querySelectorAll("[data-dock-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const targetId = btn.getAttribute("data-dock-project");
          if (targetId && targetId !== stageProjectId) {
            stageProjectId = targetId;
            pendingDealAnim = true;
            renderStage(items);
          }
        });
      });
    };

    const renderGrid = () => {
      const items = getVisibleProjects();
      if (countEl) {
        countEl.textContent = `${items.length} / ${DATA.projects.length}`;
      }

      renderStage(items);

      if (items.length === 0) {
        grid.innerHTML = `
          <div class="glass-panel col-span-full rounded-2xl p-10 text-center">
            <p class="font-display mb-2 text-lg font-bold text-[#0F172A]">No matching projects found</p>
            <p class="font-mono-tech text-xs text-[#475569]">Try clearing the search box or switching to "All (7)".</p>
          </div>
        `;
        return;
      }

      const shouldAnimateGrid = pendingGridShuffle && !isReducedMotion();
      pendingGridShuffle = false;

      grid.innerHTML = items
        .map((p, idx) => {
          const spanClass = p.featured && activeFilter === "all" && !searchQuery ? "md:col-span-2" : "";
          const shuffleStyle = shouldAnimateGrid ? `animation-delay: ${idx * 45}ms;` : "";
          return `
            <article class="spotlight-card glass-panel group flex flex-col overflow-hidden rounded-2xl transition-all hover:border-[#65A30D]/55 ${spanClass} ${shouldAnimateGrid ? "grid-shuffle-card" : ""}" data-cursor-project="true" style="${shuffleStyle}">
              <div class="relative ${spanClass ? "h-56 sm:h-64" : "h-48"} w-full overflow-hidden border-b border-[#0F172A]/[0.08]">
                <div class="h-full w-full transition-transform duration-500 group-hover:scale-105">
                  ${window.createProjectArtwork(p)}
                </div>
                <div class="absolute top-3.5 right-3.5 left-3.5 flex flex-wrap items-center justify-between gap-1.5">
                  <span class="max-w-full rounded-full border border-[#0F172A]/10 bg-white/90 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#334155] backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
                    ${p.category}
                  </span>
                  <span class="rounded-full border border-[#65A30D]/35 bg-[#ECFCCB]/95 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#3F6212] backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
                    ${p.status}
                  </span>
                </div>
              </div>
              <div class="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span class="font-mono-tech text-xs text-[#475569]">PROJECT ${p.index}</span>
                    <!-- Inline Card Mode Toggle -->
                    <div class="inline-flex rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] p-0.5" role="group" aria-label="Card view mode for ${p.name}">
                      <button
                        type="button"
                        data-card-mode="overview"
                        data-card-id="${p.id}"
                        aria-pressed="true"
                        class="rounded-full bg-white px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#15803D] shadow-sm transition-colors"
                      >
                        Overview
                      </button>
                      <button
                        type="button"
                        data-card-mode="insight"
                        data-card-id="${p.id}"
                        aria-pressed="false"
                        class="rounded-full px-2.5 py-0.5 font-mono-tech text-[10px] text-[#475569] transition-colors hover:text-[#0F172A]"
                      >
                        Problem &amp; Concept
                      </button>
                    </div>
                  </div>
                  <h3 class="font-display mb-2 text-2xl font-bold text-[#0F172A] transition-colors group-hover:text-[#15803D]">
                    ${p.name}
                  </h3>
                  <div data-card-panel="overview-${p.id}" class="mb-5">
                    <p class="text-sm leading-relaxed text-[#334155]">${p.shortDescription}</p>
                  </div>
                  <div data-card-panel="insight-${p.id}" class="mb-5 hidden space-y-2.5 rounded-xl border border-[#65A30D]/20 bg-[#F4FAF0]/75 p-3.5 text-xs leading-relaxed text-[#334155]">
                    <p><strong class="font-mono-tech text-[11px] text-[#15803D]">PROBLEM:</strong> ${p.problem}</p>
                    <p><strong class="font-mono-tech text-[11px] text-[#4D7C0F]">CONCEPT:</strong> ${p.solution}</p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#0F172A]/[0.08] pt-4">
                  <span class="font-mono-tech text-[11px] text-[#475569]">${p.techStack.join(" · ")}</span>
                  <button
                    type="button"
                    data-open-project="${p.id}"
                    class="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#65A30D]/40 bg-[#ECFCCB]/70 px-4 py-1.5 text-xs font-semibold text-[#3F6212] transition-colors hover:bg-[#ECFCCB]"
                  >
                    Open Brief
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      grid.querySelectorAll(".spotlight-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
      });

      grid.querySelectorAll("[data-card-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.getAttribute("data-card-mode");
          const pid = btn.getAttribute("data-card-id");
          const overviewPanel = grid.querySelector(`[data-card-panel="overview-${pid}"]`);
          const insightPanel = grid.querySelector(`[data-card-panel="insight-${pid}"]`);
          const siblingBtns = grid.querySelectorAll(`[data-card-id="${pid}"]`);

          siblingBtns.forEach((b) => {
            const active = b.getAttribute("data-card-mode") === mode;
            b.setAttribute("aria-pressed", String(active));
            b.classList.toggle("bg-white", active);
            b.classList.toggle("font-semibold", active);
            b.classList.toggle("text-[#15803D]", active);
            b.classList.toggle("shadow-sm", active);
            b.classList.toggle("text-[#475569]", !active);
          });

          overviewPanel?.classList.toggle("hidden", mode !== "overview");
          insightPanel?.classList.toggle("hidden", mode !== "insight");
        });
      });

      grid.querySelectorAll("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
          lastTriggerEl = btn;
          openDrawer(btn.getAttribute("data-open-project"), true);
        });
      });
    };

    const populateDrawer = (project) => {
      document.getElementById("drawer-artwork").innerHTML = window.createProjectArtwork(project);
      document.getElementById("drawer-category").textContent = project.category;
      document.getElementById("drawer-status").textContent = project.status;
      document.getElementById("drawer-project-title").textContent = project.name;
      document.getElementById("drawer-short-desc").textContent = project.shortDescription;
      document.getElementById("drawer-problem").textContent = project.problem;
      document.getElementById("drawer-solution").textContent = project.solution;
      document.getElementById("drawer-tech-stack").innerHTML = project.techStack
        .map(
          (tech) =>
            `<span class="rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] px-3 py-1 font-mono-tech text-xs text-[#334155]">${tech}</span>`
        )
        .join("");

      const idx = DATA.projects.findIndex((item) => item.id === project.id);
      drawerPrevBtn.disabled = idx <= 0;
      drawerNextBtn.disabled = idx >= DATA.projects.length - 1;
      drawerPrevBtn.classList.toggle("opacity-40", idx <= 0);
      drawerNextBtn.classList.toggle("opacity-40", idx >= DATA.projects.length - 1);
    };

    const openDrawer = (projectId) => {
      const project = DATA.projects.find((p) => p.id === projectId);
      if (!project) return;
      window.location.href = `./${project.id}/`;
    };

    const closeDrawer = () => {
      drawer.classList.add("hidden");
      document.body.style.overflow = "";
      activeProjectId = null;
      lastTriggerEl?.focus();
    };

    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeView = btn.getAttribute("data-projects-view") || "stage";
        viewButtons.forEach((b) => {
          const isCurrent = b === btn;
          b.setAttribute("aria-pressed", String(isCurrent));
          b.classList.toggle("bg-white", isCurrent);
          b.classList.toggle("font-semibold", isCurrent);
          b.classList.toggle("text-[#15803D]", isCurrent);
          b.classList.toggle("shadow-sm", isCurrent);
          b.classList.toggle("text-[#475569]", !isCurrent);
        });
        stageWrapper?.classList.toggle("hidden", activeView !== "stage");
        grid.classList.toggle("hidden", activeView !== "grid");
        grid.classList.toggle("grid", activeView === "grid");
      });
    });

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-project-filter") || "all";
        filterButtons.forEach((b) => {
          const isSelected = b === btn;
          b.setAttribute("aria-pressed", String(isSelected));
          b.classList.toggle("bg-[#ECFCCB]", isSelected);
          b.classList.toggle("text-[#0F172A]", isSelected);
          b.classList.toggle("border-[#65A30D]/60", isSelected);
          b.classList.toggle("text-[#475569]", !isSelected);
        });
        renderGrid();
      });
    });

    searchInput?.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderGrid();
    });

    shuffleBtn?.addEventListener("click", () => {
      if (isShuffling) return;
      const visible = getVisibleProjects();
      if (visible.length <= 1) return;

      const shuffleOrder = () => {
        const prevFront = stageProjectId;
        for (let i = projectOrder.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [projectOrder[i], projectOrder[j]] = [projectOrder[j], projectOrder[i]];
        }
        const nextVisible = getVisibleProjects();
        if (nextVisible.length > 1 && nextVisible[0].id === prevFront) {
          const first = projectOrder.findIndex((p) => p.id === nextVisible[0].id);
          const second = projectOrder.findIndex((p) => p.id === nextVisible[1].id);
          if (first >= 0 && second >= 0) {
            [projectOrder[first], projectOrder[second]] = [projectOrder[second], projectOrder[first]];
          }
        }
        const updatedVisible = getVisibleProjects();
        if (updatedVisible.length > 0) {
          stageProjectId = updatedVisible[0].id;
        }
      };

      if (activeView === "stage" && !isReducedMotion()) {
        isShuffling = true;
        const cards = stageEl.querySelectorAll("[data-stack-card]");
        cards.forEach((card, idx) => {
          card.style.animationDelay = `${idx * 35}ms`;
          card.classList.add(idx % 2 === 0 ? "deck-shuffle-left" : "deck-shuffle-right");
        });
        setTimeout(() => {
          shuffleOrder();
          pendingDealAnim = true;
          renderGrid();
          isShuffling = false;
        }, 430);
      } else {
        shuffleOrder();
        pendingGridShuffle = activeView === "grid";
        pendingDealAnim = activeView === "stage";
        renderGrid();
      }
    });

    drawerCloseBtn?.addEventListener("click", closeDrawer);
    drawerBackdrop?.addEventListener("click", closeDrawer);

    drawerPrevBtn?.addEventListener("click", () => {
      const idx = DATA.projects.findIndex((p) => p.id === activeProjectId);
      if (idx > 0) openDrawer(DATA.projects[idx - 1].id, false);
    });

    drawerNextBtn?.addEventListener("click", () => {
      const idx = DATA.projects.findIndex((p) => p.id === activeProjectId);
      if (idx >= 0 && idx < DATA.projects.length - 1) {
        openDrawer(DATA.projects[idx + 1].id, false);
      }
    });

    window.addEventListener("keydown", (e) => {
      if (drawer.classList.contains("hidden")) return;
      if (e.key === "Escape") {
        closeDrawer();
      } else if (e.key === "ArrowLeft") {
        const idx = DATA.projects.findIndex((p) => p.id === activeProjectId);
        if (idx > 0) openDrawer(DATA.projects[idx - 1].id, false);
      } else if (e.key === "ArrowRight") {
        const idx = DATA.projects.findIndex((p) => p.id === activeProjectId);
        if (idx >= 0 && idx < DATA.projects.length - 1) {
          openDrawer(DATA.projects[idx + 1].id, false);
        }
      }
    });

    renderGrid();
  };

  /* --------------------------------------------------
   * 7. Render Beyond the Screen Journal & Journey Timeline
   * -------------------------------------------------- */
  const renderJournal = () => {
    const container = document.getElementById("journal-list");
    if (!container) return;

    container.innerHTML = DATA.journal
      .map(
        (entry, idx) => `
        <article class="group border-b border-[#0F172A]/[0.08] py-3.5 first:border-t sm:py-5">
          <button
            type="button"
            data-journal-toggle="${idx}"
            aria-expanded="${idx === 0 ? "true" : "false"}"
            class="flex w-full items-start justify-between gap-4 py-2 text-left"
          >
            <div>
              <div class="mb-2 flex flex-wrap items-center gap-3">
                <span class="font-mono-tech text-xs font-semibold text-[#475569] transition-colors group-hover:text-[#15803D]">
                  ${entry.index}
                </span>
                <span class="rounded-full border border-[#65A30D]/30 bg-[#ECFCCB] px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#3F6212]">
                  ${entry.tag}
                </span>
              </div>
              <h3 class="font-display text-xl font-bold text-[#0F172A] transition-colors group-hover:text-[#15803D] sm:text-2xl">
                ${entry.title}
              </h3>
            </div>
            <span
              data-journal-icon="${idx}"
              class="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0F172A]/10 bg-white text-[#15803D] transition-transform duration-200 ${idx === 0 ? "rotate-45" : ""}"
              aria-hidden="true"
            >
              +
            </span>
          </button>
          <div
            data-journal-body="${idx}"
            class="${idx === 0 ? "" : "hidden"} pt-2 pb-2 text-sm leading-relaxed text-[#334155] sm:text-base"
          >
            ${entry.excerpt}
          </div>
        </article>
      `
      )
      .join("");

    container.querySelectorAll("[data-journal-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-journal-toggle");
        const body = container.querySelector(`[data-journal-body="${idx}"]`);
        const icon = container.querySelector(`[data-journal-icon="${idx}"]`);
        const isExpanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isExpanded));
        body?.classList.toggle("hidden", isExpanded);
        icon?.classList.toggle("rotate-45", !isExpanded);
      });
    });
  };

  /* --------------------------------------------------
   * 7b. Blogs & Field Notes Section + Reader Modal
   * -------------------------------------------------- */
  const initBlogs = () => {
    const grid = document.getElementById("blogs-grid");
    const searchInput = document.getElementById("blog-search");
    const filterButtons = document.querySelectorAll("[data-blog-filter]");
    const modal = document.getElementById("blog-reader-modal");
    const modalBackdrop = document.getElementById("blog-modal-backdrop");
    const modalClose = document.getElementById("blog-modal-close");
    const modalCategory = document.getElementById("blog-modal-category");
    const modalMeta = document.getElementById("blog-modal-meta");
    const modalCover = document.getElementById("blog-modal-cover");
    const modalTitle = document.getElementById("blog-modal-title");
    const modalTags = document.getElementById("blog-modal-tags");
    const modalBody = document.getElementById("blog-modal-body");

    if (!grid) return;

    const blogs = Array.isArray(DATA.blogs) ? DATA.blogs : [];
    let activeCategory = "all";
    let query = "";

    const escapeHtml = (str) =>
      String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const formatContent = (raw) => {
      const blocks = String(raw || "").split(/\n\s*\n/).filter(Boolean);
      return blocks
        .map((block) => {
          const trimmed = block.trim();
          if (trimmed.startsWith("## ")) {
            return `<h4 class="font-display pt-2 text-lg font-bold text-[#0F172A] sm:text-xl">${escapeHtml(trimmed.slice(3))}</h4>`;
          }
          return `<p>${escapeHtml(trimmed)}</p>`;
        })
        .join("");
    };

    const openBlog = (blogId) => {
      const blog = blogs.find((b) => b.id === blogId);
      if (!blog || !modal) return;
      if (modalCategory) modalCategory.textContent = blog.category || "Article";
      if (modalMeta) modalMeta.textContent = `${blog.date || ""} · ${blog.readTime || "3 min read"}`;
      if (modalCover) {
        if (blog.coverImage) {
          modalCover.src = blog.coverImage;
          modalCover.alt = blog.title || "Blog cover";
          modalCover.classList.remove("hidden");
        } else {
          modalCover.src = "";
          modalCover.classList.add("hidden");
        }
      }
      if (modalTitle) modalTitle.textContent = blog.title || "";
      if (modalTags) {
        modalTags.innerHTML = (blog.tags || [])
          .map(
            (tag) =>
              `<span class="rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#334155]">${escapeHtml(tag)}</span>`
          )
          .join("");
      }
      if (modalBody) modalBody.innerHTML = formatContent(blog.content || blog.excerpt || "");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
    };

    const closeBlog = () => {
      if (!modal) return;
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    };

    const renderBlogs = () => {
      const q = query.trim().toLowerCase();
      const visible = blogs.filter((b) => {
        const matchesCat = activeCategory === "all" || b.category === activeCategory;
        const matchesQuery =
          !q ||
          (b.title || "").toLowerCase().includes(q) ||
          (b.excerpt || "").toLowerCase().includes(q) ||
          (b.category || "").toLowerCase().includes(q) ||
          (b.tags || []).some((t) => t.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      });

      if (visible.length === 0) {
        grid.innerHTML = `
          <div class="glass-panel col-span-full rounded-3xl border border-[#0F172A]/10 bg-white/90 p-10 text-center">
            <p class="font-display mb-2 text-xl font-bold text-[#0F172A]">No matching blog posts</p>
            <p class="font-mono-tech mb-4 text-xs text-[#475569]">Try another filter or publish a new post from /admin.</p>
            <a href="./admin/?tab=blogs" class="inline-flex items-center gap-1.5 rounded-full bg-[#15803D] px-4 py-2 font-mono-tech text-xs font-semibold text-white">
              + Add Blog in /admin
            </a>
          </div>
        `;
        return;
      }

      grid.innerHTML = visible
        .map(
          (blog) => `
          <article class="glass-panel group flex flex-col justify-between rounded-3xl border border-[#0F172A]/10 bg-white/95 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#65A30D]/50 hover:shadow-lg">
            <div>
              ${
                blog.coverImage
                  ? `<div class="mb-4 h-40 w-full overflow-hidden rounded-2xl border border-[#0F172A]/[0.08] bg-[#F4FAF0]"><img src="${escapeHtml(blog.coverImage)}" alt="${escapeHtml(blog.title)}" class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" /></div>`
                  : ""
              }
              <div class="mb-3.5 flex items-center justify-between gap-2">
                <span class="rounded-full border border-[#65A30D]/35 bg-[#ECFCCB] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[#3F6212]">
                  ${escapeHtml(blog.category || "Article")}
                </span>
                <span class="font-mono-tech text-[10px] text-[#64748B]">
                  ${escapeHtml(blog.date || "")} · ${escapeHtml(blog.readTime || "4 min read")}
                </span>
              </div>
              <h3 class="font-display mb-2.5 text-xl leading-snug font-bold text-[#0F172A] transition-colors group-hover:text-[#15803D]">
                ${escapeHtml(blog.title)}
              </h3>
              <p class="mb-4 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                ${escapeHtml(blog.excerpt)}
              </p>
            </div>
            <div>
              <div class="mb-4 flex flex-wrap gap-1.5">
                ${(blog.tags || [])
                  .slice(0, 3)
                  .map(
                    (tag) =>
                      `<span class="rounded-full border border-[#0F172A]/[0.08] bg-[#F4FAF0] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#475569]">${escapeHtml(tag)}</span>`
                  )
                  .join("")}
              </div>
              <button
                type="button"
                data-blog-read="${escapeHtml(blog.id)}"
                class="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#15803D] transition-colors hover:text-[#0F172A]"
              >
                Read Article <span aria-hidden="true">→</span>
              </button>
            </div>
          </article>
        `
        )
        .join("");

      grid.querySelectorAll("[data-blog-read]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-blog-read");
          if (id) openBlog(id);
        });
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-blog-filter") || "all";
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("border-[#65A30D]/45", active);
          b.classList.toggle("bg-[#ECFCCB]", active);
          b.classList.toggle("text-[#3F6212]", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("border-[#0F172A]/10", !active);
          b.classList.toggle("bg-white", !active);
          b.classList.toggle("text-[#475569]", !active);
        });
        renderBlogs();
      });
    });

    searchInput?.addEventListener("input", () => {
      query = searchInput.value || "";
      renderBlogs();
    });

    modalClose?.addEventListener("click", closeBlog);
    modalBackdrop?.addEventListener("click", closeBlog);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
        closeBlog();
      }
    });

    renderBlogs();
  };

  const renderJourney = () => {
    const container = document.getElementById("journey-list");
    if (!container) return;

    container.innerHTML = DATA.journey
      .map(
        (item) => `
        <div class="relative pl-6 pb-6 last:pb-0 sm:pl-8 sm:pb-10">
          <span class="absolute top-1.5 left-[-5px] h-2.5 w-2.5 rounded-full border-2 border-[#65A30D] bg-white shadow-[0_0_12px_rgba(132,204,22,0.75)]"></span>
          <span class="font-mono-tech mb-1.5 block text-[11px] uppercase tracking-wider text-[#15803D]">
            ${item.phase}
          </span>
          <h3 class="font-display mb-2 text-xl font-bold text-[#0F172A]">${item.title}</h3>
          <p class="text-sm leading-relaxed text-[#334155] sm:text-base">${item.description}</p>
        </div>
      `
      )
      .join("");

    // Scroll-linked progress line
    const track = document.getElementById("journey-track");
    const line = document.getElementById("journey-progress-line");
    if (!track || !line) return;

    if (isReducedMotion()) {
      line.style.transform = "scaleY(1)";
      return;
    }

    const updateProgress = () => {
      const rect = track.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const raw = (viewportH * 0.65 - rect.top) / rect.height;
      const clamped = Math.max(0, Math.min(1, raw));
      line.style.transform = `scaleY(${clamped})`;
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();
  };

  /* --------------------------------------------------
   * 8. Gamified Collaboration Quest + Copy Toast
   * -------------------------------------------------- */
  const initCopyEmail = () => {
    const copyBtn = document.getElementById("copy-email-btn");
    const toast = document.getElementById("copy-toast");
    const topicBtns = document.querySelectorAll("[data-connect-topic]");
    const modeBtns = document.querySelectorAll("[data-quest-mode]");
    const ideaInput = document.getElementById("connect-idea-input");
    const mailtoBtn = document.getElementById("connect-mailto-btn");
    const copyNoteBtn = document.getElementById("connect-copy-note-btn");
    const questBar = document.getElementById("quest-progress-bar");
    const questLabel = document.getElementById("quest-progress-label");

    let selectedTopic = "Healthcare × AI";
    const selectedModes = new Set(["Brainstorm"]);

    const showToast = (msg) => {
      if (!toast) return;
      toast.textContent = msg;
      toast.classList.remove("opacity-0");
      setTimeout(() => toast.classList.add("opacity-0"), 2600);
    };

    const updateQuestState = () => {
      const hasNote = Boolean(ideaInput && "value" in ideaInput && ideaInput.value.trim().length > 0);
      const hasMode = selectedModes.size > 0;
      const pct = 34 + (hasMode ? 33 : 0) + (hasNote ? 33 : 0);

      if (questBar) questBar.style.width = `${pct}%`;
      if (questLabel) {
        questLabel.innerHTML = `<span class="h-1.5 w-1.5 rounded-full bg-[#65E61C]"></span>${
          pct === 100 ? "100% · Ready to Launch!" : `Quest ${pct}% Ready`
        }`;
      }

      if (mailtoBtn) {
        const modesText = selectedModes.size > 0 ? Array.from(selectedModes).join(", ") : "Chat";
        const bodyText =
          (hasNote && ideaInput.value.trim()) ||
          `Hi Avinash, I'd love to team up on ${selectedTopic} (${modesText}).`;
        const subject = encodeURIComponent(`Mission: ${selectedTopic} [${modesText}]`);
        const body = encodeURIComponent(bodyText);
        mailtoBtn.setAttribute("href", `mailto:${DATA.emailPlaceholder}?subject=${subject}&body=${body}`);
      }
    };

    topicBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedTopic = btn.getAttribute("data-connect-topic") || "Healthcare × AI";
        topicBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-[#ECFCCB]", active);
          b.classList.toggle("border-[#65A30D]/60", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("text-[#3F6212]", active);
          b.classList.toggle("bg-[#F4FAF0]", !active);
          b.classList.toggle("text-[#475569]", !active);
        });
        updateQuestState();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-quest-mode");
        if (!mode) return;
        if (selectedModes.has(mode)) {
          selectedModes.delete(mode);
        } else {
          selectedModes.add(mode);
        }
        const active = selectedModes.has(mode);
        btn.setAttribute("aria-pressed", String(active));
        btn.classList.toggle("bg-[#ECFCCB]", active);
        btn.classList.toggle("border-[#65A30D]/60", active);
        btn.classList.toggle("font-semibold", active);
        btn.classList.toggle("text-[#3F6212]", active);
        btn.classList.toggle("bg-[#F4FAF0]", !active);
        btn.classList.toggle("text-[#475569]", !active);
        updateQuestState();
      });
    });

    const questSubmitBtn = document.getElementById("quest-submit-btn");

    const saveQuestToStorage = () => {
      const modes = selectedModes.size > 0 ? Array.from(selectedModes) : ["Chat"];
      const note =
        (ideaInput && "value" in ideaInput && ideaInput.value.trim()) ||
        `Hi Avinash, I'd love to team up on ${selectedTopic}.`;
      try {
        const existing = JSON.parse(localStorage.getItem("avi_portfolio_quests") || "[]");
        const entry = {
          id: `quest-${Date.now()}`,
          track: selectedTopic,
          modes,
          note,
          status: "New",
          createdAt: new Date().toISOString(),
        };
        existing.unshift(entry);
        localStorage.setItem("avi_portfolio_quests", JSON.stringify(existing));
        return entry;
      } catch {
        return null;
      }
    };

    questSubmitBtn?.addEventListener("click", () => {
      saveQuestToStorage();
      if (ideaInput && "value" in ideaInput) {
        ideaInput.value = "";
      }
      updateQuestState();
      showToast("Quest saved! View it anytime on /quest");
    });

    mailtoBtn?.addEventListener("click", () => {
      saveQuestToStorage();
    });

    ideaInput?.addEventListener("input", updateQuestState);

    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.emailPlaceholder);
        showToast("Email copied to clipboard: " + DATA.emailPlaceholder);
      } catch {
        showToast(DATA.emailPlaceholder);
      }
    });

    copyNoteBtn?.addEventListener("click", async () => {
      const modesText = selectedModes.size > 0 ? Array.from(selectedModes).join(", ") : "Chat";
      const note =
        (ideaInput && "value" in ideaInput && ideaInput.value.trim()) ||
        `Hi Avinash, I'd love to team up on ${selectedTopic}.`;
      const formatted = `[Mission: ${selectedTopic} | Mode: ${modesText}] ${note}`;
      saveQuestToStorage();
      try {
        await navigator.clipboard.writeText(formatted);
        showToast("Mission brief copied & saved to /quest!");
      } catch {
        showToast(formatted);
      }
    });

    updateQuestState();
  };

  const initScrollReveals = () => {
    const cascadeContainers = [
      "#expertise-grid",
      "#projects-grid",
      "#project-dock",
      "#journal-list",
      "#journey-list",
      "#startups-pillars",
    ];

    cascadeContainers.forEach((selector) => {
      const parent = document.querySelector(selector);
      if (!parent) return;
      Array.from(parent.children).forEach((child, idx) => {
        child.classList.add("cascade-item");
        child.style.transitionDelay = `${Math.min(idx * 75, 450)}ms`;
      });
    });

    document.querySelectorAll("[data-about-pillar]").forEach((card, idx) => {
      card.classList.add("cascade-item");
      card.style.transitionDelay = `${idx * 85}ms`;
    });

    const elements = document.querySelectorAll(".reveal");
    if (isReducedMotion()) {
      elements.forEach((el) => el.classList.add("is-visible"));
      document.querySelectorAll(".cascade-item").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
  };

  const initInteractiveFooter = () => {
    const modeBtns = document.querySelectorAll("[data-footer-mode]");
    const nodesEl = document.getElementById("footer-signal-nodes");
    const badgeEl = document.getElementById("footer-live-badge");
    const titleEl = document.getElementById("footer-live-title");
    const descEl = document.getElementById("footer-live-desc");
    const projectsEl = document.getElementById("footer-live-projects");
    const wavePath = document.getElementById("footer-wave-path");
    const shuffleSparkBtn = document.getElementById("footer-shuffle-spark");
    const copyEmailBtn = document.getElementById("footer-copy-email");
    const topBtn = document.getElementById("footer-top-btn");

    if (!nodesEl || !titleEl || !descEl || !projectsEl) return;

    const LENSES = {
      synthesis: {
        badge: "TECH + HEALTHCARE · SYNTHESIS",
        stroke: "#16A34A",
        sparks: [
          {
            node: "Clinical Empathy × AI",
            title: "Human-Centered Clinical Intelligence",
            desc: "Bridging B.Pharm clinical reasoning with AI triage and calm interfaces so patients and clinicians get clarity faster.",
            projects: ["hospease-ai", "tap-and-learn"],
          },
          {
            node: "Offline-First Care",
            title: "Resilient Tools for High-Stress Moments",
            desc: "Designing low-friction digital health and emergency workflows that stay reliable even when connectivity drops.",
            projects: ["hospease-ai", "only4u"],
          },
        ],
      },
      healthcare: {
        badge: "HEALTHCARE · B.PHARM LENS",
        stroke: "#15803D",
        sparks: [
          {
            node: "B.Pharm Foundations",
            title: "Pharmaceutical & Patient Safety Mindset",
            desc: "Grounded in pharmacology, patient communication, and real-world care gaps observed across healthcare environments.",
            projects: ["hospease-ai", "tap-and-learn"],
          },
          {
            node: "Emergency & Access",
            title: "Calm Guidance When Seconds Matter",
            desc: "Reducing cognitive overload in care and emergency contexts through structured, accessible information design.",
            projects: ["hospease-ai", "dark"],
          },
        ],
      },
      tech: {
        badge: "AI & TECH · SYSTEMS",
        stroke: "#65A30D",
        sparks: [
          {
            node: "AI & Interactive Web",
            title: "Rapid Prototyping & Product Craft",
            desc: "Turning ideas into working experiments—from intelligent assistants and EdTech apps to interactive AR and game worlds.",
            projects: ["spryzen-technologies", "bubble-panda", "realm-wars"],
          },
          {
            node: "Digital Products",
            title: "Purpose-Built Software & Experiences",
            desc: "Combining clean frontend engineering, thoughtful UX, and AI workflows to ship meaningful digital products.",
            projects: ["only4u", "dark", "spryzen-technologies"],
          },
        ],
      },
    };

    let activeMode = "synthesis";
    let activeSparkIdx = 0;

    const renderFooterConsole = () => {
      const lens = LENSES[activeMode] || LENSES.synthesis;
      const sparks = lens.sparks;
      const spark = sparks[activeSparkIdx % sparks.length];

      if (badgeEl) badgeEl.textContent = lens.badge;
      if (wavePath) wavePath.setAttribute("stroke", lens.stroke);
      titleEl.textContent = spark.title;
      descEl.textContent = spark.desc;

      nodesEl.innerHTML = sparks
        .map((s, idx) => {
          const isCurrent = idx === activeSparkIdx % sparks.length;
          return `
            <button
              type="button"
              data-footer-spark="${idx}"
              class="rounded-full border px-3 py-1 font-mono-tech text-[11px] transition-colors ${
                isCurrent
                  ? "border-[#65A30D]/55 bg-[#ECFCCB] font-semibold text-[#3F6212]"
                  : "border-[#0F172A]/10 bg-white text-[#475569] hover:border-[#65A30D]/40 hover:text-[#0F172A]"
              }"
            >
              ${s.node}
            </button>
          `;
        })
        .join("");

      nodesEl.querySelectorAll("[data-footer-spark]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeSparkIdx = Number(btn.getAttribute("data-footer-spark")) || 0;
          renderFooterConsole();
        });
      });

      const linked = (spark.projects || [])
        .map((pid) => DATA.projects.find((p) => p.id === pid))
        .filter(Boolean);

      projectsEl.innerHTML = linked
        .map(
          (p) => `
            <a
              href="./${p.id}/"
              class="inline-flex items-center gap-1 rounded-full border border-[#65A30D]/35 bg-white px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#15803D] transition-colors hover:bg-[#ECFCCB]"
            >
              ${p.name}
              <span aria-hidden="true">↗</span>
            </a>
          `
        )
        .join("");
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMode = btn.getAttribute("data-footer-mode") || "synthesis";
        activeSparkIdx = 0;
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("border-[#65A30D]/60", active);
          b.classList.toggle("bg-[#ECFCCB]", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("text-[#3F6212]", active);
          b.classList.toggle("border-[#0F172A]/12", !active);
          b.classList.toggle("bg-white", !active);
          b.classList.toggle("text-[#475569]", !active);
        });
        renderFooterConsole();
      });
    });

    shuffleSparkBtn?.addEventListener("click", () => {
      const lens = LENSES[activeMode] || LENSES.synthesis;
      activeSparkIdx = (activeSparkIdx + 1) % lens.sparks.length;
      renderFooterConsole();
    });

    copyEmailBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.emailPlaceholder);
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = "Copied ✓";
        setTimeout(() => {
          copyEmailBtn.textContent = orig;
        }, 1600);
      } catch {
        copyEmailBtn.textContent = DATA.emailPlaceholder;
      }
    });

    topBtn?.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: isReducedMotion() ? "auto" : "smooth" });
    });

    // 3D Card Flip & Scannable QR Contact Details
    const cardInner = document.getElementById("console-card-inner");
    const cardFront = document.getElementById("console-card-front");
    const cardBack = document.getElementById("console-card-back");
    const flipToQrBtn = document.getElementById("console-flip-to-qr");
    const flipToFrontBtn = document.getElementById("console-flip-to-front");
    const qrBox = document.getElementById("footer-qr-box");
    const qrCaption = document.getElementById("footer-qr-caption");
    const qrPayloadBtns = document.querySelectorAll("[data-qr-payload]");
    const downloadVcfBtn = document.getElementById("footer-download-vcf");

    const VCARD_TEXT = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Pandit;Avinash;;;",
      "FN:Avinash Pandit",
      "TITLE:Healthcare x AI x Technology (B.Pharm)",
      `EMAIL;TYPE=INTERNET:${DATA.emailPlaceholder}`,
      `URL:${DATA.linkedinUrl}`,
      "NOTE:Exploring the intersection of human needs, healthcare, and emerging technology.",
      "END:VCARD",
    ].join("\n");

    let qrMode = "vcard";

    const renderFooterQr = () => {
      if (!qrBox) return;
      const payload = qrMode === "url" ? DATA.linkedinUrl : VCARD_TEXT;
      if (qrCaption) {
        qrCaption.textContent =
          qrMode === "url"
            ? "Scan to open LinkedIn profile"
            : "Scan to view & save my details";
      }

      if (typeof window.qrcode === "function") {
        const qr = window.qrcode(0, "M");
        qr.addData(payload);
        qr.make();
        qrBox.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true });
        const svg = qrBox.querySelector("svg");
        if (svg) {
          svg.setAttribute("class", "h-full w-full");
          svg.setAttribute("aria-label", "Scannable QR code for Avinash Pandit");
        }
      } else {
        const encoded = encodeURIComponent(payload);
        qrBox.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encoded}" alt="QR code for Avinash Pandit details" class="h-full w-full object-contain" />`;
      }
    };

    const setCardFlipped = (flipped) => {
      cardInner?.classList.toggle("is-flipped", flipped);
      cardFront?.setAttribute("aria-hidden", String(flipped));
      cardBack?.setAttribute("aria-hidden", String(!flipped));
    };

    flipToQrBtn?.addEventListener("click", () => setCardFlipped(true));
    flipToFrontBtn?.addEventListener("click", () => setCardFlipped(false));

    cardFront?.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("button, a")) return;
      setCardFlipped(true);
    });

    cardBack?.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("button, a")) return;
      setCardFlipped(false);
    });

    qrPayloadBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        qrMode = btn.getAttribute("data-qr-payload") || "vcard";
        qrPayloadBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-[#ECFCCB]", active);
          b.classList.toggle("font-semibold", active);
          b.classList.toggle("text-[#3F6212]", active);
          b.classList.toggle("text-[#475569]", !active);
        });
        renderFooterQr();
      });
    });

    downloadVcfBtn?.addEventListener("click", () => {
      const blob = new Blob([VCARD_TEXT], { type: "text/vcard;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Avinash-Pandit.vcf";
      a.click();
      URL.revokeObjectURL(url);
    });

    renderFooterQr();
    renderFooterConsole();
  };

  const initStartupGrowth = () => {
    const stageBtns = document.querySelectorAll("[data-startup-stage]");
    const dotTriggers = document.querySelectorAll("[data-startup-dot]");
    const pillarBtns = document.querySelectorAll("[data-startup-pillar]");
    const badgeEl = document.getElementById("startup-stage-badge");
    const titleEl = document.getElementById("startup-stage-title");
    const descEl = document.getElementById("startup-stage-desc");
    const leversEl = document.getElementById("startup-stage-levers");
    const metricEl = document.getElementById("startup-stage-metric");
    const multiplierEl = document.getElementById("startup-growth-multiplier");
    const curveLine = document.getElementById("startup-curve-line");
    const curveArea = document.getElementById("startup-curve-area");
    const paceSlider = document.getElementById("startup-pace-slider");
    const paceLabel = document.getElementById("startup-pace-label");
    const ctaLink = document.getElementById("startup-cta-link");
    const dots = [
      document.getElementById("startup-dot-0"),
      document.getElementById("startup-dot-1"),
      document.getElementById("startup-dot-2"),
    ];

    if (!badgeEl || !titleEl || !descEl || !leversEl) return;

    const STAGES = {
      "zero-to-one": {
        badge: "STAGE 01 · ZERO TO ONE",
        title: "Turn Raw Founder Vision Into a Shippable Product",
        desc: "We cut through over-engineering to design, prototype, and launch lean MVPs that real users can test—giving your startup clarity and early momentum fast.",
        levers: ["Rapid MVP Prototyping", "Positioning & Landing UX", "First-User Feedback Loops"],
        metric: "Focus: Speed × Validation",
        activeDot: 0,
      },
      traction: {
        badge: "STAGE 02 · PRODUCT-MARKET FIT",
        title: "Sharpen Adoption, Retention & Everyday Value",
        desc: "We refine onboarding, automate high-friction workflows with AI, and run focused product experiments so early adopters stick around and invite others.",
        levers: ["Activation & Onboarding", "AI Workflow Automation", "Retention Experiments"],
        metric: "Focus: Adoption × Retention",
        activeDot: 1,
      },
      scale: {
        badge: "STAGE 03 · SCALE & MOMENTUM",
        title: "Build Growth-Ready Systems That Compound",
        desc: "We strengthen your product architecture, expand core capabilities, and align technology with business outcomes so your startup grows predictably.",
        levers: ["Scalable Product Systems", "Multi-Channel Growth", "Compounding Iteration"],
        metric: "Focus: Reliability × Growth",
        activeDot: 2,
      },
    };

    const PACE_LABELS = {
      1: "1x · Lean Bi-Weekly",
      2: "2x · Weekly Sprints",
      3: "3x · High-Velocity",
    };

    let currentStageKey = "zero-to-one";
    let currentPace = 2;
    let selectedPillar = "Idea to MVP Fast";
    const selectedLevers = new Set(["Rapid MVP Prototyping"]);

    const updateCurveAndScore = () => {
      const data = STAGES[currentStageKey] || STAGES["zero-to-one"];
      const stageBoost = data.activeDot; // 0, 1, 2
      const leverBoost = selectedLevers.size;
      const index = (1.2 + stageBoost * 0.6 + currentPace * 0.45 + leverBoost * 0.25).toFixed(1);

      if (multiplierEl) {
        multiplierEl.textContent = `${index}x Growth Index`;
      }
      if (paceLabel) {
        paceLabel.textContent = PACE_LABELS[currentPace] || PACE_LABELS[2];
      }

      // Dynamic SVG trajectory curve based on stage + pace + selected levers
      const endY = Math.max(10, 44 - stageBoost * 10 - currentPace * 6 - Math.min(leverBoost, 3) * 2);
      const midY = Math.max(26, 78 - stageBoost * 14 - currentPace * 4);
      const dLine = `M20 94 C70 92, 110 ${midY + 10}, 150 ${midY} C190 ${midY - 12}, 225 ${endY + 8}, 260 ${endY}`;
      const dArea = `${dLine} L260 96 L20 96 Z`;
      curveLine?.setAttribute("d", dLine);
      curveArea?.setAttribute("d", dArea);

      dots.forEach((dot, idx) => {
        if (!dot) return;
        const active = idx <= data.activeDot;
        dot.setAttribute("fill", active ? "#16A34A" : "#CBD5E1");
        dot.setAttribute("r", idx === data.activeDot ? "6.5" : "4.5");
        if (idx === 2) dot.setAttribute("cy", String(endY + 2));
        if (idx === 1) dot.setAttribute("cy", String(midY));
      });
    };

    const renderStage = (key) => {
      currentStageKey = STAGES[key] ? key : "zero-to-one";
      const data = STAGES[currentStageKey];

      badgeEl.textContent = data.badge;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      if (metricEl) metricEl.textContent = data.metric;

      stageBtns.forEach((b) => {
        const active = b.getAttribute("data-startup-stage") === currentStageKey;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("border-[#65A30D]/60", active);
        b.classList.toggle("bg-[#ECFCCB]", active);
        b.classList.toggle("font-semibold", active);
        b.classList.toggle("text-[#3F6212]", active);
        b.classList.toggle("border-[#0F172A]/12", !active);
        b.classList.toggle("bg-white", !active);
        b.classList.toggle("text-[#475569]", !active);
      });

      dotTriggers.forEach((el) => {
        if (el.tagName !== "BUTTON") return;
        const active = el.getAttribute("data-startup-dot") === currentStageKey;
        el.classList.toggle("bg-[#ECFCCB]", active);
        el.classList.toggle("font-semibold", active);
        el.classList.toggle("text-[#3F6212]", active);
        el.classList.toggle("bg-white/80", !active);
        el.classList.toggle("text-[#475569]", !active);
      });

      const renderLevers = () => {
        leversEl.innerHTML = data.levers
          .map((lever) => {
            const active = selectedLevers.has(lever);
            return `
              <button
                type="button"
                data-startup-lever="${lever}"
                aria-pressed="${active}"
                class="rounded-full border px-3 py-1 font-mono-tech text-xs transition-all ${
                  active
                    ? "border-[#65A30D]/60 bg-[#ECFCCB] font-semibold text-[#3F6212]"
                    : "border-[#0F172A]/12 bg-white text-[#475569] hover:border-[#65A30D]/40 hover:text-[#0F172A]"
                }"
              >
                ${active ? "✓" : "+"} ${lever}
              </button>
            `;
          })
          .join("");

        leversEl.querySelectorAll("[data-startup-lever]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const lever = btn.getAttribute("data-startup-lever");
            if (!lever) return;
            if (selectedLevers.has(lever)) {
              selectedLevers.delete(lever);
            } else {
              selectedLevers.add(lever);
            }
            renderLevers();
            updateCurveAndScore();
          });
        });
      };

      renderLevers();
      updateCurveAndScore();
    };

    stageBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        renderStage(btn.getAttribute("data-startup-stage") || "zero-to-one");
      });
    });

    dotTriggers.forEach((el) => {
      el.addEventListener("click", () => {
        const target = el.getAttribute("data-startup-dot");
        if (target) renderStage(target);
      });
    });

    paceSlider?.addEventListener("input", () => {
      currentPace = Number(paceSlider.value) || 2;
      updateCurveAndScore();
    });

    pillarBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedPillar = btn.getAttribute("data-startup-pillar") || selectedPillar;
        pillarBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("border-[#65A30D]/55", active);
          b.classList.toggle("bg-[#ECFCCB]/50", active);
          b.classList.toggle("bg-white", !active);
        });
      });
    });

    ctaLink?.addEventListener("click", () => {
      const ideaInput = document.getElementById("quest-idea-input");
      if (ideaInput && "value" in ideaInput) {
        const leversList = selectedLevers.size > 0 ? Array.from(selectedLevers).join(", ") : "MVP & Growth";
        ideaInput.value = `Startup Stage: ${currentStageKey} | Pillar: ${selectedPillar} | Pace: ${PACE_LABELS[currentPace]} | Levers: ${leversList}`;
        ideaInput.dispatchEvent(new Event("input", { bubbles: true }));
      }
    });

    renderStage("zero-to-one");
  };

  /* --------------------------------------------------
   * Boot
   * -------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initScrollProgress();
    initNeuralCanvas();
    initHeroInteractions();
    initHeroDossierLogoFlow();
    initSkeletonAtlas();
    initAboutInteractions();
    initNavigation();
    renderExpertise();
    initProjects();
    initBlogs();
    renderJournal();
    renderJourney();
    initStartupGrowth();
    initCopyEmail();
    initInteractiveFooter();
    initScrollReveals();
  });
})();
