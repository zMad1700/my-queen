/* =========================================================
   EASY CUSTOMIZATION CONFIG
   Edit the title, messages, and her photos below!
========================================================= */
const CONFIG = {
  queenTitle: "My Queen",
  questionTitle: "Will you be mine, My Queen?",
  questionSubtitle:
    "Every moment feels brighter with you in it. Be honest… can I keep loving you forever? ♡",
  celebrationTitle: "She said YES! ♡",
  celebrationMessage:
    "Thank you for choosing me, My Queen. You are my favorite chapter, my calmest home, and the prettiest smile in my world.",
  loveNote:
    "I truly hope this goes well for the both of us, because I really do like you so damn much, My Queen—and my heart keeps whispering to me, hoping that we’re on the same page and feeling the same way.",
  loveNoteSignature: "— Always yours, Your Knight ♡",
  teaseMessages: [
    "Hala, nibalhin sa taas/kilid! Dili ko sugot ug No 😜",
    "Uy, asa man ka padulong? Yes ra gud ang pwede! 💖",
    "Paspas man diay ni mudagan ang No, My Queen 🙈",
    "Bisag asa pa na mubalhin, Yes gihapon ta 👑✨",
    "Sige na gud, pislita na ang Yes! 🌸💗"
  ],
  // Put her pictures inside the "photos" folder (e.g., photos/1.jpg, photos/2.jpg)
  // and update the filenames & captions here:
  photos: [
    {
      src: "photos/1.jpg",
      caption: "Golden Hour Peace ✨",
      date: "Always glowing ♡"
    },
    {
      src: "photos/2.jpg",
      caption: "My Sunshine",
      date: "Pretty even in the shade ♡"
    },
    {
      src: "photos/3.jpg",
      caption: "Gorgeous in Red",
      date: "Made my heart stop 🌹"
    },
    {
      src: "photos/4.jpg",
      caption: "My Favorite Smile",
      date: "My Queen forever 💖"
    }
  ]
};

/* =========================================================
   INITIALIZE TEXT & GALLERY FROM CONFIG
========================================================= */
const dom = {
  loadingScreen: document.getElementById("loading-screen"),
  loadingTitle: document.getElementById("loading-title"),
  loadingSubtitle: document.getElementById("loading-subtitle"),
  loadingMotes: document.getElementById("loading-motes"),
  progressFill: document.getElementById("progress-fill"),
  progressWrap: document.querySelector(".progress-wrap"),
  loadingPercent: document.getElementById("loading-percent"),
  loadingTimer: document.getElementById("loading-timer"),

  mainExperience: document.getElementById("main-experience"),
  inviteStage: document.getElementById("invite-stage"),
  clickMeBtn: document.getElementById("click-me-btn"),

  choiceStage: document.getElementById("choice-stage"),
  questionTitle: document.getElementById("question-title"),
  questionSubtitle: document.getElementById("question-subtitle"),
  yesBtn: document.getElementById("yes-btn"),
  noBtn: document.getElementById("no-btn"),
  teaseHint: document.getElementById("tease-hint"),

  celebrationStage: document.getElementById("celebration-stage"),
  celebrationTitle: document.getElementById("celebration-title"),
  celebrationMessage: document.getElementById("celebration-message"),
  photoGrid: document.getElementById("photo-grid"),
  loveNoteText: document.getElementById("love-note-text"),
  loveNoteSignature: document.getElementById("love-note-signature"),
  endingClickBtn: document.getElementById("ending-click-btn"),

  endingScreen: document.getElementById("ending-screen"),
  endingMotes: document.getElementById("ending-motes"),
  endingTitle: document.getElementById("ending-title"),
  endingSubtitle: document.getElementById("ending-subtitle"),
  endingProgressWrap: document.getElementById("ending-progress-wrap"),
  endingProgressFill: document.getElementById("ending-progress-fill"),
  endingPercent: document.getElementById("ending-percent"),
  endingTimer: document.getElementById("ending-timer"),
  endingFinaleCard: document.getElementById("ending-finale-card"),

  lightbox: document.getElementById("lightbox"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  lightboxClose: document.getElementById("lightbox-close"),

  burstCanvas: document.getElementById("burst-canvas")
};

dom.loadingTitle.textContent = CONFIG.queenTitle;
dom.questionTitle.textContent = CONFIG.questionTitle;
dom.questionSubtitle.textContent = CONFIG.questionSubtitle;
dom.celebrationTitle.textContent = CONFIG.celebrationTitle;
dom.celebrationMessage.textContent = CONFIG.celebrationMessage;
if (dom.loveNoteText) dom.loveNoteText.textContent = CONFIG.loveNote;
if (dom.loveNoteSignature) dom.loveNoteSignature.textContent = CONFIG.loveNoteSignature;

const hasGSAP = typeof window.gsap !== "undefined";

/* =========================================================
   FULL-PAGE HEARTS & FLOWERS BURST ENGINE (CANVAS)
========================================================= */
class HeartsAndFlowersEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.particles = [];
    this.running = false;
    this.rafId = null;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  spawnBurst(originX, originY, count, speedScale = 1) {
    const types = ["heart", "blossom", "rose", "petal", "sparkle"];
    const heartColors = ["#ff4d79", "#ff7597", "#e62e6b", "#ff9ebb", "#d81e5b"];
    const flowerColors = ["#ff8fab", "#ffb3c6", "#ffe5ec", "#ff5d8f", "#ffd166", "#f7a8b8"];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (3 + Math.random() * 14) * speedScale;
      const type = types[Math.floor(Math.random() * types.length)];
      const colorPool = type === "heart" ? heartColors : flowerColors;

      this.particles.push({
        type,
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (4 + Math.random() * 6),
        size: type === "sparkle" ? 4 + Math.random() * 6 : 9 + Math.random() * 14,
        color: colorPool[Math.floor(Math.random() * colorPool.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.05 + Math.random() * 0.08,
        gravity: 0.14 + Math.random() * 0.08,
        drag: 0.985,
        alpha: 1,
        decay: 0.004 + Math.random() * 0.004,
        swayOffset: Math.random() * Math.PI * 2
      });
    }
    this.startLoop();
  }

  spawnRain(count = 40) {
    const types = ["heart", "blossom", "petal", "rose"];
    const colors = ["#ff5d8f", "#ff8fab", "#ffc2d1", "#ffe5ec", "#e83f6f"];
    for (let i = 0; i < count; i++) {
      const type = types[Math.floor(Math.random() * types.length)];
      this.particles.push({
        type,
        x: Math.random() * this.width,
        y: -20 - Math.random() * 180,
        vx: (Math.random() - 0.5) * 2.2,
        vy: 1.8 + Math.random() * 3.2,
        size: 10 + Math.random() * 13,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.07,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 0.04 + Math.random() * 0.05,
        gravity: 0.025,
        drag: 0.995,
        alpha: 0.95,
        decay: 0.0028 + Math.random() * 0.0025,
        swayOffset: Math.random() * Math.PI * 2
      });
    }
    this.startLoop();
  }

  celebrateFullPage(originX, originY) {
    // Main center radial burst
    this.spawnBurst(originX, originY, 110, 1.15);
    // Corner cannons
    setTimeout(() => {
      this.spawnBurst(this.width * 0.12, this.height * 0.85, 65, 1.25);
      this.spawnBurst(this.width * 0.88, this.height * 0.85, 65, 1.25);
    }, 140);
    // Mid-air secondary bloom
    setTimeout(() => {
      this.spawnBurst(this.width * 0.3, this.height * 0.35, 50, 0.95);
      this.spawnBurst(this.width * 0.7, this.height * 0.35, 50, 0.95);
      this.spawnRain(65);
    }, 420);
    // Unlimited continuous shower of hearts & flowers (no clicking needed!)
    this.startUnlimitedShower();
  }

  startUnlimitedShower() {
    if (this.showerTimer) return;
    this.showerTimer = setInterval(() => {
      if (document.hidden) return;
      if (this.particles.length < 85) {
        this.spawnRain(3);
      }
    }, 260);
  }

  startLoop() {
    if (this.running) return;
    this.running = true;
    const tick = () => {
      this.updateAndDraw();
      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.running = false;
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }

  updateAndDraw() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.swayOffset += 0.04;
      p.x += p.vx + Math.sin(p.swayOffset) * 0.55;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.flipPhase += p.flipSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0 || p.y > this.height + 60) {
        this.particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      const flipScale = 0.55 + 0.45 * Math.abs(Math.cos(p.flipPhase));
      ctx.scale(1, flipScale);

      if (p.type === "heart") {
        this.drawHeart(ctx, p.size, p.color);
      } else if (p.type === "blossom") {
        this.drawBlossom(ctx, p.size, p.color);
      } else if (p.type === "rose") {
        this.drawRose(ctx, p.size, p.color);
      } else if (p.type === "petal") {
        this.drawPetal(ctx, p.size, p.color);
      } else {
        this.drawSparkle(ctx, p.size);
      }
      ctx.restore();
    }
  }

  drawHeart(ctx, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.5, -s * 0.35, -s * 1.15, s * 0.25, 0, s * 1.0);
    ctx.bezierCurveTo(s * 1.15, s * 0.25, s * 0.5, -s * 0.35, 0, s * 0.3);
    ctx.fill();
  }

  drawBlossom(ctx, s, color) {
    const petals = 5;
    ctx.fillStyle = color;
    for (let k = 0; k < petals; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI * 2) / petals);
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.52, s * 0.32, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#ffd97d";
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  drawRose(ctx, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.65, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#fff0f5";
    ctx.lineWidth = Math.max(1.2, s * 0.11);
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.42, 0.2, Math.PI * 1.55);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, Math.PI * 0.7, Math.PI * 2.1);
    ctx.stroke();
  }

  drawPetal(ctx, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.65);
    ctx.quadraticCurveTo(s * 0.55, 0, 0, s * 0.65);
    ctx.quadraticCurveTo(-s * 0.55, 0, 0, -s * 0.65);
    ctx.fill();
  }

  drawSparkle(ctx, s) {
    ctx.fillStyle = "#ffe599";
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * s, Math.sin(a) * s);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (s * 0.28), Math.sin(a + Math.PI / 4) * (s * 0.28));
    }
    ctx.closePath();
    ctx.fill();
  }
}

const burstEngine = new HeartsAndFlowersEngine(dom.burstCanvas);

/* =========================================================
   10-SECOND GSAP ROYAL KNIGHT & QUEEN LOADING SCENE
========================================================= */
let atmosphereInitialized = false;

function populateLoadingAtmosphere() {
  if (atmosphereInitialized) return;
  atmosphereInitialized = true;

  // Golden floating motes in HTML backdrop
  for (let i = 0; i < 24; i++) {
    const mote = document.createElement("span");
    mote.className = "mote";
    const size = 3 + Math.random() * 6;
    mote.style.width = `${size}px`;
    mote.style.height = `${size}px`;
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.top = `${10 + Math.random() * 80}%`;
    mote.style.opacity = `${0.2 + Math.random() * 0.6}`;
    dom.loadingMotes.appendChild(mote);

    if (hasGSAP) {
      gsap.to(mote, {
        y: -30 - Math.random() * 50,
        x: (Math.random() - 0.5) * 40,
        opacity: 0.1 + Math.random() * 0.7,
        duration: 2.5 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    }
  }

  // Drifting SVG petals inside the royal stage
  const svgPetals = document.getElementById("svg-petals");
  const svgNS = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 14; i++) {
    const petal = document.createElementNS(svgNS, "path");
    petal.setAttribute("d", "M0,-7 Q6,0 0,7 Q-6,0 0,-7 Z");
    const startX = 160 + Math.random() * 720;
    const startY = 40 + Math.random() * 160;
    svgPetals.appendChild(petal);

    if (hasGSAP) {
      gsap.set(petal, { x: startX, y: startY, rotation: Math.random() * 360, scale: 0.7 + Math.random() * 0.8 });
      gsap.to(petal, {
        y: startY + 260 + Math.random() * 120,
        x: startX - 40 - Math.random() * 80,
        rotation: "+=220",
        opacity: 0,
        duration: 4.5 + Math.random() * 4,
        repeat: -1,
        delay: Math.random() * 4,
        ease: "sine.inOut"
      });
    }
  }
}

function startRoyalLoadingSequence() {
  populateLoadingAtmosphere();

  const DURATION = 10; // 10 seconds exact requirement
  const progressState = { value: 0 };

  // Countdown & progress UI synced smoothly
  const updateProgressUI = () => {
    const pct = Math.round(progressState.value);
    const remaining = Math.max(0, Math.ceil(DURATION * (1 - progressState.value / 100)));
    dom.progressFill.style.width = `${progressState.value}%`;
    dom.progressWrap.setAttribute("aria-valuenow", String(pct));
    dom.loadingPercent.textContent = `${pct}%`;
    dom.loadingTimer.textContent = `${remaining}s`;

    if (progressState.value < 50) {
      dom.loadingSubtitle.textContent = "Approaching Your Majesty…";
    } else if (progressState.value < 74) {
      dom.loadingSubtitle.textContent = "Kneeling in devotion before My Queen…";
    } else {
      dom.loadingSubtitle.textContent = "Your royal surprise is ready, My Queen ♡";
    }
  };

  if (!hasGSAP) {
    // Graceful fallback if offline & GSAP CDN unreachable
    const start = performance.now();
    const step = (now) => {
      const elapsed = (now - start) / 1000;
      progressState.value = Math.min(100, (elapsed / DURATION) * 100);
      updateProgressUI();
      if (elapsed < DURATION) {
        requestAnimationFrame(step);
      } else {
        transitionToChoiceStage();
      }
    };
    requestAnimationFrame(step);
    return;
  }

  // Ambient Queen breathing & title shimmer
  gsap.to("#queen-upper", {
    y: -3,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to("#stage-stars circle", {
    opacity: 0.25,
    scale: 0.65,
    svgOrigin: "500 170",
    stagger: { each: 0.35, repeat: -1, yoyo: true },
    duration: 1.4,
    ease: "sine.inOut"
  });

  gsap.to(dom.loadingTitle, {
    backgroundPosition: "200% center",
    duration: 3.4,
    repeat: -1,
    ease: "none"
  });

  // MASTER 10-SECOND CHOREOGRAPHY TIMELINE
  const master = gsap.timeline({
    onComplete: transitionToChoiceStage
  });

  // Sync progress bar smoothly over 10 seconds
  master.to(
    progressState,
    {
      value: 100,
      duration: DURATION,
      ease: "none",
      onUpdate: updateProgressUI
    },
    0
  );

  // --- PHASE 1 (0.0s -> 5.2s): KNIGHT WALKS TOWARD HIS QUEEN ---
  // Horizontal travel from right (x=760) to kneeling spot (x=445)
  master.fromTo(
    "#knight-root",
    { x: 760, y: 0 },
    { x: 445, y: 0, duration: 5.2, ease: "power1.inOut" },
    0
  );

  master.fromTo(
    "#knight-shadow",
    { attr: { cx: 760, rx: 58 } },
    { attr: { cx: 445, rx: 64 }, duration: 5.2, ease: "power1.inOut" },
    0
  );

  // Articulated 6-step walk cycle (half-step = 0.43s, 12 half-steps = 5.16s)
  const walkCycle = gsap.timeline({ repeat: 5 });
  // Step A: Front leg forward, back leg push-off
  walkCycle
    .to("#knight-leg-front", { rotation: 22, svgOrigin: "-6 345", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-front-knee", { rotation: -10, svgOrigin: "-6 400", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-leg-back", { rotation: -20, svgOrigin: "6 345", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-back-knee", { rotation: -24, svgOrigin: "6 400", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-torso", { y: -5, rotation: -3, svgOrigin: "0 345", duration: 0.21, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0)
    .to("#knight-arm-front", { rotation: -8, svgOrigin: "-10 272", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-arm-back", { rotation: 16, svgOrigin: "6 272", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-cape", { rotation: -9, svgOrigin: "8 262", duration: 0.42, ease: "sine.inOut" }, 0)
    .to("#knight-plume", { rotation: -12, svgOrigin: "10 212", duration: 0.42, ease: "sine.inOut" }, 0)

    // Step B: Back leg forward, front leg push-off
    .to("#knight-leg-front", { rotation: -20, svgOrigin: "-6 345", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-front-knee", { rotation: -24, svgOrigin: "-6 400", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-leg-back", { rotation: 22, svgOrigin: "6 345", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-back-knee", { rotation: -10, svgOrigin: "6 400", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-torso", { y: -5, rotation: -5, svgOrigin: "0 345", duration: 0.21, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.42)
    .to("#knight-arm-front", { rotation: 10, svgOrigin: "-10 272", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-arm-back", { rotation: -14, svgOrigin: "6 272", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-cape", { rotation: -4, svgOrigin: "8 262", duration: 0.42, ease: "sine.inOut" }, 0.42)
    .to("#knight-plume", { rotation: -4, svgOrigin: "10 212", duration: 0.42, ease: "sine.inOut" }, 0.42);

  master.add(walkCycle, 0);

  // Brief settle to standing attention (5.04s -> 5.35s)
  master.to(
    ["#knight-leg-front", "#knight-front-knee", "#knight-leg-back", "#knight-back-knee", "#knight-arm-back", "#knight-cape", "#knight-plume"],
    { rotation: 0, duration: 0.3, ease: "power2.out" },
    5.04
  );

  // --- PHASE 2 (5.35s -> 7.0s): THE ROYAL KNEEL & ROSE OFFERING ---
  // Lower entire knight hip smoothly down to kneeling height
  master.to("#knight-root", { y: 48, duration: 1.45, ease: "power2.inOut" }, 5.35);
  master.to("#knight-shadow", { attr: { rx: 82, cx: 432 }, duration: 1.45, ease: "power2.inOut" }, 5.35);

  // Front leg steps forward & bends 90deg upright
  master.to("#knight-leg-front", { rotation: 82, svgOrigin: "-6 345", duration: 1.4, ease: "power2.inOut" }, 5.35);
  master.to("#knight-front-knee", { rotation: -82, svgOrigin: "-6 400", duration: 1.4, ease: "power2.inOut" }, 5.35);

  // Back leg drops knee onto the velvet carpet
  master.to("#knight-leg-back", { rotation: -10, svgOrigin: "6 345", duration: 1.4, ease: "power2.inOut" }, 5.35);
  master.to("#knight-back-knee", { rotation: -76, svgOrigin: "6 400", duration: 1.4, ease: "power2.inOut" }, 5.35);

  // Torso & helmet bow respectfully toward the Queen
  master.to("#knight-torso", { rotation: -14, y: 0, svgOrigin: "0 345", duration: 1.45, ease: "power2.inOut" }, 5.4);
  master.to("#knight-head", { rotation: -20, svgOrigin: "0 256", duration: 1.4, ease: "power2.inOut" }, 5.55);

  // Cape drapes softly behind him on the carpet
  master.to("#knight-cape", { rotation: -18, svgOrigin: "8 262", duration: 1.5, ease: "power2.out" }, 5.45);
  master.to("#knight-arm-back", { rotation: 10, svgOrigin: "7 272", duration: 1.3, ease: "power2.inOut" }, 5.45);

  // Front arm extends gracefully forward to offer the glowing rose
  master.to("#knight-arm-front", { rotation: 46, svgOrigin: "-10 272", duration: 1.5, ease: "power2.out" }, 5.5);
  master.to("#knight-forearm", { rotation: 24, svgOrigin: "-18 308", duration: 1.5, ease: "power2.out" }, 5.5);

  // --- PHASE 3 (6.8s -> 9.4s): ROYAL MOMENT, QUEEN'S GRACE & HEART GLOW ---
  master.to("#queen-head", { rotation: 5, svgOrigin: "230 234", duration: 1.1, ease: "sine.inOut" }, 6.7);
  master.to("#queen-right-arm", { rotation: -14, svgOrigin: "254 268", duration: 1.2, ease: "power2.out" }, 6.7);

  master.to("#moment-aura", { opacity: 0.95, scale: 1.15, svgOrigin: "370 316", duration: 1.2, ease: "power2.out" }, 6.85);
  master.fromTo(
    "#moment-heart",
    { opacity: 0, y: 18, scale: 0.45, transformOrigin: "50% 50%" },
    { opacity: 1, y: -8, scale: 1.08, duration: 1.4, ease: "back.out(1.8)" },
    7.0
  );
  master.to("#moment-heart", { y: -15, scale: 1.16, duration: 0.85, yoyo: true, repeat: 1, ease: "sine.inOut" }, 8.4);

  // Subtle fade out right at the 10s mark
  master.to(dom.loadingScreen, { opacity: 0, scale: 1.03, duration: 0.45, ease: "power2.in" }, 9.55);
}

function initFirstPage() {
  dom.loadingScreen.hidden = true;
  dom.mainExperience.hidden = false;
  dom.inviteStage.hidden = false;

  if (hasGSAP) {
    gsap.fromTo(
      dom.inviteStage,
      { opacity: 0, y: 24, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "back.out(1.5)" }
    );
    gsap.to(dom.clickMeBtn, {
      y: -5,
      duration: 1.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }
}

function transitionToChoiceStage() {
  dom.loadingScreen.hidden = true;
  dom.loadingScreen.style.display = "none";
  dom.mainExperience.hidden = false;
  dom.inviteStage.hidden = true;
  dom.choiceStage.hidden = false;
  choiceStageShownAt = performance.now();

  if (hasGSAP) {
    gsap.set([dom.yesBtn, dom.noBtn], { opacity: 1, scale: 1, y: 0 });
    gsap.fromTo(
      dom.choiceStage,
      { opacity: 0, y: 26, scale: 0.93 },
      { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "back.out(1.6)" }
    );
  }
}

/* =========================================================
   STAGE 1 -> 10-SECOND ROYAL LOADING -> STAGE 2 (YES / NO)
========================================================= */
dom.clickMeBtn.addEventListener("click", () => {
  dom.clickMeBtn.disabled = true;
  const rect = dom.clickMeBtn.getBoundingClientRect();
  burstEngine.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 28, 0.75);

  const revealLoading = () => {
    dom.inviteStage.hidden = true;
    dom.mainExperience.hidden = true;
    dom.loadingScreen.hidden = false;
    dom.loadingScreen.style.display = "flex";
    if (hasGSAP) {
      gsap.fromTo(dom.loadingScreen, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "power2.out" });
    }
    startRoyalLoadingSequence();
  };

  if (!hasGSAP) {
    revealLoading();
    return;
  }

  gsap.to(dom.inviteStage, {
    opacity: 0,
    y: -18,
    scale: 0.94,
    duration: 0.36,
    ease: "power2.in",
    onComplete: revealLoading
  });
});

/* =========================================================
   RUNAWAY "NO" BUTTON (JUMPS RANDOMLY TOP/BOTTOM/LEFT/RIGHT)
========================================================= */
let dodgeCount = 0;
let lastDodgeAt = 0;
let choiceStageShownAt = 0;
let lastPointerX = -999;
let lastPointerY = -999;

function moveNoButtonRandomly(avoidX = lastPointerX, avoidY = lastPointerY) {
  dodgeCount += 1;
  lastDodgeAt = performance.now();

  // Reparent to document.body so CSS transform/backdrop-filter on .stage-card
  // never traps position: fixed coordinates inside the card.
  if (dom.noBtn.parentElement !== document.body) {
    const rect = dom.noBtn.getBoundingClientRect();
    document.body.appendChild(dom.noBtn);
    dom.noBtn.style.position = "fixed";
    dom.noBtn.style.left = `${rect.left}px`;
    dom.noBtn.style.top = `${rect.top}px`;
    dom.noBtn.style.margin = "0";
    if (hasGSAP) {
      gsap.set(dom.noBtn, { x: 0, y: 0 });
    }
  }

  const pad = 16;
  const viewW = Math.min(window.innerWidth, document.documentElement.clientWidth || window.innerWidth);
  const viewH = Math.min(window.innerHeight, document.documentElement.clientHeight || window.innerHeight);
  const btnW = dom.noBtn.offsetWidth || 108;
  const btnH = dom.noBtn.offsetHeight || 48;
  const maxX = Math.max(pad, viewW - btnW - pad);
  const maxY = Math.max(pad, viewH - btnH - pad);

  const cardRect = dom.choiceStage.getBoundingClientRect();
  const yesRect = dom.yesBtn.getBoundingClientRect();
  const currentLeft = parseFloat(dom.noBtn.style.left) || 0;
  const currentTop = parseFloat(dom.noBtn.style.top) || 0;

  let targetX = pad;
  let targetY = pad;
  let foundOutsideCard = false;

  // Phase A: Try jumping to top, bottom, left, or right outside the card & far from cursor
  for (let attempt = 0; attempt < 36; attempt++) {
    const candidateX = pad + Math.random() * (maxX - pad);
    const candidateY = pad + Math.random() * (maxY - pad);

    const overlapsCard =
      candidateX < cardRect.right + 16 &&
      candidateX + btnW > cardRect.left - 16 &&
      candidateY < cardRect.bottom + 16 &&
      candidateY + btnH > cardRect.top - 16;

    const tooCloseToCurrent =
      Math.hypot(candidateX - currentLeft, candidateY - currentTop) < 140;

    const tooCloseToCursor =
      avoidX >= 0 &&
      Math.hypot(candidateX + btnW / 2 - avoidX, candidateY + btnH / 2 - avoidY) < 170;

    if (!overlapsCard && !tooCloseToCurrent && !tooCloseToCursor) {
      targetX = candidateX;
      targetY = candidateY;
      foundOutsideCard = true;
      break;
    }
  }

  // Phase B (small screens): Fallback anywhere in viewport avoiding Yes button & cursor
  if (!foundOutsideCard) {
    for (let attempt = 0; attempt < 28; attempt++) {
      const candidateX = pad + Math.random() * (maxX - pad);
      const candidateY = pad + Math.random() * (maxY - pad);

      const overlapsYes =
        candidateX < yesRect.right + 28 &&
        candidateX + btnW > yesRect.left - 28 &&
        candidateY < yesRect.bottom + 28 &&
        candidateY + btnH > yesRect.top - 28;

      const tooCloseToCurrent =
        Math.hypot(candidateX - currentLeft, candidateY - currentTop) < 100;

      const tooCloseToCursor =
        avoidX >= 0 &&
        Math.hypot(candidateX + btnW / 2 - avoidX, candidateY + btnH / 2 - avoidY) < 130;

      targetX = candidateX;
      targetY = candidateY;

      if (!overlapsYes && !tooCloseToCurrent && !tooCloseToCursor) {
        break;
      }
    }
  }

  if (hasGSAP) {
    gsap.killTweensOf(dom.noBtn);
    gsap.to(dom.noBtn, {
      opacity: 1,
      scale: 1,
      left: targetX,
      top: targetY,
      rotation: (Math.random() - 0.5) * 18,
      duration: 0.22,
      ease: "back.out(1.6)"
    });
    // Slightly grow Yes button each time she tries No!
    const yesScale = Math.min(1.42, 1 + dodgeCount * 0.055);
    gsap.to(dom.yesBtn, {
      scale: yesScale,
      duration: 0.3,
      ease: "back.out(1.7)"
    });
  } else {
    dom.noBtn.style.opacity = "1";
    dom.noBtn.style.left = `${targetX}px`;
    dom.noBtn.style.top = `${targetY}px`;
  }

  const msg = CONFIG.teaseMessages[(dodgeCount - 1) % CONFIG.teaseMessages.length];
  dom.teaseHint.textContent = msg;
}

// Proximity magnetic-repel: dodges before the mouse even reaches the "No" button!
document.addEventListener("pointermove", (e) => {
  lastPointerX = e.clientX;
  lastPointerY = e.clientY;
  if (e.pointerType !== "mouse") return;
  if (dom.choiceStage.hidden || dom.noBtn.style.display === "none") return;
  if (performance.now() - choiceStageShownAt < 450) return;
  if (performance.now() - lastDodgeAt < 210) return;

  const rect = dom.noBtn.getBoundingClientRect();
  const buffer = 36;
  const nearButton =
    e.clientX >= rect.left - buffer &&
    e.clientX <= rect.right + buffer &&
    e.clientY >= rect.top - buffer &&
    e.clientY <= rect.bottom + buffer;

  if (nearButton) {
    moveNoButtonRandomly(e.clientX, e.clientY);
  }
});

// Dodge immediately on hover, press, touch, or click — impossible to trigger "No"
["pointerenter", "pointerdown", "touchstart", "click"].forEach((evtName) => {
  dom.noBtn.addEventListener(
    evtName,
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Prevent touchstart + pointerdown + click from firing 3 jumps for a single finger tap
      if (performance.now() - lastDodgeAt < 120) return;
      const px = e.touches?.[0]?.clientX ?? e.clientX ?? lastPointerX;
      const py = e.touches?.[0]?.clientY ?? e.clientY ?? lastPointerY;
      dom.noBtn.blur();
      moveNoButtonRandomly(px, py);
    },
    { passive: false }
  );
});

dom.noBtn.addEventListener("focus", () => {
  dom.noBtn.blur();
  moveNoButtonRandomly();
});

/* =========================================================
   "YES" CELEBRATION: FULL-PAGE HEARTS/FLOWERS BURST + GALLERY
========================================================= */
function buildPhotoGallery() {
  dom.photoGrid.innerHTML = "";
  CONFIG.photos.forEach((photo, idx) => {
    const card = document.createElement("article");
    card.className = "polaroid-card";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View photo: ${photo.caption}`);

    const frame = document.createElement("div");
    frame.className = "polaroid-frame";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";

    let imageLoaded = false;
    img.addEventListener("load", () => {
      imageLoaded = true;
    });

    img.addEventListener("error", () => {
      img.remove();
      const placeholder = document.createElement("div");
      placeholder.className = "polaroid-placeholder";
      placeholder.innerHTML = `
        <span class="ph-icon">📸💖</span>
        <div class="ph-title">Her Photo #${idx + 1}</div>
        <div class="ph-sub">Save image as <strong>${photo.src}</strong> to display it here</div>
      `;
      frame.appendChild(placeholder);
    });

    frame.appendChild(img);

    const caption = document.createElement("p");
    caption.className = "polaroid-caption";
    caption.textContent = photo.caption;

    const date = document.createElement("p");
    date.className = "polaroid-date";
    date.textContent = photo.date || "";

    card.appendChild(frame);
    card.appendChild(caption);
    if (photo.date) card.appendChild(date);

    const openLightbox = () => {
      if (!imageLoaded) return;
      dom.lightboxImg.src = photo.src;
      dom.lightboxImg.alt = photo.caption;
      dom.lightboxCaption.textContent = photo.caption;
      dom.lightbox.hidden = false;
      if (hasGSAP) {
        gsap.fromTo(
          ".lightbox-figure",
          { opacity: 0, scale: 0.88, y: 18 },
          { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.5)" }
        );
      }
    };

    card.addEventListener("click", openLightbox);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox();
      }
    });

    dom.photoGrid.appendChild(card);
  });
}

dom.yesBtn.addEventListener("click", () => {
  const yesRect = dom.yesBtn.getBoundingClientRect();
  const originX = yesRect.left + yesRect.width / 2;
  const originY = yesRect.top + yesRect.height / 2;

  // Trigger massive full-page hearts & flowers explosion!
  burstEngine.celebrateFullPage(originX, originY);

  dom.noBtn.style.display = "none";
  buildPhotoGallery();

  if (!hasGSAP) {
    dom.choiceStage.hidden = true;
    dom.celebrationStage.hidden = false;
    return;
  }

  gsap.to(dom.choiceStage, {
    opacity: 0,
    scale: 0.92,
    y: -20,
    duration: 0.4,
    ease: "power2.in",
    onComplete: () => {
      dom.choiceStage.hidden = true;
      dom.celebrationStage.hidden = false;
      dom.mainExperience.style.alignItems = "flex-start";

      gsap.fromTo(
        ".celebration-hero",
        { opacity: 0, y: 30, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "back.out(1.5)" }
      );
      gsap.fromTo(
        ".polaroid-card",
        { opacity: 0, y: 36, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          delay: 0.25,
          ease: "back.out(1.4)"
        }
      );
      gsap.fromTo(
        ".love-note-card",
        { opacity: 0, y: 28, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, delay: 0.65, ease: "back.out(1.4)" }
      );
    }
  });
});

/* =========================================================
   GRAND FINALE: 10-SECOND HORSEBACK RIDING INTO THE SUNSET
========================================================= */
let endingAtmosphereInit = false;
let endingTimeline = null;

function populateEndingAtmosphere() {
  if (endingAtmosphereInit) return;
  endingAtmosphereInit = true;

  for (let i = 0; i < 20; i++) {
    const mote = document.createElement("span");
    mote.className = "mote";
    const size = 3 + Math.random() * 5;
    mote.style.width = `${size}px`;
    mote.style.height = `${size}px`;
    mote.style.left = `${Math.random() * 100}%`;
    mote.style.top = `${10 + Math.random() * 80}%`;
    mote.style.opacity = `${0.2 + Math.random() * 0.55}`;
    dom.endingMotes.appendChild(mote);

    if (hasGSAP) {
      gsap.to(mote, {
        y: -25 - Math.random() * 45,
        x: (Math.random() - 0.5) * 35,
        opacity: 0.1 + Math.random() * 0.65,
        duration: 2.5 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: Math.random() * 2
      });
    }
  }

  const svgPetals = document.getElementById("ending-petals");
  const svgNS = "http://www.w3.org/2000/svg";
  for (let i = 0; i < 14; i++) {
    const petal = document.createElementNS(svgNS, "path");
    petal.setAttribute("d", "M0,-6 Q5,0 0,6 Q-5,0 0,-6 Z");
    const startX = 100 + Math.random() * 750;
    const startY = 80 + Math.random() * 200;
    svgPetals.appendChild(petal);

    if (hasGSAP) {
      gsap.set(petal, { x: startX, y: startY, rotation: Math.random() * 360, scale: 0.7 + Math.random() * 0.7 });
      gsap.to(petal, {
        y: startY + 180 + Math.random() * 120,
        x: startX - 60 - Math.random() * 90,
        rotation: "+=200",
        opacity: 0,
        duration: 4.5 + Math.random() * 3.5,
        repeat: -1,
        delay: Math.random() * 4,
        ease: "sine.inOut"
      });
    }
  }
}

function showEndingFinaleCard() {
  dom.endingFinaleCard.hidden = false;
  burstEngine.spawnRain(50);
  if (hasGSAP) {
    gsap.to("#ending-ui", { opacity: 0, duration: 0.45, ease: "power2.out" });
    gsap.fromTo(
      dom.endingFinaleCard,
      { opacity: 0 },
      { opacity: 1, duration: 0.65, ease: "power2.out" }
    );
    gsap.fromTo(
      ".ending-finale-inner",
      { opacity: 0, y: 20, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, delay: 0.1, ease: "back.out(1.4)" }
    );
  } else {
    const endingUi = document.getElementById("ending-ui");
    if (endingUi) endingUi.style.opacity = "0";
  }
}

function startEndingSequence() {
  populateEndingAtmosphere();

  if (endingTimeline) {
    endingTimeline.kill();
    endingTimeline = null;
  }

  dom.endingFinaleCard.hidden = true;
  const DURATION = 10;
  const progressState = { value: 0 };

  const updateEndingUI = () => {
    const pct = Math.round(progressState.value);
    const remaining = Math.max(0, Math.ceil(DURATION * (1 - progressState.value / 100)));
    dom.endingProgressFill.style.width = `${progressState.value}%`;
    dom.endingProgressWrap.setAttribute("aria-valuenow", String(pct));
    dom.endingPercent.textContent = `${pct}%`;
    dom.endingTimer.textContent = `${remaining}s`;

    if (progressState.value < 36) {
      dom.endingSubtitle.textContent = "Riding into a new chapter together…";
    } else if (progressState.value < 74) {
      dom.endingSubtitle.textContent = "Holding hands under the golden sky, My Queen…";
    } else {
      dom.endingSubtitle.textContent = "Our forever begins now ♡";
    }
  };

  if (!hasGSAP) {
    const start = performance.now();
    const step = (now) => {
      const elapsed = (now - start) / 1000;
      progressState.value = Math.min(100, (elapsed / DURATION) * 100);
      updateEndingUI();
      if (elapsed < DURATION) {
        requestAnimationFrame(step);
      } else {
        showEndingFinaleCard();
      }
    };
    requestAnimationFrame(step);
    return;
  }

  // Reset horse & riders to start of the sunset path
  gsap.killTweensOf([
    "#riders-pos",
    "#riders-scale",
    "#horse-leg-fl",
    "#horse-leg-fr",
    "#horse-leg-bl",
    "#horse-leg-br",
    "#horse-head-group",
    "#horse-tail",
    "#horse-mane",
    "#end-knight-cape",
    "#end-knight-plume",
    "#end-queen-hair",
    "#end-couple-heart"
  ]);

  gsap.set("#riders-pos", { x: 156.5, y: 469.9, opacity: 1 });
  gsap.set("#riders-scale", { scale: 1.22, svgOrigin: "0 0" });
  gsap.set(["#horse-leg-fl", "#horse-leg-fr", "#horse-leg-bl", "#horse-leg-br"], { rotation: 0 });

  gsap.to("#ending-stars circle", {
    opacity: 0.25,
    scale: 0.65,
    svgOrigin: "500 80",
    stagger: { each: 0.3, repeat: -1, yoyo: true },
    duration: 1.4,
    ease: "sine.inOut"
  });

  gsap.to(dom.endingTitle, {
    backgroundPosition: "200% center",
    duration: 3.4,
    repeat: -1,
    ease: "none"
  });

  endingTimeline = gsap.timeline({
    onComplete: showEndingFinaleCard
  });

  endingTimeline.to(
    progressState,
    {
      value: 100,
      duration: DURATION,
      ease: "none",
      onUpdate: updateEndingUI
    },
    0
  );

  // Horse diagonal trot/canter cycle across ~9.6 seconds
  const trotCycle = gsap.timeline({ repeat: 13 });
  trotCycle
    .to("#horse-leg-fl", { rotation: 22, svgOrigin: "30 -66", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-leg-br", { rotation: 20, svgOrigin: "-28 -64", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-leg-fr", { rotation: -20, svgOrigin: "37 -66", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-leg-bl", { rotation: -22, svgOrigin: "-37 -64", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-head-group", { rotation: 4, y: -2, svgOrigin: "36 -92", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-tail", { rotation: -12, svgOrigin: "-54 -92", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#horse-mane", { rotation: -6, svgOrigin: "36 -116", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#end-knight-cape", { rotation: -8, svgOrigin: "-10 -126", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#end-queen-hair", { rotation: -7, svgOrigin: "-24 -150", duration: 0.34, ease: "sine.inOut" }, 0)
    .to("#end-knight-plume", { rotation: -7, svgOrigin: "10 -160", duration: 0.34, ease: "sine.inOut" }, 0)

    .to("#horse-leg-fl", { rotation: -18, svgOrigin: "30 -66", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-leg-br", { rotation: -18, svgOrigin: "-28 -64", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-leg-fr", { rotation: 22, svgOrigin: "37 -66", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-leg-bl", { rotation: 20, svgOrigin: "-37 -64", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-head-group", { rotation: -2, y: 1, svgOrigin: "36 -92", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-tail", { rotation: 6, svgOrigin: "-54 -92", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#horse-mane", { rotation: 4, svgOrigin: "36 -116", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#end-knight-cape", { rotation: 4, svgOrigin: "-10 -126", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#end-queen-hair", { rotation: 4, svgOrigin: "-24 -150", duration: 0.34, ease: "sine.inOut" }, 0.34)
    .to("#end-knight-plume", { rotation: 5, svgOrigin: "10 -160", duration: 0.34, ease: "sine.inOut" }, 0.34);

  endingTimeline.add(trotCycle, 0);

  // Subtle floating heart above the couple as they ride away
  endingTimeline.to(
    "#end-couple-heart",
    { y: -6, scale: 1.15, duration: 0.9, repeat: 10, yoyo: true, ease: "sine.inOut" },
    0
  );

  // Follow the exact quadratic Bezier centerline of the road:
  // P0 = (-20, 498), P1 = (380, 438), P2 = (790, 344)
  const roadState = { t: 0.22 };
  const updateRidersOnRoad = () => {
    const t = roadState.t;
    const inv = 1 - t;
    const x = inv * inv * -20 + 2 * inv * t * 380 + t * t * 790;
    const y = inv * inv * 498 + 2 * inv * t * 438 + t * t * 344;
    const norm = (t - 0.22) / (0.96 - 0.22);
    const scale = 1.22 - 0.88 * norm;
    gsap.set("#riders-pos", { x, y });
    gsap.set("#riders-scale", { scale });
  };

  endingTimeline
    .to(
      roadState,
      {
        t: 0.96,
        duration: 9.6,
        ease: "power1.inOut",
        onUpdate: updateRidersOnRoad
      },
      0
    )
    .to(
      "#riders-pos",
      { opacity: 0, duration: 1.2, ease: "power2.in" },
      8.6
    );
}

dom.endingClickBtn.addEventListener("click", () => {
  const rect = dom.endingClickBtn.getBoundingClientRect();
  burstEngine.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 32, 0.85);

  const openEnding = () => {
    dom.celebrationStage.hidden = true;
    dom.mainExperience.hidden = true;
    dom.endingScreen.hidden = false;
    dom.endingScreen.style.display = "flex";
    if (hasGSAP) {
      gsap.fromTo(dom.endingScreen, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
    }
    startEndingSequence();
  };

  if (!hasGSAP) {
    openEnding();
    return;
  }

  gsap.to(dom.celebrationStage, {
    opacity: 0,
    y: -16,
    duration: 0.4,
    ease: "power2.in",
    onComplete: openEnding
  });
});

// Lightbox close handlers
function closeLightbox() {
  dom.lightbox.hidden = true;
  dom.lightboxImg.src = "";
}

dom.lightboxClose.addEventListener("click", closeLightbox);
dom.lightbox.addEventListener("click", (e) => {
  if (e.target === dom.lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !dom.lightbox.hidden) closeLightbox();
});

// Start immediately on First Page ("Click me")
initFirstPage();
