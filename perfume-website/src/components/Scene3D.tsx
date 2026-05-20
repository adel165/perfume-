import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import * as THREE from 'three'
import { PerfumeBottle } from './PerfumeBottle'
import { PostProcessing } from './PostProcessing'

interface Props {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>
}

export function Scene3D({ scrollContainerRef }: Props) {
  const { camera } = useThree()
  const groupRef = useRef<THREE.Group>(null!)

  useEffect(() => {
    camera.position.set(0, 0, 5)
    camera.lookAt(0, 0, 0)
  }, [camera])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.08
    }
  })

  return (
    <>
      <Environment preset="apartment" background={false} />
      <ambientLight intensity={0.05} />
      <directionalLight
        position={[3, 5, 2]}
        intensity={1.0}
        color="#fff8f0"
        castShadow
      />
      <pointLight
        position={[-3, 1, -2]}
        intensity={1.5}
        color="#c9a96e"
        distance={10}
      />
      <pointLight
        position={[2, -2, 2]}
        intensity={0.4}
        color="#1a3a5c"
        distance={8}
      />

      <group ref={groupRef}>
        <PerfumeBottle scrollContainerRef={scrollContainerRef} />
      </group>
      <PostProcessing />
    </>
  )
}

