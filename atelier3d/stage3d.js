/* ==========================================================================
   ALPENLUME RETINA SPATIAL 3D STUDIO STAGE
   - 100% Dead-Level Official Apple Design Resources Hardware:
     * Space Black Mac M5 (laptop.png)
     * Titanium iPhone 18 Pro (phone.png)
     * Landscape & Portrait Space Black iPad Pro 13" M5 (tablet-landscape.png & tablet.png)
     * Unfolded & Folded Cover iPhone Duo (duo-inner.png & duo-outer.png — NEVER mixed with iPhone 18!)
     * Jet Black Apple Watch (watch.png)
   ========================================================================== */

export class AlpenlumeStage3D {
  constructor(stageRoot, onReady, rootPrefix = '') {
    this.root = stageRoot;
    this.P = rootPrefix;
    this.currentView = 'studio';
    this.currentApp = null;
    this.isVisible = true;

    this.ptrTarget = { x: 0, y: 0 };
    this.ptrCurrent = { x: 0, y: 0 };

    this._buildDOM();
    this._bindEvents();

    this._raf = this._raf.bind(this);
    requestAnimationFrame(this._raf);

    if (onReady) onReady(this);
  }

  _buildDOM() {
    const P = this.P;
    const bezelBase = `${P}atelier3d/bezels`;

    this.root.innerHTML = `
      <div class="spatial-stage" data-view="studio">

        <!-- Space Black Mac M5 -->
        <div class="hw-unit hw-mac">
          <div class="real-mac">
            <div class="apple-screen-slot">
              <video id="hero-mac-vid" muted loop playsinline preload="metadata" hidden></video>
              <img id="hero-mac-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/laptop.png" alt="">
          </div>
        </div>

        <!-- Landscape Space Black iPad Pro 13" M5 -->
        <div class="hw-unit hw-ipad">
          <div class="real-ipad">
            <div class="apple-screen-slot">
              <img id="hero-ipad-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/tablet-landscape.png" alt="">
          </div>
        </div>

        <!-- Portrait Space Black iPad Pro 13" M5 -->
        <div class="hw-unit hw-ipad-portrait">
          <div class="real-ipad-portrait">
            <div class="apple-screen-slot">
              <img id="hero-ipadp-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/tablet.png" alt="">
          </div>
        </div>

        <!-- Unfolded iPhone Duo (Inner Canvas) -->
        <div class="hw-unit hw-duo">
          <div class="real-duo">
            <div class="apple-screen-slot">
              <img id="hero-duo-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/duo-inner.png" alt="">
          </div>
        </div>

        <!-- Folded Cover iPhone Duo (Outer Display) -->
        <div class="hw-unit hw-duo-outer">
          <div class="real-duo-outer">
            <div class="apple-screen-slot">
              <img id="hero-duo-outer-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/duo-outer.png" alt="">
          </div>
        </div>

        <!-- Titanium iPhone 18 Pro -->
        <div class="hw-unit hw-iphone">
          <div class="real-iphone">
            <div class="apple-screen-slot">
              <video id="hero-phone-vid" muted loop playsinline preload="metadata" hidden></video>
              <img id="hero-phone-img" src="" alt="">
              <div class="apple-glass-sheen"></div>
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/phone.png" alt="">
          </div>
        </div>

        <!-- Jet Black Apple Watch -->
        <div class="hw-unit hw-watch">
          <div class="real-watch">
            <div class="apple-screen-slot">
              <img id="hero-watch-img" src="" alt="">
            </div>
            <img class="apple-bezel-overlay" src="${bezelBase}/watch.png" alt="">
          </div>
        </div>
      </div>
    `;

    this.spatialEl = this.root.querySelector('.spatial-stage');
    this.macVid = this.root.querySelector('#hero-mac-vid');
    this.macImg = this.root.querySelector('#hero-mac-img');
    this.phoneVid = this.root.querySelector('#hero-phone-vid');
    this.phoneImg = this.root.querySelector('#hero-phone-img');
    this.ipadImg = this.root.querySelector('#hero-ipad-img');
    this.ipadPImg = this.root.querySelector('#hero-ipadp-img');
    this.duoImg = this.root.querySelector('#hero-duo-img');
    this.duoOuterImg = this.root.querySelector('#hero-duo-outer-img');
    this.watchImg = this.root.querySelector('#hero-watch-img');
  }

  _setScreenMedia(vidEl, imgEl, videoSrc, imgSrc, altText) {
    imgEl.src = imgSrc || '';
    imgEl.alt = altText || '';
    vidEl.classList.remove('is-playing');
    if (!vidEl._boundPlay) {
      vidEl._boundPlay = true;
      vidEl.addEventListener('timeupdate', () => {
        if (vidEl.currentTime > 0.05 && !vidEl.paused) vidEl.classList.add('is-playing');
      });
    }
    if (videoSrc) {
      if (vidEl.getAttribute('src') !== videoSrc) {
        vidEl.src = videoSrc;
      }
      vidEl.hidden = false;
      if (this.isVisible) vidEl.play().catch(() => { vidEl.hidden = true; });
    } else {
      vidEl.pause();
      vidEl.hidden = true;
    }
  }

  setAppConfig(app) {
    this.currentApp = app;

    this._setScreenMedia(this.phoneVid, this.phoneImg, app.heroPhoneVideo, app.phoneScreen, `${app.name} on iPhone`);
    if (app.hasMac) {
      this._setScreenMedia(this.macVid, this.macImg, app.heroMacVideo, app.macScreen, `${app.name} on Mac`);
    } else {
      this.macVid.pause();
    }

    const ipadSrc = app.ipadScreen || app.phoneScreen;
    if (app.ipadLandscape) {
      this.ipadImg.src = ipadSrc;
      this.ipadImg.alt = `${app.name} on iPad Pro`;
    } else {
      this.ipadPImg.src = ipadSrc;
      this.ipadPImg.alt = `${app.name} on iPad Pro`;
    }

    if (app.duoInnerScreen) {
      this.duoImg.src = app.duoInnerScreen;
      this.duoImg.alt = `${app.name} on unfolded iPhone Duo`;
    }
    if (app.duoOuterScreen) {
      this.duoOuterImg.src = app.duoOuterScreen;
      this.duoOuterImg.alt = `${app.name} on folded iPhone Duo`;
    }

    if (app.watchScreen) {
      this.watchImg.src = app.watchScreen;
      this.watchImg.alt = `${app.name} on Apple Watch`;
    }

    this._updateLayoutState();
  }

  setCameraPreset(preset) {
    this.currentView = preset;
    this._updateLayoutState();
  }

  _updateLayoutState() {
    const app = this.currentApp;
    if (!app) return;

    let mode = this.currentView;
    if (mode === 'studio') {
      if (app.hasMac) {
        mode = 'mac-phone';
      } else if (app.watchScreen) {
        mode = app.ipadLandscape ? 'ipad-phone-watch' : 'ipadp-phone-watch';
      } else {
        mode = app.ipadLandscape ? 'ipad-phone' : 'ipadp-phone';
      }
    } else if (mode === 'ipad') {
      mode = app.ipadLandscape ? 'ipad-solo' : 'ipadp-solo';
    } else if (mode === 'duo') {
      // ONLY iPhone Duo — NEVER iPhone 18 Pro!
      if (app.duoInnerScreen && app.duoOuterScreen) {
        mode = 'duo-pair';
      } else if (app.duoOuterScreen) {
        mode = 'duo-outer-solo';
      } else {
        mode = 'duo-inner-solo';
      }
    } else if (mode === 'watch') {
      mode = 'watch-solo';
    }
    this.spatialEl.dataset.layout = mode;
  }

  _bindEvents() {
    this.root.addEventListener('pointermove', (e) => {
      const r = this.root.getBoundingClientRect();
      this.ptrTarget.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      this.ptrTarget.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    this.root.addEventListener('pointerleave', () => {
      this.ptrTarget.x = 0;
      this.ptrTarget.y = 0;
    });

    const io = new IntersectionObserver((entries) => {
      this.isVisible = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.02 });
    io.observe(this.root);
  }

  _raf() {
    requestAnimationFrame(this._raf);
    if (!this.isVisible) return;

    this.ptrCurrent.x += (this.ptrTarget.x - this.ptrCurrent.x) * 0.06;
    this.ptrCurrent.y += (this.ptrTarget.y - this.ptrCurrent.y) * 0.06;

    const px = this.ptrCurrent.x;
    const py = this.ptrCurrent.y;

    // Ultra-subtle ~1.5px..3px micro-parallax so devices feel calm & grounded
    this.spatialEl.style.setProperty('--px', (px * 0.22).toFixed(4));
    this.spatialEl.style.setProperty('--py', (py * 0.20).toFixed(4));
    this.spatialEl.style.setProperty('--gx', `${(32 + px * 16).toFixed(1)}%`);
    this.spatialEl.style.setProperty('--gy', `${(22 + py * 12).toFixed(1)}%`);
  }
}
