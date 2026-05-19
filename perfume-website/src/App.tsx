import { useRef, useCallback, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Scene3D } from './components/Scene3D'
import { Sections } from './components/Sections'
import { Cursor } from './components/Cursor'
import * as THREE from 'three'

export default function App() {
  const scrollRef = useRef<HTMLDivElement>(null!)
  const progressRef = useRef(0)

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const scrollable = el.scrollHeight - el.clientHeight
    if (scrollable <= 0) return
    progressRef.current = el.scrollTop / scrollable
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <div className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden">
      <div className="fixed inset-0 z-0">
        <Canvas
          camera={{ position: [0, 0.3, 5], fov: 45 }}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 0.4,
          }}
        >
          <Scene3D progressRef={progressRef} />
        </Canvas>
      </div>

      <div
        ref={scrollRef}
        className="fixed inset-0 z-10 overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth"
      >
        <Sections />
      </div>

      <Cursor />
    </div>
  )
}