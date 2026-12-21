import { onMounted, onUnmounted, watch, type Ref } from 'vue';
import type { BinaryRainOptions } from '@/assets/types/interfaces';

export interface ExtendedBinaryRainOptions extends BinaryRainOptions {
  svgIcons?: string[];
  svgChance?: number;
  svgSize?: number;
}

export function useBinaryRain(
  containerRef: Ref<HTMLElement | null>,
  options: ExtendedBinaryRainOptions = {},
) {
  const {
    color = '#22d3ee',
    bgColor = '2, 6, 23',
    trailAlpha = 0.08,
    fontSize = 16,
    speedMs = 45,
    density = 1,
    svgIcons = [],
    svgChance = 0.12,
    svgSize,
  } = options;

  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let intervalId: number | null = null;
  let resizeObserver: ResizeObserver | null = null;
  let drops: number[] = [];
  let loadedIcons: HTMLImageElement[] = [];
  let objectUrls: string[] = [];
  let lastWidth = 0;
  let lastHeight = 0;
  let step = Math.max(8, fontSize / Math.max(0.1, density));

  const chars = ['0', '1'] as const;
  const iconDrawSize = svgSize ?? Math.max(14, Math.round(fontSize * 1.15));

  const cleanupIcons = () => {
    for (const url of objectUrls) {
      URL.revokeObjectURL(url);
    }
    objectUrls = [];
    loadedIcons = [];
  };

  const preloadSvgIcons = (sources: string[]) => {
    cleanupIcons();

    for (const src of sources) {
      const trimmed = src.trim();
      if (!trimmed) continue;

      const img = new Image();
      img.decoding = 'async';

      if (trimmed.startsWith('<svg')) {
        const coloredSvg = trimmed.includes('currentColor')
          ? trimmed.replace(/currentColor/g, color)
          : trimmed;
        const blob = new Blob([coloredSvg], {
          type: 'image/svg+xml;charset=utf-8',
        });
        const url = URL.createObjectURL(blob);
        objectUrls.push(url);
        img.src = url;
      } else {
        img.src = trimmed;
      }

      img.onload = () => {
        loadedIcons.push(img);
      };
    }
  };

  const ensureCanvas = (container: HTMLElement) => {
    if (canvas) return;

    canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';

    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    container.style.overflow = 'hidden';
    container.prepend(canvas);
  };

  const setupCanvas = (container: HTMLElement) => {
    ensureCanvas(container);
    if (!canvas) return;

    const rect = container.getBoundingClientRect();
    const newWidth = Math.max(1, Math.floor(rect.width));
    const newHeight = Math.max(1, Math.floor(rect.height));

    if (
      newWidth === lastWidth &&
      newHeight === lastHeight &&
      drops.length > 0 &&
      canvas.width === newWidth &&
      canvas.height === newHeight
    ) {
      return;
    }

    let snapshot: HTMLCanvasElement | null = null;
    if (canvas.width > 0 && canvas.height > 0 && drops.length > 0) {
      snapshot = document.createElement('canvas');
      snapshot.width = canvas.width;
      snapshot.height = canvas.height;
      snapshot.getContext('2d')?.drawImage(canvas, 0, 0);
    }

    canvas.width = newWidth;
    canvas.height = newHeight;
    lastWidth = newWidth;
    lastHeight = newHeight;

    ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.fillStyle = `rgb(${bgColor})`;
      ctx.fillRect(0, 0, newWidth, newHeight);
      if (snapshot) {
        ctx.drawImage(snapshot, 0, 0);
      }
    }

    step = Math.max(8, fontSize / Math.max(0.1, density));
    const columns = Math.max(1, Math.floor(newWidth / step));
    const maxStartOffset = Math.max(1, Math.floor(newHeight / fontSize));

    if (drops.length === 0) {
      drops = Array.from(
        { length: columns },
        () => -Math.floor(Math.random() * maxStartOffset),
      );
    } else if (columns > drops.length) {
      const extraDrops = Array.from(
        { length: columns - drops.length },
        () => -Math.floor(Math.random() * maxStartOffset),
      );
      drops.push(...extraDrops);
    } else if (columns < drops.length) {
      drops.length = columns;
    }
  };

  const drawFrame = () => {
    if (!canvas || !ctx) return;

    ctx.fillStyle = `rgba(${bgColor}, ${trailAlpha})`;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = color;
    ctx.font = `600 ${fontSize}px monospace`;

    const maxColumns = Math.min(drops.length, Math.floor(canvas.width / step));

    for (let i = 0; i < maxColumns; i++) {
      const currentDrop = drops[i];
      if (currentDrop === undefined) continue;

      const x = i * step;
      const y = currentDrop * fontSize;

      if (y > 0) {
        const canDrawSvg = loadedIcons.length > 0 && Math.random() < svgChance;

        if (canDrawSvg) {
          const iconIdx = Math.floor(Math.random() * loadedIcons.length);
          const iconImg = loadedIcons[iconIdx];
          if (iconImg && iconImg.complete && iconImg.naturalWidth > 0) {
            const centeredX = x + Math.max(0, (step - iconDrawSize) / 2);
            ctx.drawImage(
              iconImg,
              centeredX,
              y - iconDrawSize * 0.85,
              iconDrawSize,
              iconDrawSize,
            );
          }
        } else {
          const bitIndex = Math.floor(Math.random() * chars.length);
          const bit = chars[bitIndex] ?? '0';
          ctx.fillText(bit, x, y);
        }
      }

      if (y > canvas.height) {
        if (Math.random() > 0.975) {
          drops[i] = -Math.floor(Math.random() * 10);
        }
      } else {
        drops[i] = currentDrop + 1;
      }
    }
  };

  const start = (container: HTMLElement) => {
    stop();
    if (svgIcons.length > 0) {
      preloadSvgIcons(svgIcons);
    } else {
      cleanupIcons();
    }
    setupCanvas(container);

    resizeObserver = new ResizeObserver(() => {
      if (containerRef.value) {
        setupCanvas(containerRef.value);
      }
    });
    resizeObserver.observe(container);

    intervalId = window.setInterval(drawFrame, speedMs);
  };

  const stop = () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    if (resizeObserver) {
      resizeObserver.disconnect();
      resizeObserver = null;
    }
  };

  onMounted(() => {
    if (containerRef.value) {
      start(containerRef.value);
    }
  });

  watch(containerRef, (newEl) => {
    if (newEl) start(newEl);
    else stop();
  });

  onUnmounted(() => {
    stop();
    cleanupIcons();
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    canvas = null;
    ctx = null;
    drops = [];
    lastWidth = 0;
    lastHeight = 0;
  });

  return { start, stop };
}
