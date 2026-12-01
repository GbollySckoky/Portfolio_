import { useEffect, useRef } from 'react'

interface Branch {
  x: number
  y: number
  angle: number
  length: number
  depth: number
}

const SiteBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0

    const render = () => {
      window.cancelAnimationFrame(frame)
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return

      const scale = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)
      context.lineCap = 'round'

      const length = Math.min(width, height) * 0.24
      const branches: Branch[] = [
        { x: width * 0.23, y: 0, angle: 1.95, length, depth: 0 },
        { x: width * 0.64, y: 0, angle: 0.85, length, depth: 0 },
        { x: width, y: height * 0.12, angle: 2.55, length: length * 1.35, depth: 0 },
        { x: width, y: height * 0.58, angle: 3.75, length: length * 1.25, depth: 0 },
        { x: width * 0.83, y: height, angle: -1.85, length: length * 1.3, depth: 0 },
        { x: 0, y: height * 0.74, angle: -0.55, length, depth: 0 },
      ]

      const drawBranch = ({ x, y, angle, length, depth }: Branch) => {
        const bend = (Math.random() - 0.5) * 0.8
        const endX = x + Math.cos(angle + bend) * length
        const endY = y + Math.sin(angle + bend) * length
        const controlX = x + Math.cos(angle) * length * 0.65
        const controlY = y + Math.sin(angle) * length * 0.65

        context.strokeStyle = `rgba(192, 202, 219, ${0.23 - depth * 0.021})`
        context.lineWidth = Math.max(0.45, 1.6 - depth * 0.23)
        context.beginPath()
        context.moveTo(x, y)
        context.quadraticCurveTo(controlX, controlY, endX, endY)
        context.stroke()

        if (depth === 5) return

        branches.push(
          { x: endX, y: endY, angle: angle + bend - 0.28, length: length * 0.74, depth: depth + 1 },
          { x: endX, y: endY, angle: angle + bend + 0.46, length: length * 0.64, depth: depth + 1 },
          {
            x: (x + 2 * controlX + endX) / 4,
            y: (y + 2 * controlY + endY) / 4,
            angle: angle - 0.65,
            length: length * 0.48,
            depth: depth + 1,
          },
        )
      }

      let nextBranch = 0
      const draw = () => {
        const limit = reducedMotion.matches ? Infinity : nextBranch + 32
        while (nextBranch < branches.length && nextBranch < limit) {
          drawBranch(branches[nextBranch++])
        }
        if (nextBranch < branches.length) frame = window.requestAnimationFrame(draw)
      }
      draw()
    }

    render()
    window.addEventListener('resize', render)
    reducedMotion.addEventListener('change', render)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', render)
      reducedMotion.removeEventListener('change', render)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className='site-background pointer-events-none fixed inset-0 -z-10 h-full w-full'
    />
  )
}

export default SiteBackground
