import {
  watch,
  onMounted,
  onUnmounted,
  type ComputedRef,
  type Ref,
} from "vue";

export function useBlurShiftter(
  route: ComputedRef<string>,
  nav: Ref<HTMLElement | null>,
  blur: Ref<HTMLElement | null>
): void {
  let currentShift = 0;
  let targetShift = 0;
  let animationFrameId: number | null = null;
  let previousFrameTime: number | null = null;

  function moveBlur(shift: number): void {
    if (Math.abs(targetShift - shift) < 0.1) return;
    targetShift = shift;
    if (animationFrameId !== null) return;
    animationFrameId = window.requestAnimationFrame(animateBlur);
  }

  function animateBlur(timestamp: number): void {
    const blurElement: HTMLElement | null = blur.value;
    if (!blurElement) {
      animationFrameId = null;
      previousFrameTime = null;
      return;
    }

    const elapsed =
      previousFrameTime === null
        ? 16
        : Math.min(timestamp - previousFrameTime, 32);
    previousFrameTime = timestamp;
    const progress = 1 - Math.exp(-elapsed / 70);
    currentShift += (targetShift - currentShift) * progress;

    if (Math.abs(targetShift - currentShift) < 0.5) {
      currentShift = targetShift;
      blurElement.style.transform = `translateX(${currentShift}px)`;
      animationFrameId = null;
      previousFrameTime = null;
      return;
    }

    blurElement.style.transform = `translateX(${currentShift}px)`;
    animationFrameId = window.requestAnimationFrame(animateBlur);
  }

  function handleMouseMove(event: MouseEvent): void {
    const surface = nav.value;
    const blurElement = blur.value;
    if (!surface || !blurElement) return;

    const surfaceRect = surface.getBoundingClientRect();
    const blurDiv = blurElement.getBoundingClientRect();

    const isInside =
      event.clientX >= surfaceRect.left &&
      event.clientX <= surfaceRect.right &&
      event.clientY >= surfaceRect.top &&
      event.clientY <= surfaceRect.bottom;

    if (isInside) {
      const rawShift =
        event.clientX - surfaceRect.left - blurDiv.width / 2;
      const maxShift = Math.max(0, surfaceRect.width - blurDiv.width);
      const clampedShift = Math.min(Math.max(rawShift, 0), maxShift);

      moveBlur(clampedShift);
    } else {
      applyRouteShift(route.value);
    }
  }

  function applyRouteShift(currentRoute: string): void {
    const linkIndex =
      currentRoute === "/"
        ? 0
        : currentRoute === "/services"
          ? 1
          : currentRoute === "/projects"
            ? 2
            : -1;
    const surface = nav.value;
    const blurElement = blur.value;
    const link = surface?.querySelectorAll<HTMLAnchorElement>("a")[linkIndex];
    if (!surface || !blurElement || !link || linkIndex < 0) return;

    const surfaceRect = surface.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const linkWidth = `${linkRect.width}px`;
    if (blurElement.style.width !== linkWidth) {
      blurElement.style.width = linkWidth;
    }
    moveBlur(linkRect.left - surfaceRect.left);
  }

  watch(route, (newRoute) => {
    applyRouteShift(newRoute);
  });

  onMounted(() => {
    applyRouteShift(route.value);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
  });

  onUnmounted(() => {
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("resize", handleResize);
    if (animationFrameId !== null) {
      window.cancelAnimationFrame(animationFrameId);
    }
  });

  function handleResize(): void {
    applyRouteShift(route.value);
  }
}