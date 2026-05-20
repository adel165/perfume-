import { useRef, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Scene3D } from './components/Scene3D'
import { Sections } from './components/Sections'
import { Cursor } from './components/Cursor'
import { useProgress } from '@react-three/drei'
import * as THREE from 'three'

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null!)

  const { progress } = useProgress()
  const [loaded, setLoaded] = useState(false)
  const [displayPercent, setDisplayPercent] = useState(0)

  useEffect(() => {
    let animationFrame: number
    const updateProgress = () => {
      setDisplayPercent((prev) => {
        if (prev < progress) {
          const diff = progress - prev
          const step = Math.max(1, Math.min(diff * 0.12, 4))
          return Math.min(progress, prev + step)
        }
        return prev
      })
      animationFrame = requestAnimationFrame(updateProgress)
    }
    animationFrame = requestAnimationFrame(updateProgress)
    return () => cancelAnimationFrame(animationFrame)
  }, [progress])

  useEffect(() => {
    if (displayPercent >= 99.9) {
      const timer = setTimeout(() => {
        setLoaded(true)
      }, 750)
      return () => clearTimeout(timer)
    }
  }, [displayPercent])

  useEffect(() => {
    // Lenis is disabled to enable native browser CSS scroll-snapping page transitions
  }, [loaded])

  useEffect(() => {
    // Scroll handling is no longer required for the background since we want a static, pure black monochromatic aesthetic.
  }, [])

  return (
    <div className="relative w-full h-screen bg-[#050505] overflow-hidden">
      {/* 3D Canvas Background - Rendered ON TOP of HTML for Slam Dunk 3D Depth Effect */}
      <div className="fixed inset-0 z-30 pointer-events-none">
        <Canvas
          style={{ pointerEvents: 'none' }} /* CRITICAL: Forces touch events to pass through to scroll container */
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.4,
          }}
        >
          <Scene3D scrollContainerRef={scrollRef} />
        </Canvas>
      </div>

      {/* Scrollable Content Container with CSS scroll-snapping */}
      <div
        ref={scrollRef}
        className={`absolute inset-0 z-20 w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar transition-all duration-700 snap-y snap-mandatory scroll-smooth ${
          !loaded ? 'overflow-hidden pointer-events-none' : ''
        }`}
      >
        <Sections scrollRef={scrollRef} />
      </div>

      {/* Lagging Fluid Custom Cursor */}
      <Cursor />

      {/* Immersive Preloader Overlay */}
      {!loaded && (
        <div 
          className={`fixed inset-0 bg-[#050304] z-[9999] flex flex-col items-center justify-center transition-opacity duration-1000 ease-in-out ${
            displayPercent >= 99.9 ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {/* Deep elegant white/grey ambient radial backdrop glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.025)_0%,_transparent_70%)] filter blur-[120px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center select-none text-center">
            {/* Elite Brand Typography */}
            <h2 className="text-[1.8rem] md:text-[2.5rem] font-light tracking-[0.4em] text-white mb-2 uppercase font-serif animate-pulse">
              L'Ambre Rouge
            </h2>
            <p className="text-[0.65rem] md:text-[0.75rem] font-light tracking-[0.5em] text-white/40 uppercase mb-16 font-sans">
              Eau de Parfum Absolue
            </p>
 
            {/* Circular Ring Progress Tracker */}
            <div className="relative w-36 h-36 flex items-center justify-center">
              {/* Pulse white outer aura */}
              <div className="absolute inset-0 border border-white/10 rounded-full animate-ping scale-95 opacity-25" />
              
              {/* Silent inner white ring */}
              <div className="absolute inset-0 border border-white/15 rounded-full" />
              
              {/* Dynamic White Circle using stroke-dash */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="68"
                  className="stroke-white stroke-[1.5px] fill-transparent transition-all duration-300 ease-out"
                  strokeDasharray={2 * Math.PI * 68}
                  strokeDashoffset={2 * Math.PI * 68 * (1 - displayPercent / 100)}
                />
              </svg>
 
              {/* Exact Percentage digits */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-[2rem] font-extralight tracking-widest text-white font-serif leading-none">
                  {Math.round(displayPercent)}
                </span>
                <span className="text-[0.55rem] font-light tracking-[0.3em] text-white/30 uppercase mt-2 font-sans">
                  Percent
                </span>
              </div>
            </div>
            
            {/* Minimalist feedback details */}
            <div className="mt-16">
              <p className="text-[0.55rem] font-light tracking-[0.3em] text-white/30 uppercase animate-pulse font-sans">
                Procedural Soundscape & 3D Crucible Generating...
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}