import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Particle field ──────────────────────────────
    const particleCount = 2200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const cyanColor = new THREE.Color("#22d3ee");
    const indigoColor = new THREE.Color("#818cf8");

    for (let i = 0; i < particleCount; i++) {
      const r = 8;
      positions[i * 3 + 0] = (Math.random() - 0.5) * r * 2.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * r * 1.4;
      positions[i * 3 + 2] = (Math.random() - 0.5) * r;

      const mix = Math.random();
      const c = mix > 0.5 ? cyanColor : indigoColor;
      colors[i * 3 + 0] = c.r + (Math.random() - 0.5) * 0.3;
      colors[i * 3 + 1] = c.g + (Math.random() - 0.5) * 0.3;
      colors[i * 3 + 2] = c.b + (Math.random() - 0.5) * 0.3;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.025,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Glowing wireframe torus ─────────────────────
    const torusGeo = new THREE.TorusGeometry(1.6, 0.35, 14, 72);
    const torusMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#22d3ee"),
      wireframe: true,
      transparent: true,
      opacity: 0.13,
    });
    const torus = new THREE.Mesh(torusGeo, torusMat);
    torus.rotation.x = Math.PI / 4;
    // Shift torus to the right and slightly down so it doesn't sit on text
    torus.position.set(2.2, -0.3, -1.5);
    scene.add(torus);

    // ── Inner sphere ────────────────────────────────
    const sphereGeo = new THREE.SphereGeometry(0.75, 24, 24);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#818cf8"),
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    sphere.position.set(-2.4, 0.8, -2);
    scene.add(sphere);

    // ── Mouse parallax ──────────────────────────────
    let mouseX = 0;
    let mouseY = 0;
    const handleMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouse);

    // ── Resize ──────────────────────────────────────
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // ── Animation loop ──────────────────────────────
    let frame: number;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      torus.rotation.y = t * 0.18;
      torus.rotation.z = t * 0.07;
      sphere.rotation.y = -t * 0.22;
      sphere.rotation.x = t * 0.1;

      particles.rotation.y = t * 0.03;
      particles.rotation.x = t * 0.01;

      // Smooth mouse parallax
      scene.rotation.y += (mouseX * 0.25 - scene.rotation.y) * 0.04;
      scene.rotation.x += (-mouseY * 0.12 - scene.rotation.x) * 0.04;

      // Pulse opacity (subtle, stays below 0.2 so text stays readable)
      torusMat.opacity = 0.08 + Math.abs(Math.sin(t * 0.5)) * 0.08;
      sphereMat.opacity = 0.05 + Math.abs(Math.sin(t * 0.7)) * 0.05;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
