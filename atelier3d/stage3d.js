/* ==========================================================================
   ALPENLUME RETINA SPATIAL 3D STUDIO STAGE + WEBGL ATMOSPHERE SHADER
   - 100% Dead-Level, Native-Retina Official Apple Design Resources Hardware
   - True Multi-Plane Z-Depth Parallax (Zero Crooked Keystone Skew!)
   - Real Mirrored Studio Floor Reflection & Multi-Layer Contact Shadows
   - 60fps WebGL Studio Light & Alpine Caustic Shader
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
    this._initWebGLBackdrop();
    this._bindEvents();

    this._raf = this._raf.bind(this);
    requestAnimationFrame(this._raf);

    if (onReady) onReady(this);
  }

  _buildDOM() {
    const P = this.P;
    const bezelBase = `${P}atelier3d/bezels`;

    this.root.innerHTML = `
      <canvas class="studio-gl-backdrop" aria-hidden="true"></canvas>

      <div class="spatial-stage" data-view="studio">
        <!-- Studio Floor Pedestal Horizon & Soft Contact Shadow -->
        <div class="studio-floor" aria-hidden="true">
          <div class="floor-horizon-line"></div>
          <div class="floor-shadow-main"></div>
          <div class="floor-shadow-front"></div>
        </div>

        <!-- BACK/MID LAYER: Official Space Black Mac M5 -->
        <div class="hw-unit hw-mac">
          <div class="real-mac">
            <div class="apple-screen-slot">
              <video id="hero-mac-vid" muted loop playsinline preload="metadata" hidden></video>
              <img id="hero-mac-img" src="" alt="">
            </div>
            <div class="apple-glass-sheen"></div>
            <img class="apple-bezel-overlay" src="${bezelBase}/laptop.png" alt="">
          </div>
          <!-- Subtle Studio Mirror Floor Reflection -->
          <div class="hw-reflection" aria-hidden="true">
            <img src="${bezelBase}/laptop.png" alt="">
          </div>
        </div>

        <!-- MID LAYER ALT: Official Space Black iPad Pro 13" M5 -->
        <div class="hw-unit hw-ipad">
          <div class="real-ipad">
            <div class="apple-screen-slot">
              <img id="hero-ipad-img" src="" alt="">
            </div>
            <div class="apple-glass-sheen"></div>
            <img class="apple-bezel-overlay" src="${bezelBase}/tablet-landscape.png" alt="">
          </div>
        </div>

        <!-- MID LAYER ALT: Official Unfolded iPhone Duo -->
        <div class="hw-unit hw-duo">
          <div class="real-duo">
            <div class="apple-screen-slot">
              <img id="hero-duo-img" src="" alt="">
            </div>
            <div class="apple-glass-sheen"></div>
            <img class="apple-bezel-overlay" src="${bezelBase}/duo-inner.png" alt="">
          </div>
        </div>

        <!-- FOREGROUND LAYER: Official Titanium iPhone 18 Pro -->
        <div class="hw-unit hw-iphone">
          <div class="real-iphone">
            <div class="apple-screen-slot">
              <video id="hero-phone-vid" muted loop playsinline preload="metadata" hidden></video>
              <img id="hero-phone-img" src="" alt="">
            </div>
            <div class="apple-glass-sheen"></div>
            <img class="apple-bezel-overlay" src="${bezelBase}/phone.png" alt="">
          </div>
        </div>

        <!-- FOREGROUND ACCENT LAYER: Official Apple Watch -->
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

    this.glCanvas = this.root.querySelector('.studio-gl-backdrop');
    this.spatialEl = this.root.querySelector('.spatial-stage');
    this.macVid = this.root.querySelector('#hero-mac-vid');
    this.macImg = this.root.querySelector('#hero-mac-img');
    this.phoneVid = this.root.querySelector('#hero-phone-vid');
    this.phoneImg = this.root.querySelector('#hero-phone-img');
    this.ipadImg = this.root.querySelector('#hero-ipad-img');
    this.duoImg = this.root.querySelector('#hero-duo-img');
    this.watchImg = this.root.querySelector('#hero-watch-img');

    this.macUnit = this.root.querySelector('.hw-mac');
    this.ipadUnit = this.root.querySelector('.hw-ipad');
    this.duoUnit = this.root.querySelector('.hw-duo');
    this.phoneUnit = this.root.querySelector('.hw-iphone');
    this.watchUnit = this.root.querySelector('.hw-watch');
  }

  _initWebGLBackdrop() {
    const gl = this.glCanvas.getContext('webgl', { alpha: true, antialias: false });
    this.gl = gl;
    if (!gl) return;

    const vs = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;
    const fs = `
      precision mediump float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uPtr;
      uniform vec3 uAccent;
      uniform float uDark;

      void main() {
        vec2 p = vUv - vec2(0.52 + uPtr.x * 0.06, 0.54 - uPtr.y * 0.05);
        float d = length(p * vec2(1.0, 1.25));
        float halo = smoothstep(0.62, 0.0, d);
        float wave = sin(vUv.x * 7.0 + uTime * 0.65) * cos(vUv.y * 5.0 - uTime * 0.45) * 0.5 + 0.5;
        float caustic = pow(wave, 3.0) * halo * 0.16;

        vec3 tint = mix(uAccent, vec3(1.0, 0.86, 0.45), uDark * 0.65);
        float alpha = halo * (uDark > 0.5 ? 0.22 : 0.13) + caustic;
        gl_FragColor = vec4(tint, alpha);
      }
    `;

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    this.uTime = gl.getUniformLocation(prog, 'uTime');
    this.uPtr = gl.getUniformLocation(prog, 'uPtr');
    this.uAccent = gl.getUniformLocation(prog, 'uAccent');
    this.uDark = gl.getUniformLocation(prog, 'uDark');
    this.accentRGB = [0.04, 0.55, 0.64];
    this.darkVal = 0.0;
    this.startT = performance.now();
  }

  _hexToRgb01(hex) {
    const c = hex.replace('#', '');
    return [
      parseInt(c.slice(0, 2), 16) / 255,
      parseInt(c.slice(2, 4), 16) / 255,
      parseInt(c.slice(4, 6), 16) / 255
    ];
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
    this.accentRGB = this._hexToRgb01(app.accent || '#0B8CA3');
    this.darkVal = app.darkStage ? 1.0 : 0.0;

    this._setScreenMedia(this.phoneVid, this.phoneImg, app.heroPhoneVideo, app.phoneScreen, `${app.name} on iPhone`);
    if (app.hasMac) {
      this._setScreenMedia(this.macVid, this.macImg, app.heroMacVideo, app.macScreen, `${app.name} on Mac`);
    } else {
      this.macVid.pause();
    }
    this.ipadImg.src = app.ipadScreen || app.macScreen || app.phoneScreen;
    this.ipadImg.alt = `${app.name} on iPad`;
    this.duoImg.src = app.ipadScreen || app.macScreen || app.phoneScreen;
    this.duoImg.alt = `${app.name} on iPhone Duo`;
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
      if (app.hasMac) mode = 'mac-phone';
      else if (app.watchScreen) mode = 'ipad-phone-watch';
      else mode = 'ipad-phone';
    } else if (mode === 'ipad') {
      mode = 'ipad-solo';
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

    // Smooth critically-damped lerp for Z-depth translation ONLY (0° rotation skew -> 100% straight!)
    this.ptrCurrent.x += (this.ptrTarget.x - this.ptrCurrent.x) * 0.09;
    this.ptrCurrent.y += (this.ptrTarget.y - this.ptrCurrent.y) * 0.09;

    const px = this.ptrCurrent.x;
    const py = this.ptrCurrent.y;

    this.spatialEl.style.setProperty('--px', px.toFixed(4));
    this.spatialEl.style.setProperty('--py', py.toFixed(4));
    this.spatialEl.style.setProperty('--gx', `${(32 + px * 18).toFixed(1)}%`);
    this.spatialEl.style.setProperty('--gy', `${(22 + py * 14).toFixed(1)}%`);

    if (this.gl) {
      const gl = this.gl;
      const w = Math.max(160, Math.floor(this.glCanvas.clientWidth * 0.5));
      const h = Math.max(160, Math.floor(this.glCanvas.clientHeight * 0.5));
      if (this.glCanvas.width !== w || this.glCanvas.height !== h) {
        this.glCanvas.width = w;
        this.glCanvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform1f(this.uTime, (performance.now() - this.startT) * 0.001);
      gl.uniform2f(this.uPtr, px, py);
      gl.uniform3fv(this.uAccent, this.accentRGB);
      gl.uniform1f(this.uDark, this.darkVal);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }
}
