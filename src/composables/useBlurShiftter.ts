import { watch, onMounted, onUnmounted, ref, type ComputedRef, type Ref } from "vue";

export function useBlurShiftter(
  route: ComputedRef<string>,
  nav: Ref<HTMLElement | null>,
  blur: Ref<HTMLElement | null>
): void {
  function moveBlur(shiftVal: string): void {
    const blurElement: HTMLElement | null = blur.value;
    if (!blurElement) return;
    blurElement.style.transform = `translateX(${shiftVal})`;
  }

  const x = ref<number>(0);
  const y = ref<number>(0);

  function handleMouseMove(event: MouseEvent): void {
    x.value = event.clientX;
    y.value = event.clientY;

    const surface = nav.value;
    const blurElement = blur.value;
    if (!surface || !blurElement) return;

    const squer = surface.getBoundingClientRect();
    const blurDiv = blurElement.getBoundingClientRect();

    const isInside =
      x.value >= squer.left &&
      x.value <= squer.right &&
      y.value >= squer.top &&
      y.value <= squer.bottom;

    if (isInside) {
      const rawShift = x.value - squer.left - 50;
      const minShift = 0;
      const maxShift = Math.max(0, squer.width - blurDiv.width);
      const clampedShift = Math.min(Math.max(rawShift, minShift), maxShift);

      moveBlur(`${clampedShift}px`);
    } else {
      applyRouteShift(route.value);
    }
  }

  function applyRouteShift(currentRoute: string): void {
    if (currentRoute === "/") {
      moveBlur("0");
    } else if (currentRoute === "/services") {
      moveBlur("90%");
    } else if (currentRoute === "/projects") {
      moveBlur("192%");
    }
  }

  watch(route, (newRoute) => {
    applyRouteShift(newRoute);
  });

  onMounted(() => {
    window.addEventListener("mousemove", handleMouseMove);
  });

  onUnmounted(() => {
    window.removeEventListener("mousemove", handleMouseMove);
  });
}