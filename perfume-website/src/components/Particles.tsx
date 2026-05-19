import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function Particles() {
  const ref = useRef<THREE.Points>(null!)
  const count = 500

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2 + Math.random() * 6
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = Math.sin(phi) * Math.cos(theta) * r
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8
      pos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r
    }
    return pos
  }, [count])

  const sizes = useMemo(() => {
    const siz = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      siz[i] = 0.01 + Math.random() * 0.03
    }
    return siz
  }, [count])

  useFrame((state) => {
    ref.current.rotation.y = state.clock.elapsedTime * 0.01
    const positionsAttrib = ref.current.geometry.getAttribute('position')
    const arr = positionsAttrib.array as Float32Array
    for (let i = 1; i < count * 3; i += 3) {
      arr[i] += Math.sin(state.clock.elapsedTime * 0.5 + i) * 0.0005
    }
    positionsAttrib.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.025}
        color="#FCD34D"
        transparent
        opacity={0.25}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
