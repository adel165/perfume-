import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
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
      <Environment preset="city" background={false} />
      <ambientLight intensity={0.03} color="#FFFFFF" />
      <directionalLight
        position={[3, 5, 2]}
        intensity={1.8}
        color="#FFFFFF"
        castShadow
      />
      <pointLight
        position={[-3.5, 1.5, -2]}
        intensity={3.0}
        color="#FFFFFF" /* Pure White Left Accent */
        distance={12}
      />
      <pointLight
        position={[3.5, 3.5, 2]}
        intensity={3.5}
        color="#E2E8F0" /* Silver Right Highlight */
        distance={12}
      />
      <spotLight
        position={[-5, 5, -5]}
        intensity={2.5}
        color="#FFFFFF" /* Pure White Backlight */
        angle={0.18}
        penumbra={0.6}
        distance={15}
      />
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.5}
        scale={4}
        blur={2}
        far={2.5}
        resolution={256}
        color="#000000" /* Pure black shadow */
      />
      <group ref={groupRef}>
        <PerfumeBottle scrollContainerRef={scrollContainerRef} />
      </group>
      <PostProcessing />
    </>
  )
}

