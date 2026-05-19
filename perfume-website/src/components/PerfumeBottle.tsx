import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Float } from '@react-three/drei'
import * as THREE from 'three'

export function PerfumeBottle() {
  const { scene } = useGLTF('/bottle.glb')
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15
  })

  return (
    <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={groupRef} scale={1} position={[0, -0.5, 0]}>
        <primitive object={scene} />
      </group>
    </Float>
  )
}

useGLTF.preload('/bottle.glb')