import React, { useEffect, useRef, useState } from 'react';

interface ProtectedPortraitProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Renders a portrait on a non-interactive HTML canvas behind a transparent
 * shield overlay so visitors cannot right-click, drag, copy, or save the image.
 */
export const ProtectedPortrait: React.FC<ProtectedPortraitProps> = ({
  src,
  alt,
  className = ''
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const preventInteraction = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  useEffect(() => {
    let isCancelled = false;
    const img = new Image();
    img.decoding = 'async';

    const drawPortrait = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      const loadedImg = loadedImageRef.current;
      if (!container || !canvas || !loadedImg || !loadedImg.naturalWidth || !loadedImg.naturalHeight) {
        return;
      }

      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Compute object-cover crop with top bias so face/head remains centered
      const imgRatio = loadedImg.naturalWidth / loadedImg.naturalHeight;
      const boxRatio = width / height;

      let sx = 0;
      let sy = 0;
      let sWidth = loadedImg.naturalWidth;
      let sHeight = loadedImg.naturalHeight;

      if (imgRatio > boxRatio) {
        sWidth = loadedImg.naturalHeight * boxRatio;
        sx = (loadedImg.naturalWidth - sWidth) / 2;
      } else {
        sHeight = loadedImg.naturalWidth / boxRatio;
        sy = Math.max(0, (loadedImg.naturalHeight - sHeight) * 0.15);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(loadedImg, sx, sy, sWidth, sHeight, 0, 0, width, height);
    };

    img.onload = () => {
      if (isCancelled) return;
      loadedImageRef.current = img;
      setIsLoaded(true);
      drawPortrait();
    };

    img.src = src;

    const container = containerRef.current;
    let observer: ResizeObserver | null = null;
    if (container && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => {
        drawPortrait();
      });
      observer.observe(container);
    }

    return () => {
      isCancelled = true;
      if (observer) {
        observer.disconnect();
      }
    };
  }, [src]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      draggable={false}
      onContextMenu={preventInteraction}
      onDragStart={preventInteraction}
      onCopy={preventInteraction}
      onCut={preventInteraction}
      className={`protected-media relative overflow-hidden select-none ${className}`}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#0A1424] animate-pulse" aria-hidden="true" />
      )}

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        draggable={false}
        className="block w-full h-full pointer-events-none select-none"
      />

      {/* Transparent protective shield intercepts pointer, right-click, long-press, and drag events */}
      <div
        aria-hidden="true"
        draggable={false}
        onContextMenu={preventInteraction}
        onDragStart={preventInteraction}
        onCopy={preventInteraction}
        onCut={preventInteraction}
        className="absolute inset-0 z-20 bg-transparent select-none"
      />
    </div>
  );
};
