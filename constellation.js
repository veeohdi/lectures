class Constellation {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d', { alpha: true });
    if (!this.ctx) return;

    this.particles = [];
    this.particleCount = 80;
    this.maxDistance = 120;
    this.mouseDistance = 200;
    this.mouse = { x: -9999, y: -9999 };
    this.smoothMouse = { x: -9999, y: -9999 };
    this.mouseActive = false;

    this.lastWidth = 0;
    this.lastHeight = 0;
    this.lastFrameTime = performance.now();
    this.rafId = null;

    // Pre-computed color map to avoid string parsing in the hot loop
    this.colorMap = {
      '': [150, 200, 255],
      'pathology': [66, 165, 245],
      'chemistry': [255, 183, 77],
      'haematology': [239, 83, 80],
      'microbiology': [105, 240, 174],
      'pharmacology': [179, 136, 255]
    };
    this.currentColor = this.colorMap[''];

    // Cache DOM attributes to avoid querying every frame
    this.isLight = document.documentElement.getAttribute('data-theme') === 'light';
    this.subject = document.documentElement.getAttribute('data-subject') || '';
    this.isEasterEgg = document.body.classList.contains('easter-egg');

    this._motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.prefersReducedMotion = this._motionQuery ? this._motionQuery.matches : false;

    this.init();
    this._boundAnimate = this.animate.bind(this);
    this.startLoop();

    // --- Event listeners ---
    window.addEventListener('resize', () => {
      this.resize();
      if (this.prefersReducedMotion) this.drawFrame(0);
    });

    // Use passive listeners for maximum scroll/move perf
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
      this.mouseActive = true;
      if (this.smoothMouse.x < -9000) {
        this.smoothMouse.x = e.clientX;
        this.smoothMouse.y = e.clientY;
      }
    }, { passive: true });

    const clearMouse = () => {
      this.mouseActive = false;
      this.mouse.x = -9999;
      this.mouse.y = -9999;
      this.smoothMouse.x = -9999;
      this.smoothMouse.y = -9999;
    };
    document.addEventListener('mouseleave', clearMouse, { passive: true });
    window.addEventListener('blur', clearMouse, { passive: true });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopLoop();
      } else {
        this.lastFrameTime = performance.now();
        this.startLoop();
      }
    });

    if (this._motionQuery) {
      const onMotionChange = (e) => {
        this.prefersReducedMotion = e.matches;
        if (this.prefersReducedMotion) {
          this.stopLoop();
          this.drawFrame(0);
        } else {
          this.lastFrameTime = performance.now();
          this.startLoop();
        }
      };
      if (this._motionQuery.addEventListener) {
        this._motionQuery.addEventListener('change', onMotionChange);
      } else if (this._motionQuery.addListener) {
        this._motionQuery.addListener(onMotionChange);
      }
    }

    // Observe DOM theme/subject/easter-egg attribute changes
    this._mutObs = new MutationObserver(() => {
      this.isLight = document.documentElement.getAttribute('data-theme') === 'light';
      this.subject = document.documentElement.getAttribute('data-subject') || '';
      this.isEasterEgg = document.body.classList.contains('easter-egg');
      if (this.prefersReducedMotion) this.drawFrame(0);
    });
    this._mutObs.observe(document.documentElement, {
      attributes: true, attributeFilter: ['data-theme', 'data-subject']
    });
    this._mutObs.observe(document.body, {
      attributes: true, attributeFilter: ['class']
    });
  }

  startLoop() {
    if (this.prefersReducedMotion) {
      this.drawFrame(0);
      return;
    }
    if (!this.rafId) {
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this._boundAnimate);
    }
  }

  stopLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = w * dpr;
    this.canvas.height = h * dpr;
    this.canvas.style.width = w + 'px';
    this.canvas.style.height = h + 'px';
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const widthChanged = w !== this.lastWidth;
    const largeHeightChange = Math.abs(h - this.lastHeight) > 150;
    const needsRecreate = this.particles.length === 0 || widthChanged || largeHeightChange;

    this.lastWidth = w;
    this.lastHeight = h;

    if (needsRecreate) {
      const area = w * h;
      this.particleCount = Math.min(Math.floor(area / 15000), 120);
      this.particles = [];
      this.createParticles();
    } else {
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        if (p.x > w) p.x = w;
        if (p.y > h) p.y = h;
      }
    }
  }

  init() {
    this.resize();
  }

  createParticles() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        baseRadius: Math.random() * 2.5 + 1.5
      });
    }
  }

  getActiveColor(now) {
    if (this.isEasterEgg) {
      const t = now * 0.0012;
      return [
        Math.round(128 + 127 * Math.sin(t)),
        Math.round(128 + 127 * Math.sin(t + 2.094)),
        Math.round(128 + 127 * Math.sin(t + 4.189))
      ];
    }
    return this.colorMap[this.subject] || this.colorMap[''];
  }

  animate(now) {
    this.rafId = null;
    if (this.prefersReducedMotion || document.hidden) return;

    const dt = Math.min((now - this.lastFrameTime) / 16.667, 3);
    this.lastFrameTime = now;
    this.drawFrame(dt, now);

    this.rafId = requestAnimationFrame(this._boundAnimate);
  }

  drawFrame(dt, now = performance.now()) {
    const isLight = this.isLight;
    this.currentColor = this.getActiveColor(now);
    const cc = this.currentColor;

    const w = window.innerWidth;
    const h = window.innerHeight;
    this.ctx.clearRect(0, 0, w, h);

    // Smooth mouse lerp
    if (this.mouseActive && dt > 0) {
      const lerp = 1 - Math.pow(1 - 0.15, dt);
      this.smoothMouse.x += (this.mouse.x - this.smoothMouse.x) * lerp;
      this.smoothMouse.y += (this.mouse.y - this.smoothMouse.y) * lerp;
    }

    const smx = this.smoothMouse.x;
    const smy = this.smoothMouse.y;
    const mouseActive = this.mouseActive;
    const maxDist = this.maxDistance;
    const mouseDist = this.mouseDistance;

    // --- Draw particles ---
    const baseAlpha = 0.3;
    this.ctx.beginPath();
    const glowParticles = [];

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      if (dt > 0) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); }
        else if (p.x > w) { p.x = w; p.vx = -Math.abs(p.vx); }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
        else if (p.y > h) { p.y = h; p.vy = -Math.abs(p.vy); }
      }

      // Mouse proximity
      let glowFactor = 0;
      if (mouseActive) {
        const dx = p.x - smx;
        const dy = p.y - smy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < mouseDist) {
          glowFactor = 1 - (d / mouseDist);
        }
        // Subtle repel with bounds clamping
        if (dt > 0 && d < 100 && d > 0) {
          p.x = Math.max(0, Math.min(w, p.x + dx * 0.01 * dt));
          p.y = Math.max(0, Math.min(h, p.y + dy * 0.01 * dt));
        }
      }

      if (glowFactor > 0.05) {
        glowParticles.push({ p, glowFactor });
      } else {
        this.ctx.moveTo(p.x + p.baseRadius, p.y);
        this.ctx.arc(p.x, p.y, p.baseRadius, 0, 6.2832);
      }
    }

    // Fill all non-glowing particles at once
    this.ctx.fillStyle = isLight
      ? 'rgba(0,0,0,' + baseAlpha + ')'
      : 'rgba(' + cc[0] + ',' + cc[1] + ',' + cc[2] + ',' + baseAlpha + ')';
    this.ctx.fill();

    // Second pass: draw glowing particles individually
    for (let g = 0; g < glowParticles.length; g++) {
      const { p, glowFactor } = glowParticles[g];
      const radius = p.baseRadius + glowFactor * 3.5;
      const opacity = 0.3 + glowFactor * 0.7;

      const mix = Math.min(glowFactor * 1.5, 1);
      const mr = cc[0] + (255 - cc[0]) * mix | 0;
      const mg = cc[1] + (255 - cc[1]) * mix | 0;
      const mb = cc[2] + (255 - cc[2]) * mix | 0;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, radius, 0, 6.2832);

      if (!isLight) {
        this.ctx.shadowBlur = glowFactor * 25;
        this.ctx.shadowColor = 'rgba(' + mr + ',' + mg + ',' + mb + ',' + (0.5 + glowFactor * 0.5) + ')';
      }

      this.ctx.fillStyle = isLight
        ? 'rgba(0,0,0,' + opacity + ')'
        : 'rgba(' + mr + ',' + mg + ',' + mb + ',' + opacity + ')';
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    }

    // Third pass: draw inter-particle lines and mouse lines
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < maxDist * maxDist) {
          const d = Math.sqrt(dSq);
          const lineOp = (1 - d / maxDist) * 0.25;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = isLight
            ? 'rgba(0,0,0,' + lineOp + ')'
            : 'rgba(' + cc[0] + ',' + cc[1] + ',' + cc[2] + ',' + lineOp + ')';
          this.ctx.lineWidth = 0.6;
          this.ctx.stroke();
        }
      }

      if (mouseActive) {
        const dx = p.x - smx;
        const dy = p.y - smy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < mouseDist) {
          const lineOp = (1 - d / mouseDist) * 0.4;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(smx, smy);
          this.ctx.strokeStyle = isLight
            ? 'rgba(0,0,0,' + lineOp + ')'
            : 'rgba(' + cc[0] + ',' + cc[1] + ',' + cc[2] + ',' + lineOp + ')';
          this.ctx.lineWidth = 0.8;
          this.ctx.stroke();
        }
      }
    }
  }
}

// Initialize on load
window.addEventListener('DOMContentLoaded', () => {
  new Constellation('constellation-canvas');
});
