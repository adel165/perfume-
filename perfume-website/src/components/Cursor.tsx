import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null!)
  const ringRef = useRef<HTMLDivElement>(null!)
  
  const mouse = useRef({ x: 0, y: 0 })
  const dotPos = useRef({ x: 0, y: 0 })
  const ringPos = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Hide native cursor completely
    document.body.style.cursor = 'none'

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    let reqId: number

    const update = () => {
      // Dynamic LERP speeds (Dot is snappy, Ring lags slightly behind with premium weight)
      // Speeding up dot LERP to 0.38 and ring LERP to 0.22 for instant, crisp responsiveness
      dotPos.current.x += (mouse.current.x - dotPos.current.x) * 0.38
      dotPos.current.y += (mouse.current.y - dotPos.current.y) * 0.38

      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.22
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.22

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x - 3}px, ${dotPos.current.y - 3}px, 0)`
      }
      if (ringRef.current) {
        // Center the ring based on its current expanded width dynamically
        const isHover = ringRef.current.classList.contains('cursor-hover-state')
        const isDrag = ringRef.current.classList.contains('cursor-drag-state')
        const offset = isDrag ? 32 : isHover ? 28 : 16
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - offset}px, ${ringPos.current.y - offset}px, 0)`
      }

      reqId = requestAnimationFrame(update)
    }

    reqId = requestAnimationFrame(update)

    // Expand cursor on hovering interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      // Check for 3D Canvas drag interactive zone
      if (
        target.tagName === 'CANVAS' || 
        target.closest('canvas') || 
        target.classList.contains('interactive-3d') ||
        (target.closest('.section-hero') && !target.closest('button') && !target.closest('a') && !target.closest('.nav-main'))
      ) {
        ringRef.current?.classList.add('cursor-drag-state')
        dotRef.current?.classList.add('dot-drag-state')
      } else if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') || 
        target.closest('a') ||
        target.closest('input') ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('interactive')
      ) {
        ringRef.current?.classList.add('cursor-hover-state')
        dotRef.current?.classList.add('dot-hover-state')
      }
    }

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return

      if (
        target.tagName === 'CANVAS' || 
        target.closest('canvas') || 
        target.classList.contains('interactive-3d') ||
        (target.closest('.section-hero') && !target.closest('button') && !target.closest('a') && !target.closest('.nav-main'))
      ) {
        ringRef.current?.classList.remove('cursor-drag-state')
        dotRef.current?.classList.remove('dot-drag-state')
      } else if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') || 
        target.closest('a') ||
        target.closest('input') ||
        target.classList.contains('cursor-pointer') ||
        target.classList.contains('interactive')
      ) {
        ringRef.current?.classList.remove('cursor-hover-state')
        dotRef.current?.classList.remove('dot-hover-state')
      }
    }

    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mouseout', handleMouseOut)
      cancelAnimationFrame(reqId)
    }
  }, [])

  return (
    <>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] will-change-transform cursor-dot"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full pointer-events-none z-[9998] will-change-transform cursor-ring flex items-center justify-center"
      >
        <span className="cursor-label text-[7px] tracking-[0.25em] font-sans font-semibold text-white opacity-0 transition-opacity duration-300 pointer-events-none select-none uppercase">
          Drag
        </span>
      </div>
    </>
  )
}

