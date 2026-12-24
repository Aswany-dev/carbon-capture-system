/* ==========================================================================
   Zero-Dependency Interactive 3D Pilot Carbon Capture Rig Renderer
   Faithfully models Drawing A-001 (80 x 55 x 80 cm SS304 frame, Borosilicate
   packed column, Raschig rings, Tanks 1 & 2, Rod Heater, Pump, Blower,
   Moisture Traps, Dual MH-Z19B CO2 Sensors, and Dry ESP32 + OLED Control Box)
   ========================================================================== */

(function () {
  'use strict';

  // Camera presets for Overview (0) and Parts 1..8
  const CAMERA_PRESETS = [
    { yaw: -0.52, pitch: 0.24, zoom: 1.0, tx: 0, ty: 0.02, tz: 0 },        // 0: Full System
    { yaw: -0.68, pitch: 0.28, zoom: 1.04, tx: 0, ty: -0.02, tz: 0 },      // 1: SS304 Frame & Casters
    { yaw: -0.22, pitch: 0.14, zoom: 1.48, tx: -0.14, ty: 0.12, tz: 0.06 },// 2: Glass Absorber Column
    { yaw: -0.12, pitch: 0.10, zoom: 1.72, tx: -0.14, ty: 0.10, tz: 0.06 },// 3: Raschig Ring Bed
    { yaw: 0.56, pitch: 0.22, zoom: 1.38, tx: 0.20, ty: -0.10, tz: 0.02 }, // 4: Solvent Tanks & Heater
    { yaw: -0.45, pitch: 0.20, zoom: 1.52, tx: -0.28, ty: -0.24, tz: 0.04 },// 5: Centrifugal Pump & Nozzle
    { yaw: -0.35, pitch: 0.30, zoom: 1.42, tx: -0.22, ty: 0.32, tz: -0.06 },// 6: Blower & Moisture Traps
    { yaw: 0.15, pitch: 0.24, zoom: 1.56, tx: 0.0, ty: 0.34, tz: 0.05 },   // 7: MH-Z19B & DS18B20 Sensors
    { yaw: 0.42, pitch: 0.14, zoom: 1.62, tx: 0.36, ty: 0.24, tz: 0.14 }   // 8: Dry ESP32 + OLED Control Box
  ];

  // 3D world anchor positions for clickable numbered pins (1..8)
  // Coordinates normalized around frame center: X in [-0.40, 0.40], Y in [-0.40, 0.40], Z in [-0.275, 0.275]
  const HOTSPOTS = [
    { id: 1, x: 0.40, y: -0.39, z: 0.275 },   // Frame corner / locking caster
    { id: 2, x: -0.14, y: 0.28, z: 0.10 },    // Glass column upper flange
    { id: 3, x: -0.14, y: 0.07, z: 0.10 },    // Raschig bed middle
    { id: 4, x: 0.24, y: -0.12, z: 0.12 },    // Rich tank + vertical heater
    { id: 5, x: -0.30, y: -0.26, z: 0.12 },   // Centrifugal pump
    { id: 6, x: -0.32, y: 0.14, z: -0.14 },   // Gas blower & inlet trap
    { id: 7, x: -0.01, y: 0.44, z: 0.06 },    // Top CO2 NDIR sensors
    { id: 8, x: 0.36, y: 0.23, z: 0.22 }      // ESP32 + OLED panel
  ];

  class CarbonCapture3DViewer {
    constructor(canvas, hotspotLayer, onSelectPart) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.hotspotLayer = hotspotLayer;
      this.onSelectPart = onSelectPart;

      this.activePart = 0;
      this.autoOrbit = true;
      this.showFlow = true;
      this.isDragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.velYaw = 0;
      this.velPitch = 0;

      // Current & target camera state
      this.cam = { ...CAMERA_PRESETS[0] };
      this.target = { ...CAMERA_PRESETS[0] };

      // Build static geometry primitives once
      this.raschigSeeds = this._generateRaschigRings(42);
      this.gasBubbles = this._generateParticles(26, 'gas');
      this.liquidDrops = this._generateParticles(22, 'liquid');

      this.pins = [];
      this._initHotspotPins();
      this._bindEvents();
      this._resize();
      this.t = 0;
      this._rafId = requestAnimationFrame((ts) => this._loop(ts));
    }

    _generateRaschigRings(count) {
      const rings = [];
      for (let i = 0; i < count; i++) {
        const layer = Math.floor(i / 4);
        const slot = i % 4;
        const angle = (slot * Math.PI * 0.5) + (layer * 0.68);
        const radius = 0.011 + ((i * 19) % 10) * 0.0014;
        const y = -0.11 + (layer / Math.ceil(count / 4)) * 0.34;
        rings.push({
          x: -0.14 + Math.cos(angle) * radius,
          y,
          z: 0.04 + Math.sin(angle) * radius,
          tilt: ((i * 37) % 100) / 100
        });
      }
      return rings;
    }

    _generateParticles(count, type) {
      const arr = [];
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + (i * 0.7);
        const r = 0.006 + ((i * 23) % 10) * 0.0022;
        arr.push({
          phase: i / count,
          angle: a,
          r,
          speed: type === 'gas' ? (0.22 + (i % 5) * 0.03) : (0.26 + (i % 4) * 0.035)
        });
      }
      return arr;
    }

    _initHotspotPins() {
      this.hotspotLayer.innerHTML = '';
      this.pins = HOTSPOTS.map((hs) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hotspot-pin';
        btn.textContent = String(hs.id);
        btn.setAttribute('aria-label', `Inspect Part ${hs.id}`);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.focusPart(hs.id);
          if (typeof this.onSelectPart === 'function') {
            this.onSelectPart(hs.id);
          }
        });
        this.hotspotLayer.appendChild(btn);
        return { hs, el: btn };
      });
    }

    _bindEvents() {
      const onDown = (x, y) => {
        this.isDragging = true;
        this.autoOrbit = false;
        this._syncExternalToggles();
        this.lastX = x;
        this.lastY = y;
        this.velYaw = 0;
        this.velPitch = 0;
      };

      const onMove = (x, y) => {
        if (!this.isDragging) return;
        const dx = x - this.lastX;
        const dy = y - this.lastY;
        this.lastX = x;
        this.lastY = y;
        // Drag right -> front of rig moves right; drag down -> top tilts forward
        this.target.yaw -= dx * 0.0075;
        this.target.pitch = Math.max(-0.32, Math.min(0.82, this.target.pitch + dy * 0.006));
        this.velYaw = -dx * 0.0025;
        this.velPitch = dy * 0.002;
      };

      const onUp = () => {
        this.isDragging = false;
      };

      this.canvas.addEventListener('mousedown', (e) => onDown(e.clientX, e.clientY));
      window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
      window.addEventListener('mouseup', onUp);

      this.canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length === 1) {
          onDown(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });

      this.canvas.addEventListener('touchmove', (e) => {
        if (e.touches.length === 1 && this.isDragging) {
          e.preventDefault();
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });

      this.canvas.addEventListener('touchend', onUp);

      this.canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.09 : 0.09;
        this.zoomBy(delta);
      }, { passive: false });

      window.addEventListener('resize', () => this._resize());
    }

    _syncExternalToggles() {
      const orbitBtn = document.getElementById('btn-toggle-orbit');
      if (orbitBtn) orbitBtn.classList.toggle('active', this.autoOrbit);
    }

    _resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.w = Math.max(300, rect.width);
      this.h = Math.max(320, rect.height);
      this.canvas.width = Math.round(this.w * dpr);
      this.canvas.height = Math.round(this.h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    focusPart(partId) {
      this.activePart = partId;
      const preset = CAMERA_PRESETS[partId] || CAMERA_PRESETS[0];
      this.target = { ...preset };
      if (partId !== 0) {
        this.autoOrbit = false;
        this._syncExternalToggles();
      }
      this.pins.forEach(({ hs, el }) => {
        el.classList.toggle('active', hs.id === partId);
      });
    }

    zoomBy(delta) {
      this.target.zoom = Math.max(0.75, Math.min(2.1, this.target.zoom + delta));
    }

    resetView() {
      this.focusPart(0);
      this.autoOrbit = true;
      this._syncExternalToggles();
    }

    toggleAutoOrbit() {
      this.autoOrbit = !this.autoOrbit;
      this._syncExternalToggles();
      return this.autoOrbit;
    }

    toggleFlow() {
      this.showFlow = !this.showFlow;
      return this.showFlow;
    }

    // 3D -> 2D Perspective Projection
    _project(x, y, z) {
      const rx = x - this.cam.tx;
      const ry = y - this.cam.ty;
      const rz = z - this.cam.tz;

      const cy = Math.cos(this.cam.yaw);
      const sy = Math.sin(this.cam.yaw);
      const x1 = rx * cy - rz * sy;
      const z1 = rx * sy + rz * cy;

      const cp = Math.cos(this.cam.pitch);
      const sp = Math.sin(this.cam.pitch);
      const y2 = ry * cp - z1 * sp;
      const z2 = ry * sp + z1 * cp;

      const camDist = 2.35;
      const depth = camDist - z2;
      const baseScale = Math.min(this.w, this.h) * 1.18 * this.cam.zoom;
      const scale = baseScale / Math.max(0.55, depth);

      return {
        x: this.w * 0.5 + x1 * scale,
        y: this.h * 0.52 - y2 * scale,
        z: z2,
        scale
      };
    }

    // Alpha weighting: softly dim unselected parts when focusing a specific subsystem
    _partAlpha(partId) {
      if (this.activePart === 0) return 1.0;
      if (Array.isArray(partId)) {
        return partId.includes(this.activePart) ? 1.0 : 0.24;
      }
      return this.activePart === partId ? 1.0 : 0.24;
    }

    _isHighlighted(partId) {
      if (this.activePart === 0) return false;
      return Array.isArray(partId) ? partId.includes(this.activePart) : this.activePart === partId;
    }

    _addBox(queue, cx, cy, cz, sx, sy, sz, partId, colors) {
      const hx = sx / 2, hy = sy / 2, hz = sz / 2;
      const v = [
        [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
        [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
        [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
        [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz]
      ].map((p) => this._project(p[0], p[1], p[2]));

      const faces = [
        { idx: [4, 5, 6, 7], shade: colors.front }, // Front
        { idx: [1, 0, 3, 2], shade: colors.back },  // Back
        { idx: [0, 4, 7, 3], shade: colors.side },  // Left
        { idx: [5, 1, 2, 6], shade: colors.side },  // Right
        { idx: [3, 7, 6, 2], shade: colors.top },   // Top
        { idx: [0, 1, 5, 4], shade: colors.bottom } // Bottom
      ];

      const alpha = this._partAlpha(partId);
      const hi = this._isHighlighted(partId);

      faces.forEach((f) => {
        const pts = f.idx.map((i) => v[i]);
        // Back-face culling in screen space
        const cross = (pts[1].x - pts[0].x) * (pts[2].y - pts[0].y) - (pts[1].y - pts[0].y) * (pts[2].x - pts[0].x);
        if (cross >= 0) return;
        const depth = (pts[0].z + pts[1].z + pts[2].z + pts[3].z) * 0.25;
        queue.push({
          depth,
          draw: (ctx) => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            ctx.lineTo(pts[1].x, pts[1].y);
            ctx.lineTo(pts[2].x, pts[2].y);
            ctx.lineTo(pts[3].x, pts[3].y);
            ctx.closePath();
            ctx.fillStyle = f.shade;
            ctx.fill();
            ctx.strokeStyle = hi ? 'rgba(34, 211, 238, 0.72)' : (colors.stroke || 'rgba(148, 163, 184, 0.25)');
            ctx.lineWidth = hi ? 1.3 : 0.85;
            ctx.stroke();
            ctx.restore();
          }
        });
      });
    }

    _addCylinder(queue, cx, y0, y1, cz, radius, partId, style) {
      const segs = style.segs || 16;
      const topPts = [];
      const botPts = [];
      for (let i = 0; i < segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const dx = Math.cos(a) * radius;
        const dz = Math.sin(a) * radius;
        topPts.push(this._project(cx + dx, y1, cz + dz));
        botPts.push(this._project(cx + dx, y0, cz + dz));
      }

      const alpha = this._partAlpha(partId) * (style.opacity != null ? style.opacity : 1);
      const hi = this._isHighlighted(partId);

      // Cylinder side quads
      for (let i = 0; i < segs; i++) {
        const n = (i + 1) % segs;
        const p0 = botPts[i], p1 = botPts[n], p2 = topPts[n], p3 = topPts[i];
        const depth = (p0.z + p1.z + p2.z + p3.z) * 0.25;
        const light = 0.55 + 0.45 * Math.cos(((i / segs) * Math.PI * 2) - this.cam.yaw - 0.8);
        queue.push({
          depth,
          draw: (ctx) => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.lineTo(p3.x, p3.y);
            ctx.closePath();
            ctx.fillStyle = style.fillFn ? style.fillFn(light, hi) : style.fill;
            ctx.fill();
            if (style.stroke) {
              ctx.strokeStyle = hi ? 'rgba(34, 211, 238, 0.55)' : style.stroke;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
            ctx.restore();
          }
        });
      }

      // Top & bottom caps
      const drawCap = (pts, capColor) => {
        const avgZ = pts.reduce((acc, p) => acc + p.z, 0) / pts.length;
        queue.push({
          depth: avgZ + 0.002,
          draw: (ctx) => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
            ctx.closePath();
            ctx.fillStyle = capColor;
            ctx.fill();
            ctx.strokeStyle = hi ? 'rgba(34, 211, 238, 0.8)' : (style.capStroke || 'rgba(148,163,184,0.3)');
            ctx.lineWidth = hi ? 1.2 : 0.8;
            ctx.stroke();
            ctx.restore();
          }
        });
      };

      drawCap(topPts, style.topColor || '#334155');
      drawCap(botPts, style.botColor || '#1e293b');
    }

    _addPipe(queue, points3D, partId, color, width) {
      const alpha = this._partAlpha(partId);
      const hi = this._isHighlighted(partId);
      for (let i = 0; i < points3D.length - 1; i++) {
        const a = this._project(points3D[i][0], points3D[i][1], points3D[i][2]);
        const b = this._project(points3D[i + 1][0], points3D[i + 1][1], points3D[i + 1][2]);
        const depth = (a.z + b.z) * 0.5;
        queue.push({
          depth,
          draw: (ctx) => {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = hi ? '#38e0f7' : color;
            ctx.lineWidth = Math.max(1.8, width * ((a.scale + b.scale) * 0.5) * 0.0024);
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.stroke();
            ctx.restore();
          }
        });
      }
    }

    _buildScene(queue) {
      // Subtle floor reference plane shadow
      const fPts = [
        this._project(-0.48, -0.45, -0.35),
        this._project(0.48, -0.45, -0.35),
        this._project(0.48, -0.45, 0.35),
        this._project(-0.48, -0.45, 0.35)
      ];
      queue.push({
        depth: -10,
        draw: (ctx) => {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(fPts[0].x, fPts[0].y);
          ctx.lineTo(fPts[1].x, fPts[1].y);
          ctx.lineTo(fPts[2].x, fPts[2].y);
          ctx.lineTo(fPts[3].x, fPts[3].y);
          ctx.closePath();
          ctx.fillStyle = 'rgba(2, 6, 14, 0.55)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }
      });

      // ======================================================================
      // PART 1: SS304 Structural Frame (80 x 55 x 80 cm) + 4 Locking Casters
      // ======================================================================
      const steelColors = {
        front: '#64748b', back: '#334155', side: '#475569', top: '#94a3b8', bottom: '#1e293b',
        stroke: 'rgba(203, 213, 225, 0.25)'
      };
      const t = 0.026; // 40mm scaled tube thickness
      const fx = 0.40, fy = 0.40, fz = 0.275;
      const shelfY = -0.05; // 35 cm from base floor (-0.40 + 0.35 = -0.05)

      // 4 Vertical corner columns (80 cm)
      [[-fx, -fz], [fx, -fz], [-fx, fz], [fx, fz]].forEach(([x, z]) => {
        this._addBox(queue, x, 0, z, t, fy * 2, t, 1, steelColors);
        // 5mm Caster mounting plate + locking swivel wheel underneath
        this._addBox(queue, x, -fy - 0.008, z, 0.055, 0.01, 0.055, 1, steelColors);
        this._addCylinder(queue, x, -fy - 0.055, -fy - 0.015, z, 0.022, 1, {
          segs: 10, fill: '#1e293b', topColor: '#334155', botColor: '#0f172a'
        });
      });

      // 4 Longitudinal side beams (80 cm: 2 base + 2 top)
      [[-fy, -fz], [-fy, fz], [fy, -fz], [fy, fz]].forEach(([y, z]) => {
        this._addBox(queue, 0, y, z, fx * 2, t, t, 1, steelColors);
      });

      // 4 Transverse end beams (55 cm: 2 base + 2 top)
      [[-fx, -fy], [fx, -fy], [-fx, fy], [fx, fy]].forEach(([x, y]) => {
        this._addBox(queue, x, y, 0, t, t, fz * 2, 1, steelColors);
      });

      // 2 Internal shelf cross-beams (55 cm at 35 cm shelf height) + middle divider
      this._addBox(queue, -fx, shelfY, 0, t, t, fz * 2, 1, steelColors);
      this._addBox(queue, 0.04, shelfY, 0, t * 0.85, t * 0.85, fz * 2, 1, steelColors);
      this._addBox(queue, -0.18, shelfY, fz, 0.44, t * 0.85, t * 0.85, 1, steelColors);
      this._addBox(queue, -0.18, shelfY, -fz, 0.44, t * 0.85, t * 0.85, 1, steelColors);
      // Right vertical divider strut supporting control panel
      this._addBox(queue, 0.08, 0, fz, t * 0.8, fy * 2, t * 0.8, 1, steelColors);
      this._addBox(queue, 0.08, 0, -fz, t * 0.8, fy * 2, t * 0.8, 1, steelColors);

      // ======================================================================
      // PART 2 & 3: Borosilicate Glass 3.3 Column (50 cm x 7.5 cm ID) + Raschig Bed
      // ======================================================================
      const colX = -0.14, colZ = 0.04;
      const colBot = -0.15, colTop = 0.35; // 50 cm height
      const colR = 0.046;

      // Bottom & Top Stainless Steel Flanges
      this._addCylinder(queue, colX, colBot - 0.022, colBot, colZ, colR * 1.45, 2, {
        segs: 16, fillFn: (l) => `rgb(${Math.round(70 + l * 65)}, ${Math.round(85 + l * 70)}, ${Math.round(105 + l * 75)})`,
        topColor: '#94a3b8', botColor: '#475569'
      });
      this._addCylinder(queue, colX, colTop, colTop + 0.022, colZ, colR * 1.45, 2, {
        segs: 16, fillFn: (l) => `rgb(${Math.round(70 + l * 65)}, ${Math.round(85 + l * 70)}, ${Math.round(105 + l * 75)})`,
        topColor: '#94a3b8', botColor: '#475569'
      });

      // 2 Stainless Clamps with 3mm EPDM Liners (at 30cm & 70cm elevations)
      [-0.10, 0.30].forEach((cy) => {
        this._addCylinder(queue, colX, cy - 0.012, cy + 0.012, colZ, colR * 1.24, 2, {
          segs: 14, fill: '#1e293b', topColor: '#334155', botColor: '#0f172a', capStroke: 'rgba(34,211,238,0.45)'
        });
      });

      // PART 3: 40 cm Glass Raschig-Ring Packing Bed inside column
      const bedAlpha = this._partAlpha(3);
      const bedHi = this._isHighlighted(3);
      this.raschigSeeds.forEach((r) => {
        const p = this._project(r.x, r.y, r.z);
        const rad = Math.max(2.6, p.scale * 0.0095);
        queue.push({
          depth: p.z,
          draw: (ctx) => {
            ctx.save();
            ctx.globalAlpha = bedAlpha * 0.9;
            ctx.beginPath();
            ctx.ellipse(p.x, p.y, rad, rad * (0.62 + r.tilt * 0.32), r.tilt * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = bedHi ? 'rgba(34, 211, 238, 0.32)' : 'rgba(148, 210, 224, 0.20)';
            ctx.fill();
            ctx.strokeStyle = bedHi ? 'rgba(56, 224, 247, 0.92)' : 'rgba(186, 230, 253, 0.55)';
            ctx.lineWidth = bedHi ? 1.4 : 1.0;
            ctx.stroke();
            ctx.restore();
          }
        });
      });

      // Animated Counter-Current Flow Particles inside Column
      if (this.showFlow) {
        const flowAlpha = this.activePart === 0 || this.activePart === 2 || this.activePart === 3 || this.activePart === 5 || this.activePart === 6 ? 1 : 0.25;
        // Rising CO2 gas bubbles (cyan)
        this.gasBubbles.forEach((b) => {
          const prog = (b.phase + this.t * b.speed) % 1;
          const y = colBot + 0.02 + prog * (colTop - colBot - 0.04);
          const x = colX + Math.cos(b.angle + prog * 4) * b.r;
          const z = colZ + Math.sin(b.angle + prog * 4) * b.r;
          const p = this._project(x, y, z);
          const radius = Math.max(1.5, (1 - prog * 0.42) * p.scale * 0.0055);
          queue.push({
            depth: p.z + 0.005,
            draw: (ctx) => {
              ctx.save();
              ctx.globalAlpha = flowAlpha * (0.85 - prog * 0.35);
              ctx.beginPath();
              ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
              ctx.fillStyle = '#22d3ee';
              ctx.fill();
              ctx.restore();
            }
          });
        });

        // Falling promoted solvent droplets (emerald)
        this.liquidDrops.forEach((d) => {
          const prog = (d.phase + this.t * d.speed) % 1;
          const y = colTop - 0.02 - prog * (colTop - colBot - 0.04);
          const x = colX + Math.cos(d.angle) * d.r;
          const z = colZ + Math.sin(d.angle) * d.r;
          const p = this._project(x, y, z);
          const radius = Math.max(1.4, p.scale * 0.0046);
          queue.push({
            depth: p.z + 0.006,
            draw: (ctx) => {
              ctx.save();
              ctx.globalAlpha = flowAlpha * 0.85;
              ctx.beginPath();
              ctx.ellipse(p.x, p.y, radius * 0.75, radius * 1.45, 0, 0, Math.PI * 2);
              ctx.fillStyle = '#10b981';
              ctx.fill();
              ctx.restore();
            }
          });
        });
      }

      // Outer Translucent Borosilicate 3.3 Glass Shell
      this._addCylinder(queue, colX, colBot, colTop, colZ, colR, 2, {
        segs: 18,
        opacity: 0.32,
        fillFn: (l, hi) => hi
          ? `rgba(56, 224, 247, ${0.18 + l * 0.24})`
          : `rgba(186, 230, 253, ${0.10 + l * 0.22})`,
        topColor: 'rgba(186, 230, 253, 0.28)',
        botColor: 'rgba(14, 116, 144, 0.28)',
        stroke: 'rgba(186, 230, 253, 0.22)'
      });

      // ======================================================================
      // PART 4: Tank-1 (Lean Solvent) & Tank-2 (Rich Solvent + Vertical Heater)
      // ======================================================================
      // Tank-1 (Lean Solvent, left mid-shelf)
      this._addCylinder(queue, -0.29, -0.04, 0.14, 0.06, 0.068, 4, {
        segs: 16,
        fillFn: (l) => `rgb(${Math.round(16 + l * 22)}, ${Math.round(78 + l * 55)}, ${Math.round(74 + l * 52)})`,
        topColor: '#2dd4bf',
        botColor: '#115e59',
        opacity: 0.88
      });
      this._addCylinder(queue, -0.29, 0.14, 0.175, 0.06, 0.028, 4, {
        segs: 12, fill: '#334155', topColor: '#64748b', botColor: '#1e293b'
      });

      // Tank-2 (Rich Solvent + 75-85C Vertical Rod Heater, right lower bay)
      this._addCylinder(queue, 0.24, -0.27, -0.02, 0.03, 0.085, 4, {
        segs: 16,
        fillFn: (l) => `rgba(${Math.round(24 + l * 28)}, ${Math.round(92 + l * 42)}, ${Math.round(112 + l * 50)}, 0.56)`,
        topColor: 'rgba(56, 189, 248, 0.5)',
        botColor: 'rgba(15, 23, 42, 0.7)'
      });
      // Vertical Rod Heater inside Tank-2 (warm glowing amber)
      this._addCylinder(queue, 0.24, -0.24, 0.02, 0.03, 0.015, 4, {
        segs: 10,
        fillFn: (l) => `rgb(${Math.round(215 + l * 40)}, ${Math.round(115 + l * 65)}, 22)`,
        topColor: '#fbbf24',
        botColor: '#b45309'
      });
      this._addCylinder(queue, 0.24, -0.02, 0.025, 0.03, 0.032, 4, {
        segs: 12, fill: '#334155', topColor: '#64748b', botColor: '#1e293b'
      });

      // ======================================================================
      // PART 5: Chemical-Resistant Centrifugal Pump + Solvent Piping + Top Nozzle
      // ======================================================================
      const pumpColors = {
        front: '#0f766e', back: '#134e4a', side: '#115e59', top: '#14b8a6', bottom: '#042f2e'
      };
      this._addBox(queue, -0.29, -0.31, 0.04, 0.14, 0.11, 0.11, 5, pumpColors);
      this._addCylinder(queue, -0.21, -0.35, -0.26, 0.04, 0.048, 5, {
        segs: 12, fill: '#0d9488', topColor: '#2dd4bf', botColor: '#115e59'
      });

      // Solvent Feed Pipe (Tank-1 -> Pump -> Top Spray Nozzle)
      this._addPipe(queue, [
        [-0.29, -0.04, 0.06], [-0.29, -0.26, 0.06],
        [-0.21, -0.31, 0.04], [-0.36, -0.31, 0.04],
        [-0.36, 0.37, 0.04], [-0.14, 0.37, 0.04], [-0.14, 0.34, 0.04]
      ], 5, '#10b981', 3.4);

      // Gravity Rich Solvent Return Pipe (Column Bottom -> Tank-2)
      this._addPipe(queue, [
        [-0.14, -0.17, 0.04], [-0.14, -0.27, 0.04],
        [0.06, -0.27, 0.04], [0.06, -0.02, 0.03], [0.21, -0.02, 0.03]
      ], 5, '#059669', 3.2);

      // ======================================================================
      // PART 6: Flue-Gas Blower + Moisture Traps + Gas Lines
      // ======================================================================
      const blowerColors = {
        front: '#0369a1', back: '#0c4a6e', side: '#075985', top: '#0284c7', bottom: '#082f49'
      };
      this._addBox(queue, -0.30, 0.16, -0.13, 0.13, 0.11, 0.12, 6, blowerColors);
      // Inlet Moisture Trap (top left)
      this._addCylinder(queue, -0.26, 0.31, 0.39, -0.04, 0.024, 6, {
        segs: 12, fill: 'rgba(56, 189, 248, 0.45)', topColor: '#38bdf8', botColor: '#0284c7'
      });
      // Outlet Moisture Trap (top center-right)
      this._addCylinder(queue, 0.02, 0.31, 0.39, 0.04, 0.024, 6, {
        segs: 12, fill: 'rgba(56, 189, 248, 0.45)', topColor: '#38bdf8', botColor: '#0284c7'
      });

      // Gas Inlet Path (Blower -> Inlet Trap -> Column Bottom)
      this._addPipe(queue, [
        [-0.30, 0.22, -0.13], [-0.26, 0.35, -0.04],
        [-0.22, 0.35, -0.04], [-0.22, -0.12, -0.04], [-0.14, -0.12, 0.04]
      ], 6, '#22d3ee', 3.2);

      // Clean Gas Outlet Path (Column Top -> Outlet Trap -> Vent)
      this._addPipe(queue, [
        [-0.14, 0.37, 0.04], [-0.02, 0.42, 0.04],
        [0.02, 0.39, 0.04], [0.02, 0.47, 0.04]
      ], 6, '#38bdf8', 3.2);

      // ======================================================================
      // PART 7: Dual Selective MH-Z19B CO2 Sensors + DS18B20 Temp Probe
      // ======================================================================
      const sensorColors = {
        front: '#06b6d4', back: '#155e75', side: '#0891b2', top: '#22d3ee', bottom: '#164e63'
      };
      // Inlet MH-Z19B
      this._addBox(queue, -0.19, 0.43, -0.02, 0.055, 0.036, 0.042, 7, sensorColors);
      // Outlet MH-Z19B
      this._addBox(queue, 0.02, 0.43, 0.04, 0.055, 0.036, 0.042, 7, sensorColors);
      // DS18B20 Temperature Probe (near column base & rich tank heater)
      this._addCylinder(queue, -0.06, -0.18, -0.12, 0.05, 0.011, 7, {
        segs: 8, fill: '#f59e0b', topColor: '#fbbf24', botColor: '#b45309'
      });
      // Sensor signal cables routed cleanly to dry control box
      this._addPipe(queue, [
        [0.02, 0.43, 0.04], [0.22, 0.43, 0.08], [0.34, 0.35, 0.14]
      ], 7, '#f59e0b', 1.8);

      // ======================================================================
      // PART 8: Dry Electronics Control Box (ESP32 + Live OLED + E-Stop)
      // ======================================================================
      const boxColors = {
        front: '#1e293b', back: '#0f172a', side: '#172234', top: '#334155', bottom: '#0b1120',
        stroke: 'rgba(148, 163, 184, 0.38)'
      };
      this._addBox(queue, 0.34, 0.22, 0.15, 0.18, 0.25, 0.14, 8, boxColors);

      // Live OLED Screen on front face of control box
      const oledPts = [
        this._project(0.28, 0.24, 0.222),
        this._project(0.40, 0.24, 0.222),
        this._project(0.40, 0.31, 0.222),
        this._project(0.28, 0.31, 0.222)
      ];
      const boxAlpha = this._partAlpha(8);
      const boxHi = this._isHighlighted(8);
      queue.push({
        depth: (oledPts[0].z + oledPts[2].z) * 0.5 + 0.01,
        draw: (ctx) => {
          // Only draw OLED face when facing viewer
          const cross = (oledPts[1].x - oledPts[0].x) * (oledPts[2].y - oledPts[0].y) -
                        (oledPts[1].y - oledPts[0].y) * (oledPts[2].x - oledPts[0].x);
          if (cross >= 0) return;
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.beginPath();
          ctx.moveTo(oledPts[0].x, oledPts[0].y);
          ctx.lineTo(oledPts[1].x, oledPts[1].y);
          ctx.lineTo(oledPts[2].x, oledPts[2].y);
          ctx.lineTo(oledPts[3].x, oledPts[3].y);
          ctx.closePath();
          ctx.fillStyle = '#04121d';
          ctx.fill();
          ctx.strokeStyle = boxHi ? '#38e0f7' : '#22d3ee';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Subtle OLED telemetry bars
          const cx = (oledPts[0].x + oledPts[2].x) * 0.5;
          const cy = (oledPts[0].y + oledPts[2].y) * 0.5;
          const pw = Math.hypot(oledPts[1].x - oledPts[0].x, oledPts[1].y - oledPts[0].y);
          if (pw > 26) {
            ctx.fillStyle = '#22d3ee';
            ctx.font = `700 ${Math.max(7, Math.min(11, pw * 0.16))}px JetBrains Mono, monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('ESP32 OLED', cx, cy - pw * 0.1);
            ctx.fillStyle = '#10b981';
            ctx.fillText('CO2 LIVE', cx, cy + pw * 0.1);
          }
          ctx.restore();
        }
      });

      // Emergency Stop Button (red dot on panel front)
      const estop = this._project(0.37, 0.16, 0.223);
      queue.push({
        depth: estop.z + 0.012,
        draw: (ctx) => {
          ctx.save();
          ctx.globalAlpha = boxAlpha;
          ctx.beginPath();
          ctx.arc(estop.x, estop.y, Math.max(3, estop.scale * 0.012), 0, Math.PI * 2);
          ctx.fillStyle = '#ef4444';
          ctx.fill();
          ctx.strokeStyle = '#fef2f2';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }
      });
    }

    _updateHotspotPositions() {
      this.pins.forEach(({ hs, el }) => {
        const p = this._project(hs.x, hs.y, hs.z);
        el.style.left = `${p.x.toFixed(1)}px`;
        el.style.top = `${p.y.toFixed(1)}px`;
        const isFront = p.z > -0.35;
        el.style.opacity = hs.id === this.activePart ? '1' : (isFront ? '0.92' : '0.42');
      });
    }

    _loop() {
      this.t += 0.016;

      if (this.autoOrbit && !this.isDragging) {
        this.target.yaw += 0.0042;
      } else if (!this.isDragging) {
        this.target.yaw += this.velYaw;
        this.target.pitch = Math.max(-0.32, Math.min(0.82, this.target.pitch + this.velPitch));
        this.velYaw *= 0.90;
        this.velPitch *= 0.90;
      }

      // Smooth camera interpolation
      const k = 0.095;
      this.cam.yaw += (this.target.yaw - this.cam.yaw) * k;
      this.cam.pitch += (this.target.pitch - this.cam.pitch) * k;
      this.cam.zoom += (this.target.zoom - this.cam.zoom) * k;
      this.cam.tx += (this.target.tx - this.cam.tx) * k;
      this.cam.ty += (this.target.ty - this.cam.ty) * k;
      this.cam.tz += (this.target.tz - this.cam.tz) * k;

      // Clear canvas
      this.ctx.clearRect(0, 0, this.w, this.h);

      // Assemble and depth-sort 3D primitives (painter's algorithm)
      const queue = [];
      this._buildScene(queue);
      queue.sort((a, b) => a.depth - b.depth);
      for (let i = 0; i < queue.length; i++) {
        queue[i].draw(this.ctx);
      }

      this._updateHotspotPositions();
      this._rafId = requestAnimationFrame(() => this._loop());
    }
  }

  window.CarbonCapture3DViewer = CarbonCapture3DViewer;
})();
