import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GroomingObjects3DProps {
  className?: string;
  interactive?: boolean;
}

export const GroomingObjects3D: React.FC<GroomingObjects3DProps> = ({
  className = '',
  interactive = true
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x5ab8ff, 1.5);
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x63d8b4, 1.2);
    dirLight2.position.set(-5, -5, 5);
    scene.add(dirLight2);

    const pointLight = new THREE.PointLight(0xff9e80, 1.5, 20);
    pointLight.position.set(0, 0, 8);
    scene.add(pointLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Scissors (Chrome / Blue Tint)
    const scissorMat = new THREE.MeshStandardMaterial({
      color: 0x5ab8ff,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xff9e80,
      roughness: 0.3
    });

    const bladeGeo = new THREE.BoxGeometry(0.2, 2.2, 0.08);
    const blade1 = new THREE.Mesh(bladeGeo, scissorMat);
    blade1.position.set(-0.2, 0.5, 0);
    blade1.rotation.z = -0.2;

    const blade2 = new THREE.Mesh(bladeGeo, scissorMat);
    blade2.position.set(0.2, 0.5, 0);
    blade2.rotation.z = 0.2;

    const ringGeo = new THREE.TorusGeometry(0.35, 0.08, 16, 32);
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.position.set(-0.5, -0.8, 0);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.position.set(0.5, -0.8, 0);

    const scissorsGroup = new THREE.Group();
    scissorsGroup.add(blade1, blade2, ring1, ring2);
    scissorsGroup.position.set(-3.5, 2, 0);
    scissorsGroup.scale.set(0.85, 0.85, 0.85);
    group.add(scissorsGroup);

    // 2. Shampoo Bottle (Mint Green & Soft White)
    const bottleMat = new THREE.MeshStandardMaterial({
      color: 0x63d8b4,
      roughness: 0.25,
      metalness: 0.1
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.1
    });

    const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.8, 2.2, 32), bottleMat);
    const bottleCap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.5, 32), capMat);
    bottleCap.position.y = 1.35;

    const shampooGroup = new THREE.Group();
    shampooGroup.add(bottleBody, bottleCap);
    shampooGroup.position.set(3.8, 1.8, -1);
    shampooGroup.scale.set(0.9, 0.9, 0.9);
    group.add(shampooGroup);

    // 3. Wooden Brush
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xd2a679,
      roughness: 0.5
    });
    const bristleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.8
    });

    const brushBack = new THREE.Mesh(new THREE.BoxGeometry(1.2, 2.0, 0.3), woodMat);
    const brushHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.5, 16), woodMat);
    brushHandle.position.y = -1.5;

    const bristlePad = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.8, 0.2), bristleMat);
    bristlePad.position.z = 0.2;

    const brushGroup = new THREE.Group();
    brushGroup.add(brushBack, brushHandle, bristlePad);
    brushGroup.position.set(-3.8, -2.2, 1);
    brushGroup.scale.set(0.8, 0.8, 0.8);
    group.add(brushGroup);

    // 4. Bone Toy (Warm Coral)
    const boneMat = new THREE.MeshStandardMaterial({
      color: 0xff9e80,
      roughness: 0.3
    });
    const centerBone = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.8, 16), boneMat);
    centerBone.rotation.z = Math.PI / 2;

    const sphere1 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), boneMat);
    sphere1.position.set(-0.9, 0.2, 0);
    const sphere2 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), boneMat);
    sphere2.position.set(-0.9, -0.2, 0);
    const sphere3 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), boneMat);
    sphere3.position.set(0.9, 0.2, 0);
    const sphere4 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 16), boneMat);
    sphere4.position.set(0.9, -0.2, 0);

    const boneGroup = new THREE.Group();
    boneGroup.add(centerBone, sphere1, sphere2, sphere3, sphere4);
    boneGroup.position.set(3.5, -2.0, 0.5);
    boneGroup.scale.set(0.8, 0.8, 0.8);
    group.add(boneGroup);

    // Mouse Parallax Interaction
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetX = x * 0.8;
      targetY = y * 0.8;
    };

    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Slow floating + rotation
      scissorsGroup.rotation.x = Math.sin(elapsedTime * 1.2) * 0.3;
      scissorsGroup.rotation.y = elapsedTime * 0.5;
      scissorsGroup.position.y = 2 + Math.sin(elapsedTime * 1.5) * 0.25;

      shampooGroup.rotation.y = elapsedTime * -0.4;
      shampooGroup.rotation.z = Math.cos(elapsedTime * 1.1) * 0.2;
      shampooGroup.position.y = 1.8 + Math.cos(elapsedTime * 1.3) * 0.25;

      brushGroup.rotation.z = Math.sin(elapsedTime * 0.8) * 0.4;
      brushGroup.rotation.y = elapsedTime * 0.6;
      brushGroup.position.y = -2.2 + Math.sin(elapsedTime * 1.4) * 0.2;

      boneGroup.rotation.y = elapsedTime * 0.7;
      boneGroup.rotation.x = Math.cos(elapsedTime * 1.0) * 0.3;
      boneGroup.position.y = -2.0 + Math.cos(elapsedTime * 1.6) * 0.2;

      // Group responds to mouse cursor
      group.rotation.y += (targetX - group.rotation.y) * 0.05;
      group.rotation.x += (targetY - group.rotation.x) * 0.05;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [interactive]);

  return <div ref={containerRef} className={`w-full h-full relative ${className}`} />;
};
