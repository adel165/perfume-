import { useEffect, useRef } from 'react'

export function Cursor() {
  const mainRef = useRef<HTMLDivElement>(null!)
  const ringRef = useRef<HTMLDivElement>(null!)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mainRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      ringRef.current.style.transform = `translate(${e.clientX - 16}px, ${e.clientY - 16}px)`
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <>
      <div
        ref={mainRef}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference will-change-transform"
      />
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 border border-white/60 rounded-full pointer-events-none z-[9998] mix-blend-difference opacity-50 will-change-transform"
      />
    </>
  )
}
