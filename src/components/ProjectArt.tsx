import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import type { Project } from "@/lib/data";

/**
 * Procedural studio softbox environment map (PMREM) so dark anodized metal,
 * brushed titanium, gold pins, and refractive glass have crisp studio reflections
 * with zero external HDR downloads.
 */
function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x090b08);

  const panel = (
    color: number,
    w: number,
    h: number,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0]
  ) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    envScene.add(mesh);
  };

  // Overhead studio softbox
  panel(0xffffff, 18, 9, [0, 11, -3], [Math.PI / 2, 0, 0]);
  // Left ivory rim strip
  panel(0xf2f0e9, 12, 4, [-12, 3, 4], [0, Math.PI / 2, 0]);
  // Right Acid Lime signature rim strip
  panel(0xa8f05a, 14, 3.5, [12, 1.5, 2], [0, -Math.PI / 2, 0]);
  // Subtle lower Acid Lime bounce
  panel(0x6da632, 10, 10, [0, -9, 2], [-Math.PI / 2, 0, 0]);

  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt;
}

/**
 * Crisp high-DPI badge texture for floating 3D source tiles (GHARBAL).
 */
function createSourceBadgeTexture(label: string, accentGlyph: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 176;
  const ctx = c.getContext("2d")!;

  // Matte obsidian card surface
  ctx.fillStyle = "#121510";
  ctx.fillRect(0, 0, 256, 176);

  // Subtle top highlight sheen
  const grad = ctx.createLinearGradient(0, 0, 0, 176);
  grad.addColorStop(0, "rgba(255,255,255,0.12)");
  grad.addColorStop(0.35, "rgba(255,255,255,0)");
  grad.addColorStop(1, "rgba(168,240,90,0.08)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 176);

  // Crisp inner border
  ctx.strokeStyle = "rgba(168,240,90,0.55)";
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 240, 160);

  // Top-left status dot
  ctx.fillStyle = "#a8f05a";
  ctx.beginPath();
  ctx.arc(32, 34, 6, 0, Math.PI * 2);
  ctx.fill();

  // Accent glyph
  ctx.fillStyle = "#a8f05a";
  ctx.font = "700 32px 'Space Mono', ui-monospace, monospace";
  ctx.textAlign = "right";
  ctx.fillText(accentGlyph, 226, 44);

  // Primary format label
  ctx.fillStyle = "#f2f0e9";
  ctx.font = "800 58px 'Space Grotesk', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 128, 128);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  GHARBAL — True 3D Data Refinement & Database Core (Three.js)       */
/* ------------------------------------------------------------------ */
function GharbalArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const renderer = new THREE.WebGLRenderer({
      canvas: cv,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 150);
    camera.position.set(0, 2.2, 16.2);
    camera.lookAt(0, 0.35, 0);

    // Studio 3-point lighting
    scene.add(new THREE.HemisphereLight(0xf6f8f2, 0x10140c, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(7, 12, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xa8f05a, 1.15);
    rim.position.set(-9, 4, -7);
    scene.add(rim);
    const coreLight = new THREE.PointLight(0xa8f05a, 8, 12, 2);
    coreLight.position.set(0, 1.2, 0);
    scene.add(coreLight);

    const root = new THREE.Group();
    root.position.set(0, -0.35, 0);
    scene.add(root);

    const stdMat = (c: number, r: number, m: number, e?: number, ei = 1) => {
      const mat = new THREE.MeshStandardMaterial({
        color: c,
        roughness: r,
        metalness: m,
        envMapIntensity: 1.25,
      });
      if (e !== undefined) {
        mat.emissive = new THREE.Color(e);
        mat.emissiveIntensity = ei;
      }
      return mat;
    };

    const obsidianMetal = stdMat(0x161914, 0.24, 0.88);
    const titaniumRim = stdMat(0x4a5246, 0.18, 0.96);
    const darkRecess = stdMat(0x090b08, 0.5, 0.4);
    const ivoryAccent = stdMat(0xf2f0e9, 0.2, 0.45);
    const limeGlow = stdMat(0xa8f05a, 0.2, 0.1, 0xa8f05a, 1.5);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff7c4,
      roughness: 0.08,
      metalness: 0.05,
      transmission: 0.72,
      transparent: true,
      opacity: 0.55,
      thickness: 0.5,
      ior: 1.45,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    });

    // ===== 1. Three-Tier Anodized Obsidian Database Core =====
    const coreGroup = new THREE.Group();
    coreGroup.position.y = -1.25;
    root.add(coreGroup);

    const tierCount = 3;
    const tierRadius = 2.55;
    const tierH = 0.82;
    const tierGap = 0.28;
    const ledMeshes: THREE.Mesh[] = [];

    for (let t = 0; t < tierCount; t++) {
      const y = (t - 1) * (tierH + tierGap);
      const tier = new THREE.Group();
      tier.position.y = y;
      coreGroup.add(tier);

      // Main chamfered obsidian platter
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(tierRadius, tierRadius * 1.01, tierH, 64),
        obsidianMetal
      );
      tier.add(body);

      // Top & bottom brushed titanium bevel rings
      const topRim = new THREE.Mesh(
        new THREE.TorusGeometry(tierRadius - 0.02, 0.045, 14, 72),
        titaniumRim
      );
      topRim.rotation.x = Math.PI / 2;
      topRim.position.y = tierH / 2 - 0.01;
      tier.add(topRim);

      const botRim = new THREE.Mesh(
        new THREE.TorusGeometry(tierRadius, 0.035, 12, 72),
        titaniumRim
      );
      botRim.rotation.x = Math.PI / 2;
      botRim.position.y = -tierH / 2 + 0.01;
      tier.add(botRim);

      // Recessed telemetry band around cylinder mid-line
      const groove = new THREE.Mesh(
        new THREE.CylinderGeometry(tierRadius + 0.008, tierRadius + 0.008, 0.14, 64, 1, true),
        darkRecess
      );
      tier.add(groove);

      // Glowing Acid Lime energy ring between tiers
      if (t < tierCount - 1) {
        const spacer = new THREE.Mesh(
          new THREE.CylinderGeometry(tierRadius * 0.86, tierRadius * 0.86, tierGap + 0.04, 48),
          darkRecess
        );
        spacer.position.y = tierH / 2 + tierGap / 2;
        tier.add(spacer);

        const energyRing = new THREE.Mesh(
          new THREE.TorusGeometry(tierRadius * 0.9, 0.032, 12, 72),
          limeGlow
        );
        energyRing.rotation.x = Math.PI / 2;
        energyRing.position.y = tierH / 2 + tierGap / 2;
        tier.add(energyRing);
      }

      // Front-arc LED indicator pips (clean, crisp)
      const pipCount = 7;
      for (let p = 0; p < pipCount; p++) {
        const ang = -0.68 + (p / (pipCount - 1)) * 1.36;
        const active = p < 4;
        const pip = new THREE.Mesh(
          new THREE.SphereGeometry(active ? 0.055 : 0.038, 12, 10),
          active
            ? stdMat(0xa8f05a, 0.2, 0, 0xa8f05a, 1.4)
            : stdMat(0x2d332a, 0.4, 0.5)
        );
        pip.position.set(
          Math.sin(ang) * (tierRadius + 0.03),
          0,
          Math.cos(ang) * (tierRadius + 0.03)
        );
        tier.add(pip);
        if (active) ledMeshes.push(pip);
      }
    }

    // Bottom pedestal bevel
    const basePedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(tierRadius * 0.92, tierRadius * 1.08, 0.18, 64),
      darkRecess
    );
    basePedestal.position.y = -(tierH + tierGap) - tierH / 2 - 0.08;
    coreGroup.add(basePedestal);

    // ===== 2. "GHARBAL" Precision Glass Filtration Sieve Rings (Top of Core) =====
    const sieveY = (tierH + tierGap) + tierH / 2 + 0.35;
    const sieveOuter = new THREE.Group();
    sieveOuter.position.y = sieveY;
    coreGroup.add(sieveOuter);

    const glassDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(tierRadius * 0.94, tierRadius * 0.94, 0.09, 64),
      glassMat
    );
    sieveOuter.add(glassDisc);

    // Outer laser-etched lime filtration ring + ticks
    const filterRingA = new THREE.Mesh(
      new THREE.TorusGeometry(tierRadius * 0.96, 0.036, 14, 72),
      limeGlow
    );
    filterRingA.rotation.x = Math.PI / 2;
    sieveOuter.add(filterRingA);

    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * Math.PI * 2;
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.03, 0.24),
        k % 3 === 0 ? limeGlow : ivoryAccent
      );
      tick.position.set(Math.sin(a) * (tierRadius * 0.78), 0.06, Math.cos(a) * (tierRadius * 0.78));
      tick.rotation.y = a;
      sieveOuter.add(tick);
    }

    // Counter-rotating inner sieve ring
    const sieveInner = new THREE.Group();
    sieveInner.position.y = sieveY + 0.26;
    coreGroup.add(sieveInner);

    const filterRingB = new THREE.Mesh(
      new THREE.TorusGeometry(tierRadius * 0.56, 0.028, 12, 64),
      ivoryAccent
    );
    filterRingB.rotation.x = Math.PI / 2;
    sieveInner.add(filterRingB);

    const filterRingC = new THREE.Mesh(
      new THREE.TorusGeometry(tierRadius * 0.3, 0.024, 12, 48),
      limeGlow
    );
    filterRingC.rotation.x = Math.PI / 2;
    sieveInner.add(filterRingC);

    // ===== 3. Five Floating Data-Source Badges (API, JSON, CSV, XLSX, SQL) =====
    const sources: Array<{
      label: string;
      glyph: string;
      pos: [number, number, number];
      target: [number, number, number];
    }> = [
      { label: "API", glyph: "⇄", pos: [-4.2, 2.75, -0.6], target: [-1.45, 0.85, -0.3] },
      { label: "JSON", glyph: "{}", pos: [-2.05, 3.65, -1.1], target: [-0.65, 0.85, -0.55] },
      { label: "CSV", glyph: "⊞", pos: [0.3, 3.95, -0.8], target: [0.1, 0.85, -0.35] },
      { label: "XLSX", glyph: "✕", pos: [2.55, 3.5, -0.5], target: [0.9, 0.85, -0.15] },
      { label: "SQL", glyph: "⛁", pos: [4.25, 2.45, 0.45], target: [1.5, 0.85, 0.25] },
    ];

    const badgeGroups: THREE.Group[] = [];
    const streams: Array<{
      curve: THREE.QuadraticBezierCurve3;
      t: number;
      speed: number;
      mesh: THREE.Mesh;
    }> = [];
    const createdTextures: THREE.CanvasTexture[] = [];

    sources.forEach((src, i) => {
      const tex = createSourceBadgeTexture(src.label, src.glyph);
      createdTextures.push(tex);

      const g = new THREE.Group();
      g.position.set(...src.pos);
      root.add(g);
      badgeGroups.push(g);

      // Sleek beveled dark housing
      const card = new THREE.Mesh(
        new THREE.BoxGeometry(1.55, 1.06, 0.14),
        obsidianMetal
      );
      g.add(card);

      // Front face with crisp high-DPI format label
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(1.48, 1.0),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      face.position.z = 0.075;
      g.add(face);

      // Thin Acid Lime rim accent along top edge
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(1.46, 0.032, 0.16),
        limeGlow
      );
      bar.position.y = 0.53;
      g.add(bar);

      // Slight inward tilt toward camera center
      g.rotation.y = -src.pos[0] * 0.065;
      g.rotation.x = 0.06;

      // Graceful fiber-optic conduit feeding into the sieve core
      const startPt = new THREE.Vector3(src.pos[0], src.pos[1] - 0.58, src.pos[2]);
      const endPt = new THREE.Vector3(...src.target);
      const midPt = new THREE.Vector3(
        (startPt.x + endPt.x) * 0.52,
        endPt.y + 1.25,
        (startPt.z + endPt.z) * 0.5 + 0.35
      );
      const curve = new THREE.QuadraticBezierCurve3(startPt, midPt, endPt);

      const conduit = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 48, 0.026, 8, false),
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? 0xa8f05a : 0xd8e8c8,
          transparent: true,
          opacity: 0.48,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      root.add(conduit);

      // Animated data beads streaming from source into the sieve
      for (let p = 0; p < 2; p++) {
        const isLime = (i + p) % 2 === 0;
        const bead = new THREE.Mesh(
          isLime
            ? new THREE.OctahedronGeometry(0.11, 0)
            : new THREE.SphereGeometry(0.095, 14, 12),
          new THREE.MeshBasicMaterial({ color: isLime ? 0xa8f05a : 0xf6f6f0 })
        );
        root.add(bead);
        streams.push({
          curve,
          t: (i * 0.19 + p * 0.5) % 1,
          speed: 0.24 + (i % 3) * 0.03,
          mesh: bead,
        });
      }
    });

    const updateSize = () => {
      const cw = cv.clientWidth || cv.offsetWidth || 600;
      const ch = cv.clientHeight || cv.offsetHeight || 440;
      renderer.setSize(cw, ch, false);
      camera.aspect = cw / ch;
      camera.position.z = cw / ch < 1 ? 20.5 : 16.2;
      camera.updateProjectionMatrix();
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(cv);

    let animId = 0;
    let inView = false;
    function loop(t: number) {
      if (!inView) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(loop);
      const s = t * 0.001;

      // Subtle architectural sway & counter-rotating filtration rings
      root.rotation.y = Math.sin(s * 0.42) * 0.14;
      sieveOuter.rotation.y = s * 0.32;
      sieveInner.rotation.y = -s * 0.55;

      // Gentle levitation on data-source tiles
      badgeGroups.forEach((bg, idx) => {
        bg.position.y = sources[idx].pos[1] + Math.sin(s * 1.35 + idx * 1.15) * 0.12;
      });

      // Flowing data packets
      streams.forEach((st) => {
        st.t = (st.t + st.speed * 0.016) % 1;
        st.mesh.position.copy(st.curve.getPoint(st.t));
        st.mesh.rotation.y = s * 2.4;
        st.mesh.rotation.x = s * 1.8;
        const pulse = 0.65 + 0.45 * Math.sin(st.t * Math.PI);
        st.mesh.scale.setScalar(pulse);
      });

      // Subtle heartbeat on core tier LEDs
      ledMeshes.forEach((led, idx) => {
        const mat = led.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.85 + 0.85 * Math.max(0, Math.sin(s * 2.8 - idx * 0.45));
      });

      renderer.render(scene, camera);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !animId) {
          animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(cv);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      io.disconnect();
      ro.disconnect();
      createdTextures.forEach((tx) => tx.dispose());
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="gaming-canvas"
      aria-label="3D Data Refinement Core — GHARBAL"
      style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  IoT365 — Studio-Grade 3D ESP32 IoT Ecosystem (Three.js)            */
/* ------------------------------------------------------------------ */
function CircuitArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const renderer = new THREE.WebGLRenderer({
      canvas: cv,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();
    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 200);
    const dist = 25.2;

    // Crisp 3-point studio lighting
    scene.add(new THREE.HemisphereLight(0xf6f8f2, 0x11180c, 0.72));
    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(7, 13, 9);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xa8f05a, 1.0);
    rim.position.set(-10, 6, -8);
    scene.add(rim);
    const hubGlow = new THREE.PointLight(0xa8f05a, 7, 14, 2);
    hubGlow.position.set(0, 1.5, 0);
    scene.add(hubGlow);

    const G = new THREE.Group();
    scene.add(G);

    const M = (c: number, r: number, m = 0, e?: number, ei = 1) => {
      const mat = new THREE.MeshStandardMaterial({
        color: c,
        roughness: r,
        metalness: m,
        envMapIntensity: 1.3,
      });
      if (e !== undefined) {
        mat.emissive = new THREE.Color(e);
        mat.emissiveIntensity = ei;
      }
      return mat;
    };

    function add(
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      parent: THREE.Object3D = G
    ) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    const obsidianChassis = M(0x161a14, 0.26, 0.78);
    const titaniumMat = M(0xc8d0c6, 0.18, 0.96);
    const ivorySatin = M(0xf2f0e9, 0.22, 0.25);
    const goldMat = M(0xe8c460, 0.2, 1);
    const limeEmit = M(0xa8f05a, 0.2, 0.1, 0xa8f05a, 1.45);

    // ===== 1. Precision ESP32-WROOM-32 Hardware Board =====
    const B = new THREE.Group();
    G.add(B);
    const rs = new THREE.Shape();
    const [w, h, rad] = [1.35, 2.55, 0.28];
    rs.moveTo(-w + rad, -h);
    rs.lineTo(w - rad, -h);
    rs.absarc(w - rad, -h + rad, rad, -Math.PI / 2, 0);
    rs.lineTo(w, h - rad);
    rs.absarc(w - rad, h - rad, rad, 0, Math.PI / 2);
    rs.lineTo(-w + rad, h);
    rs.absarc(-w + rad, h - rad, rad, Math.PI / 2, Math.PI);
    rs.lineTo(-w, -h + rad);
    rs.absarc(-w + rad, -h + rad, rad, Math.PI, Math.PI * 1.5);

    const pcb = new THREE.Mesh(
      new THREE.ExtrudeGeometry(rs, {
        depth: 0.15,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 3,
        curveSegments: 20,
      }),
      M(0x0b2415, 0.32, 0.28)
    );
    pcb.rotation.x = -Math.PI / 2;
    pcb.position.y = -0.075;
    B.add(pcb);

    // Gold-plated mounting holes
    [
      [-1.02, 2.2],
      [1.02, 2.2],
      [-1.02, -2.2],
      [1.02, -2.2],
    ].forEach((p) => {
      const ring = add(new THREE.TorusGeometry(0.11, 0.026, 10, 24), goldMat, p[0], 0.085, p[1], B);
      ring.rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.08, 0.08, 0.22, 16), M(0x050705, 0.8), p[0], 0.01, p[1], B);
    });

    // Illuminated Acid Lime PCB circuit traces
    const tm = new THREE.MeshBasicMaterial({ color: 0xa8f05a, transparent: true, opacity: 0.72 });
    [
      [-0.58, 0.92, 0.045, 1.32],
      [0.58, 0.92, 0.045, 1.32],
      [0, 1.82, 1.16, 0.045],
      [-0.32, 2.02, 0.045, 0.62],
      [0.32, 2.02, 0.045, 0.62],
    ].forEach((a) => add(new THREE.BoxGeometry(a[2], 0.014, a[3]), tm, a[0], 0.082, a[1], B));

    // Brushed aluminum RF shield
    add(new THREE.BoxGeometry(1.94, 0.24, 2.34), titaniumMat, 0, 0.19, 0.2, B);

    // High-DPI laser-etched silkscreen on RF shield
    const sc = document.createElement("canvas");
    sc.width = 512;
    sc.height = 640;
    const sx = sc.getContext("2d")!;
    const bgGrad = sx.createLinearGradient(0, 0, 512, 640);
    bgGrad.addColorStop(0, "#cfd6cc");
    bgGrad.addColorStop(0.5, "#9ea89b");
    bgGrad.addColorStop(1, "#7c8879");
    sx.fillStyle = bgGrad;
    sx.fillRect(0, 0, 512, 640);
    sx.strokeStyle = "#263322";
    sx.lineWidth = 4;
    sx.strokeRect(34, 34, 444, 572);
    sx.fillStyle = "#10160f";
    sx.font = "800 68px 'Space Grotesk', system-ui, Arial";
    sx.textAlign = "center";
    sx.fillText("ESP32", 256, 255);
    sx.font = "600 34px 'Space Mono', ui-monospace, monospace";
    sx.fillText("WROOM-32", 256, 316);
    sx.fillStyle = "#263c1e";
    sx.font = "600 25px 'Space Mono', ui-monospace, monospace";
    sx.fillText("IoT365 · WI-FI · BLE", 256, 382);
    // Subtle corner alignment tick
    sx.fillStyle = "#162412";
    sx.beginPath();
    sx.arc(76, 76, 12, 0, Math.PI * 2);
    sx.fill();

    const shieldTex = new THREE.CanvasTexture(sc);
    shieldTex.anisotropy = 4;
    const sp = new THREE.Mesh(
      new THREE.PlaneGeometry(1.86, 2.26),
      new THREE.MeshStandardMaterial({
        map: shieldTex,
        roughness: 0.22,
        metalness: 0.85,
        envMapIntensity: 1.4,
      })
    );
    sp.rotation.x = -Math.PI / 2;
    sp.position.set(0, 0.312, 0.2);
    B.add(sp);

    // PCB Wi-Fi meander antenna, metallic USB-C port, regulator IC, tactile switches & pin headers
    add(new THREE.BoxGeometry(1.94, 0.16, 1.02), M(0x0c0e0a, 0.45, 0.3), 0, 0.03, -1.96, B);
    for (let i = 0; i < 5; i++) {
      add(new THREE.BoxGeometry(1.44, 0.024, 0.075), goldMat, i % 2 ? 0.12 : -0.12, 0.118, -2.32 + i * 0.2, B);
    }
    // USB-C metal shroud + recessed port
    add(new THREE.BoxGeometry(0.98, 0.32, 0.72), titaniumMat, 0, 0.21, 2.38, B);
    add(new THREE.BoxGeometry(0.64, 0.13, 0.06), M(0x050706, 0.9), 0, 0.21, 2.74, B);
    // Silicon IC package
    add(new THREE.BoxGeometry(0.62, 0.14, 0.62), M(0x11130e, 0.35, 0.4), 0, 0.12, 1.62, B);
    // Tactile EN / BOOT switches
    [-0.9, 0.9].forEach((px) => {
      add(new THREE.BoxGeometry(0.32, 0.18, 0.32), M(0x22261e, 0.35, 0.5), px, 0.13, 2.02, B);
      add(new THREE.CylinderGeometry(0.095, 0.095, 0.24, 16), titaniumMat, px, 0.16, 2.02, B);
    });
    // Pulsing Acid Lime status LED
    const ledMesh = add(new THREE.SphereGeometry(0.075, 16, 12), limeEmit.clone(), 0.62, 0.13, 1.52, B);
    // Dual black plastic pin header rails + 38 gold pins
    [-1.18, 1.18].forEach((px) => {
      add(new THREE.BoxGeometry(0.22, 0.18, 4.55), M(0x0d0f0b, 0.5, 0.2), px, 0.1, -0.02, B);
    });
    for (let j = 0; j < 19; j++) {
      [-1.18, 1.18].forEach((px) =>
        add(new THREE.BoxGeometry(0.085, 0.38, 0.085), goldMat, px, 0.08, -2.18 + j * 0.24, B)
      );
    }
    B.position.set(0, -0.32, 0);

    // Clean expanding Wi-Fi signal rings
    const rings: THREE.Mesh[] = [];
    for (let k = 0; k < 3; k++) {
      const r = new THREE.Mesh(
        new THREE.RingGeometry(0.94, 1.0, 96),
        new THREE.MeshBasicMaterial({
          color: 0xa8f05a,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      r.rotation.x = -Math.PI / 2;
      r.position.set(0, 0.22, -2.45);
      (r as unknown as { userData: { o: number } }).userData.o = k / 3;
      G.add(r);
      rings.push(r);
    }

    // ===== 2. Sculpted Satin-Ceramic Ivory Cloud + Telemetry Ring =====
    const cloud = new THREE.Group();
    cloud.position.set(0, 6.75, 0);
    G.add(cloud);
    const cloudMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4f6f0,
      roughness: 0.22,
      metalness: 0.04,
      clearcoat: 0.75,
      clearcoatRoughness: 0.18,
      emissive: new THREE.Color(0x1c2b12),
      emissiveIntensity: 0.25,
      envMapIntensity: 1.35,
    });
    [
      [0, 0, 0, 1.28],
      [1.22, -0.2, 0.1, 0.92],
      [-1.22, -0.2, 0, 0.96],
      [0.56, 0.62, 0, 0.86],
      [-0.56, 0.56, 0.1, 0.82],
      [0, -0.35, 0.32, 1.02],
    ].forEach((a) => {
      const m = add(new THREE.SphereGeometry(a[3], 40, 28), cloudMat, a[0], a[1], a[2], cloud);
      m.scale.y = 0.88;
    });
    const cloudHaloRing = add(
      new THREE.TorusGeometry(1.78, 0.03, 12, 72),
      new THREE.MeshBasicMaterial({ color: 0xa8f05a, transparent: true, opacity: 0.55 }),
      0,
      -0.85,
      0,
      cloud
    );
    cloudHaloRing.rotation.x = Math.PI / 2;

    // ===== 3. Four Detailed IoT Hardware Modules (Replacing Raw Primitives) =====
    const sensorDefs: Array<{
      p: [number, number, number];
      kind: "env" | "dome" | "column" | "gateway";
    }> = [
      { p: [-7.4, 0, -4.4], kind: "env" },
      { p: [7.4, 0, -4.4], kind: "dome" },
      { p: [-7.4, 0, 4.9], kind: "column" },
      { p: [7.4, 0, 4.9], kind: "gateway" },
    ];
    const packets: Array<{ c: THREE.QuadraticBezierCurve3; t: number; s: number; r: boolean }> = [];
    const nodeGroups: THREE.Group[] = [];
    const nodeRings: THREE.Mesh[] = [];

    function tube(curve: THREE.QuadraticBezierCurve3, col: number, op = 0.55) {
      G.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 64, 0.038, 8, false),
          new THREE.MeshBasicMaterial({
            color: col,
            transparent: true,
            opacity: op,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      );
    }

    const hub = new THREE.Vector3(0, 0.32, 0);
    sensorDefs.forEach((nd, i) => {
      const g = new THREE.Group();
      g.position.set(nd.p[0], 0, nd.p[2]);
      G.add(g);
      nodeGroups.push(g);

      // Precision dark anodized dock base + glowing Acid Lime ring
      add(new THREE.CylinderGeometry(1.22, 1.38, 0.26, 48), obsidianChassis, 0, -1.2, 0, g);
      const rng = add(
        new THREE.TorusGeometry(1.25, 0.042, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0xa8f05a, transparent: true, opacity: 0.95 }),
        0,
        -1.05,
        0,
        g
      );
      rng.rotation.x = Math.PI / 2;
      nodeRings.push(rng);

      if (nd.kind === "env") {
        // Environment Sensor Module: dark obsidian housing + ivory top cap + vented slats + LED
        add(new THREE.BoxGeometry(1.42, 0.88, 1.42), obsidianChassis, 0, -0.58, 0, g);
        add(new THREE.BoxGeometry(1.36, 0.14, 1.36), ivorySatin, 0, -0.09, 0, g);
        for (let v = -1; v <= 1; v++) {
          add(new THREE.BoxGeometry(0.92, 0.06, 0.05), titaniumMat, 0, -0.52 + v * 0.18, 0.72, g);
        }
        add(new THREE.BoxGeometry(0.32, 0.07, 0.06), limeEmit, 0.42, -0.25, 0.72, g);
      } else if (nd.kind === "dome") {
        // Optical Motion Sensor: metallic bezel + translucent Acid Lime dome lens + inner emitter
        add(new THREE.CylinderGeometry(0.88, 0.96, 0.24, 36), obsidianChassis, 0, -0.94, 0, g);
        const bezel = add(new THREE.TorusGeometry(0.82, 0.05, 12, 48), titaniumMat, 0, -0.82, 0, g);
        bezel.rotation.x = Math.PI / 2;
        const domeMat = new THREE.MeshPhysicalMaterial({
          color: 0xa8f05a,
          emissive: new THREE.Color(0x6bb828),
          emissiveIntensity: 0.65,
          roughness: 0.1,
          metalness: 0.05,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.5,
        });
        add(new THREE.SphereGeometry(0.74, 36, 22, 0, Math.PI * 2, 0, Math.PI / 2), domeMat, 0, -0.82, 0, g);
        add(new THREE.SphereGeometry(0.22, 20, 16), ivorySatin, 0, -0.68, 0, g);
      } else if (nd.kind === "column") {
        // Smart Telemetry Cylinder: brushed ivory column + anodized end caps + glowing lime collar
        add(new THREE.CylinderGeometry(0.58, 0.62, 1.12, 40), ivorySatin, 0, -0.46, 0, g);
        add(new THREE.CylinderGeometry(0.64, 0.64, 0.18, 40), obsidianChassis, 0, 0.12, 0, g);
        const collar = add(new THREE.TorusGeometry(0.61, 0.048, 12, 48), limeEmit, 0, -0.06, 0, g);
        collar.rotation.x = Math.PI / 2;
        add(new THREE.CylinderGeometry(0.22, 0.22, 0.14, 24), titaniumMat, 0, 0.24, 0, g);
      } else {
        // Edge Gateway / Relay Unit: beveled dark chassis + metallic heatsink fins + antenna rod + lime strip
        add(new THREE.BoxGeometry(1.48, 0.78, 1.24), obsidianChassis, 0, -0.63, 0, g);
        for (let f = -2; f <= 2; f++) {
          add(new THREE.BoxGeometry(0.08, 0.12, 1.08), titaniumMat, f * 0.22, -0.19, 0, g);
        }
        add(new THREE.BoxGeometry(1.12, 0.08, 0.06), limeEmit, 0, -0.62, 0.63, g);
        // Vertical RF antenna
        add(new THREE.CylinderGeometry(0.045, 0.065, 1.25, 16), titaniumMat, 0.56, 0.28, -0.42, g);
        add(new THREE.SphereGeometry(0.085, 16, 12), limeEmit, 0.56, 0.92, -0.42, g);
      }

      // Fiber-optic conduit to central ESP32
      const a = new THREE.Vector3(nd.p[0], -0.25, nd.p[2]);
      const mid = new THREE.Vector3(nd.p[0] * 0.5, 2.35, nd.p[2] * 0.5);
      const cv2 = new THREE.QuadraticBezierCurve3(a, mid, hub);
      tube(cv2, i % 2 === 0 ? 0xa8f05a : 0xd4f6a4, 0.52);
      const out = i === 3;
      packets.push({ c: cv2, t: i * 0.2, s: 0.3, r: out });
      packets.push({ c: cv2, t: i * 0.2 + 0.5, s: 0.3, r: out });
    });

    // Dual-channel Board ↔ Cloud fiber uplinks
    const cp = new THREE.Vector3(0, 5.45, 0);
    [-0.52, 0.52].forEach((dx, idx) => {
      const cv3 = new THREE.QuadraticBezierCurve3(hub, new THREE.Vector3(dx * 3.1, 2.9, 0), cp);
      tube(cv3, idx ? 0xe0ffb2 : 0xa8f05a, 0.54);
      for (let q = 0; q < 3; q++) {
        packets.push({ c: cv3, t: q / 3 + idx * 0.15, s: 0.28, r: idx === 1 });
      }
    });

    // Crisp flowing data beads (ivory & Acid Lime, zero blurry halo sprites)
    const pktGroups = packets.map((_, i) => {
      const g = new THREE.Group();
      g.add(
        new THREE.Mesh(
          new THREE.SphereGeometry(0.18, 16, 12),
          new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xffffff : 0xa8f05a })
        )
      );
      G.add(g);
      return g;
    });

    // Static studio camera framing — no drag/spin
    G.rotation.x = 0.44;
    G.rotation.y = 0.58;
    camera.position.set(0, 0, dist);
    camera.lookAt(0, 0.85, 0);

    const initSize = () => {
      const cw = cv.clientWidth || cv.offsetWidth || 600;
      const ch = cv.clientHeight || cv.offsetHeight || 440;
      renderer.setSize(cw, ch, false);
      camera.aspect = cw / ch;
      camera.position.z = cw / ch < 1 ? 31 : dist;
      camera.updateProjectionMatrix();
    };
    initSize();

    const ro = new ResizeObserver(initSize);
    ro.observe(cv);

    let animId = 0;
    let inView = false;
    function loop(t: number) {
      if (!inView) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(loop);
      const s = t * 0.001;
      const on = Math.sin(s * 7) > 0 ? 1 : 0.25;
      (ledMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = on * 1.4;
      cloud.position.y = 6.75 + Math.sin(s * 1.1) * 0.22;
      cloudHaloRing.rotation.z = s * 0.5;
      rings.forEach((r) => {
        const p = (s * 0.5 + (r as unknown as { userData: { o: number } }).userData.o) % 1;
        r.scale.setScalar(0.4 + p * 4);
        (r.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - p) * (1 - p);
      });
      packets.forEach((pk, i) => {
        pk.t = (pk.t + pk.s * 0.016) % 1;
        pktGroups[i].position.copy(pk.c.getPoint(pk.r ? 1 - pk.t : pk.t));
        pktGroups[i].scale.setScalar(0.75 + 0.45 * Math.sin(pk.t * Math.PI));
      });
      nodeGroups.forEach((ng, i) => {
        ng.position.y = Math.sin(s * 1.4 + i * 1.3) * 0.12;
      });
      nodeRings.forEach((nr, i) => {
        (nr.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.45 * Math.sin(s * 2.2 + i);
      });
      renderer.render(scene, camera);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !animId) {
          animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(cv);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      io.disconnect();
      ro.disconnect();
      shieldTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="gaming-canvas"
      aria-label="3D IoT Ecosystem — IoT365"
      style={{ width: "100%", height: "100%", display: "block", pointerEvents: "none" }}
    />
  );
}


/* ------------------------------------------------------------------ */
/*  ZENITHGAMES — 3D Gamepad (Three.js)                                */
/* ------------------------------------------------------------------ */
function GamingArt() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;

    const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0x0e0f0d, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    const dist = 13;

    // Lights
    scene.add(new THREE.HemisphereLight(0xffffff, 0x222200, 0.85));
    const d1 = new THREE.DirectionalLight(0xffffff, 1.0);
    d1.position.set(4, 8, 6);
    scene.add(d1);
    const d2 = new THREE.DirectionalLight(0xa8f05a, 0.5);
    d2.position.set(-6, 3, -5);
    scene.add(d2);

    const M = (c: number, r: number, m = 0) =>
      new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
    const shell = M(0x22262e, 0.45, 0.08);
    const dark = M(0x0f1116, 0.6, 0.0);
    const grey = M(0x3e4552, 0.45, 0.12);
    const pad = M(0x282d36, 0.25, 0.15);

    const G = new THREE.Group();
    scene.add(G);

    // Body shape
    const s = new THREE.Shape();
    s.moveTo(-2, 1.3);
    s.bezierCurveTo(-1, 1.6, 1, 1.6, 2, 1.3);
    s.bezierCurveTo(3, 1.1, 3.6, -0.2, 3.5, -1.6);
    s.bezierCurveTo(3.4, -2.8, 2.2, -3, 1.9, -1.9);
    s.bezierCurveTo(1.6, -1, 0.8, -0.8, 0, -0.8);
    s.bezierCurveTo(-0.8, -0.8, -1.6, -1, -1.9, -1.9);
    s.bezierCurveTo(-2.2, -3, -3.4, -2.8, -3.5, -1.6);
    s.bezierCurveTo(-3.6, -0.2, -3, 1.1, -2, 1.3);

    const bg = new THREE.ExtrudeGeometry(s, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.35,
      bevelSize: 0.3,
      bevelSegments: 8,
      curveSegments: 48,
    });
    const body = new THREE.Mesh(bg, shell);
    body.rotation.x = -Math.PI / 2;
    body.position.y = -0.85;
    G.add(body);

    function add(
      geo: THREE.BufferGeometry,
      mat: THREE.Material,
      x: number,
      y: number,
      z: number,
      parent: THREE.Object3D = G
    ) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    // Touchpad
    add(new THREE.BoxGeometry(2.3, 0.08, 1.1), pad, 0, 0.03, -0.45);
    // Light bar — acid lime
    add(
      new THREE.BoxGeometry(2.4, 0.05, 0.07),
      new THREE.MeshStandardMaterial({
        color: 0xa8f05a,
        emissive: 0xa8f05a,
        emissiveIntensity: 1.8,
      }),
      0,
      0.03,
      -1.2
    );

    // Analog sticks
    function stick(x: number) {
      const g = new THREE.Group();
      g.position.set(x, 0, 0.8);
      G.add(g);
      add(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 40), dark, 0, 0.02, 0, g);
      add(new THREE.CylinderGeometry(0.2, 0.26, 0.4, 28), grey, 0, 0.22, 0, g);
      add(new THREE.CylinderGeometry(0.46, 0.4, 0.16, 40), grey, 0, 0.48, 0, g);
      const rim = add(new THREE.TorusGeometry(0.44, 0.05, 12, 40), dark, 0, 0.56, 0, g);
      rim.rotation.x = Math.PI / 2;
      add(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 32), dark, 0, 0.57, 0, g);
      return g;
    }
    const sL = stick(-1.15);
    const sR = stick(1.15);

    // D-pad
    const dp = new THREE.Group();
    dp.position.set(-2.35, 0, -0.15);
    G.add(dp);
    add(new THREE.CylinderGeometry(0.85, 0.85, 0.05, 40), dark, 0, 0.02, 0, dp);
    add(new THREE.BoxGeometry(1.35, 0.18, 0.45), grey, 0, 0.1, 0, dp);
    add(new THREE.BoxGeometry(0.45, 0.18, 1.35), grey, 0, 0.1, 0, dp);

    // Face buttons glyphs
    function glyph(type: string, col: string) {
      const c = document.createElement("canvas");
      c.width = c.height = 128;
      const x = c.getContext("2d")!;
      x.strokeStyle = col;
      x.lineWidth = 11;
      x.lineCap = "round";
      x.lineJoin = "round";
      x.beginPath();
      if (type === "o") {
        x.arc(64, 64, 30, 0, 7);
      }
      if (type === "x") {
        x.moveTo(36, 36);
        x.lineTo(92, 92);
        x.moveTo(92, 36);
        x.lineTo(36, 92);
      }
      if (type === "s") {
        x.rect(36, 36, 56, 56);
      }
      if (type === "t") {
        x.moveTo(64, 32);
        x.lineTo(96, 88);
        x.lineTo(32, 88);
        x.closePath();
      }
      x.stroke();
      const t = new THREE.CanvasTexture(c);
      return t;
    }

    const fb = new THREE.Group();
    fb.position.set(2.35, 0, -0.15);
    G.add(fb);
    (
      [
        ["t", 0, -0.62, "#a8f05a"],
        ["o", 0.62, 0, "#ff5b6b"],
        ["x", 0, 0.62, "#5aa2ff"],
        ["s", -0.62, 0, "#ff8fd0"],
      ] as const
    ).forEach(([type, bx, bz, col]) => {
      const g = new THREE.Group();
      g.position.set(bx, 0, bz);
      fb.add(g);
      add(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 36), M(0x242830, 0.3, 0.1), 0, 0.06, 0, g);
      const p = new THREE.Mesh(
        new THREE.CircleGeometry(0.2, 32),
        new THREE.MeshBasicMaterial({ map: glyph(type, col), transparent: true })
      );
      p.rotation.x = -Math.PI / 2;
      p.position.y = 0.145;
      g.add(p);
    });

    // Small center buttons
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), grey, -1.5, 0.02, -1.0);
    add(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 20), grey, 1.5, 0.02, -1.0);

    // Shoulders & triggers
    [-1, 1].forEach((k) => {
      const sh = add(new THREE.BoxGeometry(1.5, 0.35, 0.5), shell, k * 2.45, -0.12, -1.5);
      sh.rotation.z = -k * 0.12;
      sh.rotation.y = k * 0.18;
      const tr = add(new THREE.BoxGeometry(1.2, 0.4, 0.5), dark, k * 2.55, -0.45, -1.7);
      tr.rotation.y = k * 0.25;
      tr.rotation.x = 0.2;
    });

    // Fixed starting angle — no auto-rotation
    let rx = 0.85;
    let ry = 0.45;
    G.rotation.x = rx;
    G.rotation.y = ry;

    // Camera placement
    const updateCam = () => {
      const d = dist * (camera.aspect < 1 ? 1.5 : 1);
      camera.position.set(0, 0, d);
      camera.lookAt(0, 0, 0);
    };

    const updateSize = () => {
      const w = cv.clientWidth || cv.offsetWidth || 600;
      const h = cv.clientHeight || cv.offsetHeight || 440;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateCam();
    };
    updateSize();

    // Mouse drag interaction
    let down = false;
    let lx = 0;
    let ly = 0;

    const onDown = (e: PointerEvent) => {
      down = true;
      lx = e.clientX;
      ly = e.clientY;
      cv.setPointerCapture(e.pointerId);
      cv.style.cursor = "grabbing";
    };
    const onUp = () => {
      down = false;
      cv.style.cursor = "grab";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      ry += (e.clientX - lx) * 0.01;
      rx = Math.max(-0.2, Math.min(1.8, rx + (e.clientY - ly) * 0.01));
      lx = e.clientX;
      ly = e.clientY;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
    };

    cv.addEventListener("pointerdown", onDown);
    cv.addEventListener("pointerup", onUp);
    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("wheel", onWheel, { passive: false });

    const ro = new ResizeObserver(updateSize);
    ro.observe(cv);

    let animId: number = 0;
    let inView = false;
    function loop(t: number) {
      if (!inView) {
        animId = 0;
        return;
      }
      animId = requestAnimationFrame(loop);
      // Smoothly interpolate to target rotation (no auto-spin)
      G.rotation.y += (ry - G.rotation.y) * 0.12;
      G.rotation.x += (rx - G.rotation.x) * 0.12;

      updateCam();

      const w = Math.sin(t * 0.0015) * 0.08;
      sL.rotation.z = w;
      sL.rotation.x = w;
      sR.rotation.z = -w;
      sR.rotation.x = w;
      renderer.render(scene, camera);
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView && !animId) {
        animId = requestAnimationFrame(loop);
      }
    }, { threshold: 0.05 });
    io.observe(cv);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      io.disconnect();
      cv.removeEventListener("pointerdown", onDown);
      cv.removeEventListener("pointerup", onUp);
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("wheel", onWheel);
      ro.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="gaming-canvas"
      aria-label="3D Gamepad — ZENITHGAMES"
      style={{
        width: "100%",
        height: "100%",
        display: "block",
        cursor: "grab",
        touchAction: "none",
      }}
    />
  );
}

const ARTS: Record<Project["art"], React.ReactNode> = {
  gharbal: <GharbalArt />,
  circuit: <CircuitArt />,
  gaming: <GamingArt />,
};

export default function ProjectArt({ kind }: { kind: Project["art"]; title?: string }) {
  return ARTS[kind];
}
