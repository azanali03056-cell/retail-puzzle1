'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

const MODEL_PATHS = [
  '/3d/perfume.glb', '/3d/sneaker.glb', '/3d/phone.glb', '/3d/watch.glb',
  '/3d/bag.glb', '/3d/headphones.glb', '/3d/kurta.glb', '/3d/skincare.glb',
];

function HeroLoading({ showText }: { showText: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="relative w-[120px] h-[120px] flex items-center justify-center">
        <span className="font-[family-name:var(--font-display)] font-semibold text-[96px] text-[#C8963A] leading-none select-none">
          RP
        </span>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#C8963A] animate-spin" />
      </div>
      {showText && (
        <p className="mt-4 font-[family-name:var(--font-heading)] font-medium text-[12px] text-[#6B5E4E] tracking-[0.1em] animate-pulse">
          Loading experience…
        </p>
      )}
    </div>
  );
}

function HeroContent() {
  return (
    <div className="flex flex-col justify-center items-center text-center md:items-start md:text-left h-full px-6 md:px-12 lg:px-16 py-12 md:py-0 w-full max-w-2xl mx-auto">
      <p className="font-[family-name:var(--font-heading)] font-semibold text-[11px] uppercase tracking-[0.2em] text-[#C8963A] mb-6">
        Pakistan&apos;s Premium Marketplace
      </p>

      <h1 className="font-[family-name:var(--font-display)] font-light leading-[1.0] tracking-[-0.02em] mb-6"
        style={{ fontSize: 'clamp(48px, 8vw, 96px)' }}
      >
        <span className="block text-[#0D0B08]">Every Piece.</span>
        <span className="block text-[#C8963A]">Premium.</span>
      </h1>

      <p className="font-[family-name:var(--font-body)] font-normal text-[18px] text-[#6B5E4E] max-w-[440px] leading-[1.65] mb-8 mx-auto md:mx-0">
        Discover fashion, electronics, beauty, and more — from verified sellers who care about quality as much as you do.
      </p>

      <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
        <Link href="/categories/fashion">
          <Button variant="primary" size="lg">Shop Now</Button>
        </Link>
        <Link href="/seller/signup">
          <Button variant="outline" size="lg">Start Selling</Button>
        </Link>
      </div>

      <p className="font-[family-name:var(--font-body)] font-normal text-[13px] text-[#6B5E4E]">
        10,000+ products <span className="text-[#C8963A]">·</span> Verified sellers <span className="text-[#C8963A]">·</span> Delivered across Pakistan
      </p>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-5">
        <span className="inline-flex items-center gap-1.5 bg-[#0D0B08]/5 border border-[#DDD4C4] rounded-full px-3 py-1.5 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-wider text-[#1A1510]">
          💵 Cash on Delivery
        </span>
        <span className="inline-flex items-center gap-1.5 bg-[#0D0B08]/5 border border-[#DDD4C4] rounded-full px-3 py-1.5 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-wider text-[#1A1510]">
          ✅ 100% Authentic
        </span>
        <span className="inline-flex items-center gap-1.5 bg-[#0D0B08]/5 border border-[#DDD4C4] rounded-full px-3 py-1.5 font-[family-name:var(--font-heading)] font-semibold text-[10px] uppercase tracking-wider text-[#1A1510]">
          🔄 7-Day Returns
        </span>
      </div>
    </div>
  );
}

export function Hero3D() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);
  const [showLoadingText, setShowLoadingText] = useState(false);
  const [useCanvas, setUseCanvas] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const cleanupRef = useRef<(() => void) | null>(null);

  // Gap 2 fix: window check inside useEffect only
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const isLowEnd = navigator.hardwareConcurrency < 4;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUseCanvas(!isMobile && !isLowEnd);
  }, []);

  // Show loading text after 500ms
  useEffect(() => {
    const timer = setTimeout(() => setShowLoadingText(true), 500);
    return () => clearTimeout(timer);
  }, []);

  const initThreeJS = useCallback(async () => {
    if (!canvasRef.current) return;

    try {
      const THREE = await import('three');
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      const { DRACOLoader } = await import('three/examples/jsm/loaders/DRACOLoader.js');
      const gsapModule = await import('gsap');
      const gsap = gsapModule.default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');

      // Gap 1 fix: register plugin before any ScrollTrigger usage
      gsap.registerPlugin(ScrollTrigger);

      const container = canvasRef.current;
      if (!container) return;

      const width = container.clientWidth;
      const height = container.clientHeight;

      // Scene setup
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 5;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);

      // Lighting — pure white to show real GLB colors
      const ambient = new THREE.AmbientLight(0xffffff, 0.9);
      scene.add(ambient);
      const directional1 = new THREE.DirectionalLight(0xffffff, 1.4);
      directional1.position.set(5, 8, 3);
      scene.add(directional1);
      const directional2 = new THREE.DirectionalLight(0xffffff, 0.6);
      directional2.position.set(-5, 2, -3);
      scene.add(directional2);
      const point = new THREE.PointLight(0xffffff, 0.5);
      point.position.set(0, 5, 5);
      scene.add(point);

      // Draco + GLTF Loader
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
      const gltfLoader = new GLTFLoader();
      gltfLoader.setDRACOLoader(dracoLoader);

      // Pick random model
      const modelIndex = Math.floor(Math.random() * MODEL_PATHS.length);
      const modelPath = MODEL_PATHS[modelIndex];

      // 8s timeout
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
        setLoading(false);
        setCanvasReady(false);
      }, 8000);

      gltfLoader.load(
        modelPath,
        (gltf) => {
          if (timedOut) return;
          clearTimeout(timeoutId);

          const model = gltf.scene;

          // Center and scale model
          const box = new THREE.Box3().setFromObject(model);
          const center = box.getCenter(new THREE.Vector3());
          const size = box.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z);
          const scale = 2.5 / maxDim;
          model.scale.setScalar(scale);
          model.position.sub(center.multiplyScalar(scale));

          scene.add(model);
          setLoading(false);
          setCanvasReady(true);

          // Mouse tracking
          const mouse = { x: 0, y: 0 };
          const handleMouseMove = (e: MouseEvent) => {
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
          };
          window.addEventListener('mousemove', handleMouseMove);

          // Check reduced motion preference
          const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

          // Animation loop
          const clock = new THREE.Clock();
          let frameId: number;

          const animate = () => {
            frameId = requestAnimationFrame(animate);
            const elapsed = clock.getElapsedTime();

            if (!prefersReducedMotion) {
              // Idle rotation
              model.rotation.y += 0.008;
              model.rotation.y += Math.sin(Date.now() * 0.001) * 0.002;
              // Y oscillation
              model.position.y = Math.sin(elapsed * 0.5) * 0.05;
              // Cursor reaction (lerp, max ±15 degrees)
              const targetRotX = mouse.y * 0.26; // ~15 degrees
              const targetRotZ = mouse.x * 0.26;
              model.rotation.x += (targetRotX - model.rotation.x) * 0.05;
              model.rotation.z += (targetRotZ - model.rotation.z) * 0.05;
            }

            renderer.render(scene, camera);
          };
          animate();

          // GSAP ScrollTrigger
          if (heroRef.current && !prefersReducedMotion) {
            gsap.to(camera.position, {
              z: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5,
              },
            });
            gsap.to(model.scale, {
              x: scale * 1.3,
              y: scale * 1.3,
              z: scale * 1.3,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5,
              },
            });
          }

          // Resize handler
          const handleResize = () => {
            if (!container) return;
            const w = container.clientWidth;
            const h = container.clientHeight;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h);
          };
          window.addEventListener('resize', handleResize);

          // Cleanup
          cleanupRef.current = () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            ScrollTrigger.getAll().forEach((t) => t.kill());
            renderer.dispose();
            dracoLoader.dispose();
            if (container.contains(renderer.domElement)) {
              container.removeChild(renderer.domElement);
            }
          };
        },
        undefined,
        () => {
          // Error loading model
          clearTimeout(timeoutId);
          setLoading(false);
          setCanvasReady(false);
        }
      );
    } catch {
      setLoading(false);
      setCanvasReady(false);
    }
  }, []);

  useEffect(() => {
    if (useCanvas) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      initThreeJS();
    } else {
      setLoading(false);
    }
    return () => {
      cleanupRef.current?.();
    };
  }, [useCanvas, initThreeJS]);

  return (
    <section ref={heroRef} className="relative min-h-screen bg-[#F8F4EE] flex justify-center">
      <div className="flex flex-col md:flex-row w-full max-w-[1440px] mx-auto relative">
        {/* Left: Hero Content */}
        <div className="w-full md:w-[40%] flex items-center z-10 pt-[104px] md:pt-0">
          <HeroContent />
        </div>

        {/* Right: 3D Canvas or Fallback */}
        <div className="relative w-full md:w-[60%] min-h-[50vh] md:min-h-screen flex items-center justify-center overflow-hidden">
        {useCanvas ? (
          <>
            {loading && <HeroLoading showText={showLoadingText} />}
            <div
              ref={canvasRef}
              className={`absolute inset-0 transition-opacity duration-700 ${canvasReady ? 'opacity-100' : 'opacity-0'}`}
            />
          </>
        ) : (
          /* Mobile / Low-end fallback: gradient */
          <div className="absolute inset-0 bg-gradient-to-br from-[#EFE9DE] via-[#F8F4EE] to-[#FDF5E6] flex items-center justify-center">
            <div className="text-center">
              <span className="font-[family-name:var(--font-display)] font-semibold text-[120px] text-[#C8963A]/10 leading-none select-none">
                RP
              </span>
            </div>
          </div>
        )}
      </div>
      </div>
    </section>
  );
}
