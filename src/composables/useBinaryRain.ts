import { onMounted, onUnmounted, watch, type Ref } from 'vue'
import type { BinaryRainOptions } from "@/assets/types/interfaces"

export function useBinaryRain(
  containerRef: Ref<HTMLElement | null>,
  options: BinaryRainOptions = {}
) {
  const {
    color = '#22d3ee',
    bgColor = '2, 6, 23', // RGB for #020617
    trailAlpha = 0.08,
    fontSize = 16,
    speedMs = 45,
    density = 1,
  } = options

  let canvas: HTMLCanvasElement | null = null
  let ctx: CanvasRenderingContext2D | null = null
  let intervalId: number | null = null
  let resizeObserver: ResizeObserver | null = null
  let drops: number[] = []
  let step = Math.max(8, fontSize / Math.max(0.1, density))

  const chars = ['0', '1'] as const

  const ensureCanvas = (container: HTMLElement) => {
    if (canvas) return

    canvas = document.createElement('canvas')
    canvas.style.position = 'absolute'
    canvas.style.inset = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '0'

    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative'
    }
    container.style.overflow = 'hidden'
    container.prepend(canvas)
  }

const setupCanvas = (container: HTMLElement) => {
  ensureCanvas(container)
  if (!canvas) return

  const rect = container.getBoundingClientRect()
  const newWidth = Math.max(1, Math.floor(rect.width))
  const newHeight = Math.max(1, Math.floor(rect.height))

  if (canvas.width === newWidth && canvas.height === newHeight && drops.length > 0) {
    return
  }

  let snapshot: HTMLCanvasElement | null = null
  if (canvas.width > 0 && canvas.height > 0 && drops.length > 0) {
    snapshot = document.createElement('canvas')
    snapshot.width = canvas.width
    snapshot.height = canvas.height
    snapshot.getContext('2d')?.drawImage(canvas, 0, 0)
  }

  canvas.width = newWidth
  canvas.height = newHeight

  ctx = canvas.getContext('2d')

  if (ctx) {
    ctx.fillStyle = `rgb(${bgColor})`
    ctx.fillRect(0, 0, newWidth, newHeight)
    if (snapshot) {
      ctx.drawImage(snapshot, 0, 0)
    }
  }

  step = Math.max(8, fontSize / Math.max(0.1, density))
  const columns = Math.max(1, Math.floor(newWidth / step))
  const maxStartOffset = Math.max(1, Math.floor(newHeight / fontSize))

  if (drops.length === 0) {
    drops = Array.from({ length: columns }, () =>
      -Math.floor(Math.random() * maxStartOffset)
    )
  } else if (columns > drops.length) {
    const extraDrops = Array.from({ length: columns - drops.length }, () =>
      -Math.floor(Math.random() * maxStartOffset)
    )
    drops.push(...extraDrops)
  } else if (columns < drops.length) {
    drops.length = columns
  }
}

  const drawFrame = () => {
    if (!canvas || !ctx) return

    ctx.fillStyle = `rgba(${bgColor}, ${trailAlpha})`
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = color
    ctx.font = `600 ${fontSize}px monospace`

    const maxColumns = Math.min(drops.length, Math.floor(canvas.width / step))

    for (let i = 0; i < maxColumns; i++) {
      const currentDrop = drops[i]
      if (currentDrop === undefined) continue

      const bitIndex = Math.floor(Math.random() * chars.length)
      const bit = chars[bitIndex] ?? '0'
      const x = i * step
      const y = currentDrop * fontSize

      if (y > 0) {
        ctx.fillText(bit, x, y)
      }

      if (y > canvas.height) {
        if (Math.random() > 0.975) {
          drops[i] = 0
        }
      } else {
        drops[i] = currentDrop + 1
      }
    }
  }

  const start = (container: HTMLElement) => {
    stop()
    setupCanvas(container)

    resizeObserver = new ResizeObserver(() => setupCanvas(container))
    resizeObserver.observe(container)

    intervalId = window.setInterval(drawFrame, speedMs)
  }

  const stop = () => {
    if (intervalId !== null) {
      clearInterval(intervalId)
      intervalId = null
    }
    if (resizeObserver) {
      resizeObserver.disconnect()
      resizeObserver = null
    }
  }

  onMounted(() => {
    if (containerRef.value) {
      start(containerRef.value)
    }
  })

  watch(containerRef, (newEl) => {
    if (newEl) start(newEl)
    else stop()
  })

  onUnmounted(() => {
    stop()
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas)
    }
    canvas = null
    ctx = null
    drops = []
  })

  return { start, stop }
}