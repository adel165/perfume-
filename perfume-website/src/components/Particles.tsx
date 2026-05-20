import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Particles() {
  const goldPointsRef = useRef<THREE.Points>(null!)
  const crimsonPointsRef = useRef<THREE.Points>(null!)
  const count = 180 // 180 gold + 180 crimson = 360 total particles

  // 1. Programmatically generate a luxurious soft radial gold glow texture
  const circularGlowGold = useMemo(() => {
    if (typeof document === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')!
    
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)')
    gradient.addColorStop(0.2, 'rgba(255, 225, 130, 0.9)')
    gradient.addColorStop(0.5, 'rgba(212, 175, 55, 0.35)')
    gradient.addColorStop(1.0, 'rgba(212, 175, 55, 0.0)')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.minFilter = THREE.LinearFilter
    return texture
  }, [])

  // 2. Programmatically generate a luxurious soft radial crimson/red glow texture
  const circularGlowCrimson = useMemo(() => {
    if (typeof document === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')!
    
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1.0)')
    gradient.addColorStop(0.2, 'rgba(255, 90, 110, 0.95)')
    gradient.addColorStop(0.5, 'rgba(155, 28, 49, 0.4)')
    gradient.addColorStop(1.0, 'rgba(155, 28, 49, 0.0)')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.minFilter = THREE.LinearFilter
    return texture
  }, [])

  // 3. Generate random 3D position points in a luxurious volume for Gold
  const goldPositions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 1.2 + Math.random() * 5.0
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8.0
      pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r
    }
    return pos
  }, [count])

  // 4. Generate random 3D position points in a luxurious volume for Crimson
  const crimsonPositions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 1.0 + Math.random() * 4.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8.0
      pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r
    }
    return pos
  }, [count])

  // 5. Generate randomized size scaling
  const sizes = useMemo(() => {
    const siz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      siz[i] = 0.04 + Math.random() * 0.16
    }
    return siz
  }, [count])

  // 6. Slow, lazy, volumetric drifting movement on both Point Systems
  useFrame((state) => {
    const time = state.clock.elapsedTime
    
    // Slow rotational drift of Gold (Clockwise)
    if (goldPointsRef.current) {
      goldPointsRef.current.rotation.y = time * 0.006
      goldPointsRef.current.rotation.x = Math.sin(time * 0.03) * 0.01
      
      const geomAttrib = goldPointsRef.current.geometry.getAttribute('position')
      const arr = geomAttrib.array as Float32Array
      for (let i = 0; i < count; i++) {
        const idx = i * 3
        arr[idx + 1] += 0.0012 + Math.sin(time * 0.2 + i) * 0.0003
        if (arr[idx + 1] > 4.0) arr[idx + 1] = -4.0
        arr[idx] += Math.sin(time * 0.3 + i) * 0.0005
        arr[idx + 2] += Math.cos(time * 0.35 + i) * 0.0005
      }
      geomAttrib.needsUpdate = true
    }

    // Slow rotational drift of Crimson (Counter-Clockwise & slightly offset height drift)
    if (crimsonPointsRef.current) {
      crimsonPointsRef.current.rotation.y = -time * 0.008
      crimsonPointsRef.current.rotation.z = Math.cos(time * 0.03) * 0.012
      
      const geomAttrib = crimsonPointsRef.current.geometry.getAttribute('position')
      const arr = geomAttrib.array as Float32Array
      for (let i = 0; i < count; i++) {
        const idx = i * 3
        arr[idx + 1] += 0.0018 + Math.cos(time * 0.22 + i) * 0.0004
        if (arr[idx + 1] > 4.0) arr[idx + 1] = -4.0
        arr[idx] += Math.cos(time * 0.28 + i) * 0.0006
        arr[idx + 2] += Math.sin(time * 0.32 + i) * 0.0006
      }
      geomAttrib.needsUpdate = true
    }
  })

  const isMobile = isMobileDevice()

  return (
    <>
      {/* 50% Golden Bokeh Particles */}
      <points ref={goldPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[goldPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.045 : 0.065}
          color="#FCD34D"
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
          map={circularGlowGold || undefined}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* 50% Crimson Embers Particles */}
      <points ref={crimsonPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[crimsonPositions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.055 : 0.075}
          color="#EF4444"
          transparent
          opacity={0.52}
          sizeAttenuation
          depthWrite={false}
          map={circularGlowCrimson || undefined}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  )
}

function isMobileDevice() {
  return typeof window !== 'undefined' ? window.innerWidth < 768 : false
}
