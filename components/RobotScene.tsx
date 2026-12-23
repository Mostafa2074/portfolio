"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

type Props = { reduce: boolean; hiRef: React.MutableRefObject<number> };

const R = 1.5; // ball radius

// put an object on the sphere surface at azimuth/elevation, facing outward
function place(o: THREE.Object3D, az: number, el: number, r: number) {
  o.position.set(r * Math.cos(el) * Math.sin(az), r * Math.sin(el), r * Math.cos(el) * Math.cos(az));
  o.rotation.order = "YXZ";
  o.rotation.set(-el, az, 0);
}

export default function RobotScene({ reduce, hiRef }: Props) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // no WebGL: leave the space empty
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0.3, 7.6);
    camera.lookAt(0, -0.1, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xb8c4d6, 1.1));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6f86ff, 1.8);
    rim.position.set(-4, 1.5, -3);
    scene.add(rim);

    // materials
    const shell = new THREE.MeshPhysicalMaterial({ color: 0xfbfcfd, roughness: 0.28, metalness: 0.04, clearcoat: 0.7, clearcoatRoughness: 0.2 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0x18202b, roughness: 0.1, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 });
    const grey = new THREE.MeshStandardMaterial({ color: 0xcbd2db, roughness: 0.45, metalness: 0.3 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x9db0ff });
    const yellow = new THREE.MeshBasicMaterial({ color: 0xffe45c });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffe45c, transparent: true });
    const cobalt = new THREE.MeshStandardMaterial({ color: 0x2740e8, emissive: 0x2740e8, emissiveIntensity: 0.8 });

    // ground shadow
    const sc = document.createElement("canvas");
    sc.width = sc.height = 128;
    const sctx = sc.getContext("2d");
    if (sctx) {
      const g = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
      g.addColorStop(0, "rgba(24,32,43,0.35)");
      g.addColorStop(1, "rgba(24,32,43,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 128, 128);
    }
    const shadowTex = new THREE.CanvasTexture(sc);
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.0;
    scene.add(shadow);

    const root = new THREE.Group();
    scene.add(root);
    const ball = new THREE.Group();
    root.add(ball);

    // the ball itself
    ball.add(new THREE.Mesh(new THREE.SphereGeometry(R, 64, 48), shell));

    // round glass visor on the front (a spherical cap sitting on the surface)
    const cap = new THREE.Mesh(new THREE.SphereGeometry(R + 0.012, 64, 32, 0, Math.PI * 2, 0, 0.8), glass);
    cap.rotation.x = Math.PI / 2; // +Y pole -> +Z (front)
    ball.add(cap);

    // side pods
    [-1, 1].forEach((s) => {
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.14, 32), grey);
      pod.rotation.z = Math.PI / 2;
      pod.position.x = s * (R + 0.03);
      ball.add(pod);
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.16, 24), cobalt);
      dot.rotation.z = Math.PI / 2;
      dot.position.x = s * (R + 0.06);
      ball.add(dot);
    });

    // beacon on top
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), yellow);
    beacon.position.y = R + 0.02;
    ball.add(beacon);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 40), ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = R + 0.03;
    ball.add(ring);

    // face: slides across the visor toward the pointer
    const face = new THREE.Group();
    ball.add(face);
    const openEyes = new THREE.Group();
    const happyEyes = new THREE.Group();
    happyEyes.visible = false;
    face.add(openEyes, happyEyes);
    const FR = R + 0.04;
    [-1, 1].forEach((s) => {
      const e = new THREE.Mesh(new RoundedBoxGeometry(0.3, 0.42, 0.04, 3, 0.1), eyeMat);
      place(e, s * 0.3, 0.1, FR);
      openEyes.add(e);
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 10, 24, Math.PI), eyeMat);
      place(arc, s * 0.3, 0.06, FR);
      happyEyes.add(arc);
    });
    const bars = [0, 1, 2, 3, 4].map((i) => {
      const b = new THREE.Mesh(new RoundedBoxGeometry(0.07, 0.12, 0.03, 2, 0.03), yellow);
      place(b, -0.16 + i * 0.08, -0.36, FR);
      face.add(b);
      return b;
    });

    // pointer tracking
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      target.x = clamp((e.clientX - (r.left + r.width / 2)) / (window.innerWidth * 0.5));
      target.y = clamp((e.clientY - (r.top + r.height / 2)) / (window.innerHeight * 0.5));
    };
    if (!reduce) window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduce) renderer.render(scene, camera);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    let raf = 0;
    let last = performance.now();
    let nextBlink = last + 2200;
    let blinkUntil = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const t = now / 1000;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const k = 1 - Math.exp(-dt * 7);
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;

      const since = (now - hiRef.current) / 1000;
      const hi = since >= 0 && since < 2.8;

      // float + happy bounce
      const bounce = hi ? Math.abs(Math.sin(since * 8)) * 0.3 * (1 - since / 2.8) : 0;
      const bob = Math.sin(t * 1.6) * 0.1;
      root.position.y = bob + bounce;
      const s = 1 - (bob + bounce) * 0.12;
      shadow.scale.setScalar(s);
      shadowMat.opacity = 1 - (bob + bounce) * 0.5;

      // the whole ball turns toward the pointer; the face slides further
      ball.rotation.y = cur.x * 0.3;
      ball.rotation.x = cur.y * 0.18;
      ball.rotation.z = -cur.x * 0.08 + (hi ? Math.sin(since * 12) * 0.1 : 0);
      face.rotation.y = cur.x * 0.4;
      face.rotation.x = cur.y * 0.25;

      openEyes.visible = !hi;
      happyEyes.visible = hi;
      if (now > nextBlink) {
        blinkUntil = now + 170;
        nextBlink = now + 2600 + Math.random() * 2400;
      }
      openEyes.children.forEach((c) => (c.scale.y = now < blinkUntil ? 0.08 : 1));

      bars.forEach((b, i) => {
        b.scale.y = hi ? 0.8 + 1.1 * Math.abs(Math.sin(t * 14 + i)) : 0.7 + 0.35 * Math.sin(t * 2.4 + i * 0.7);
      });

      const p = (t % 2) / 2;
      ring.scale.setScalar(1 + p * 2.4);
      ringMat.opacity = 1 - p;
      cobalt.emissiveIntensity = 0.5 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3));

      renderer.render(scene, camera);
    };

    const start = () => {
      if (reduce || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(el);
    if (reduce) renderer.render(scene, camera);
    else start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
      });
      [shell, glass, grey, eyeMat, yellow, ringMat, cobalt, shadowMat, shadowTex].forEach((m) => m.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduce, hiRef]);

  return <div ref={mount} className="scene" />;
}
