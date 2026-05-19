import { useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { PerfumeBottle } from './PerfumeBottle'
import { Particles } from './Particles'
import { PostProcessing } from './PostProcessing'

interface Props {
  progressRef: RefObject<number | null>
}

export function Scene3D({ progressRef }: Props) {
  const groupRef = useRef<THREE.Group>(null!)
  const camPos = useRef(new THREE.Vector3(0, 0.3, 5))
  const camTarget = useRef(new THREE.Vector3(0, 0.3, 0))
  const bgColor = useRef(new THREE.Color('#0a0a0a'))

  const sections = [0, 0.17, 0.34, 0.5, 0.67, 0.84, 1]

  function lerpRange(progress: number, ranges: number[], values: number[][]): number[] {
    for (let i = 0; i < ranges.length - 1; i++) {
      if (progress >= ranges[i] && progress <= ranges[i + 1]) {
        const t = (progress - ranges[i]) / (ranges[i + 1] - ranges[i])
        const a = values[i]
        const b = values[i + 1]
        return a.map((v, j) => v + (b[j] - v) * t)
      }
    }
    return values[values.length - 1]
  }

  useFrame((state, delta) => {
    const progress = Math.min(progressRef.current ?? 0, 0.99)
    const damp = Math.min(delta * 3, 0.08)
    const elapsed = state.clock.elapsedTime

    const posX = lerpRange(progress, sections, [
      [0], [0], [-0.8], [0.5], [0], [0], [0.3],
    ])
    const posY = lerpRange(progress, sections, [
      [0], [0.2], [0.3], [-0.1], [0], [0.15], [0.1],
    ])
    const rotY = lerpRange(progress, sections, [
      [0.12], [0.08], [0.2], [-0.15], [0], [0.1], [0.05],
    ])
    const rotX = lerpRange(progress, sections, [
      [0], [0.05], [-0.08], [0.12], [0], [-0.05], [0],
    ])
    const camX = lerpRange(progress, sections, [
      [0], [0.5], [1.2], [-0.8], [0], [0.3], [0.5],
    ])
    const camZ = lerpRange(progress, sections, [
      [5], [4.8], [4.5], [3.2], [2.8], [3.5], [4],
    ])
    const camY = lerpRange(progress, sections, [
      [0.3], [0.4], [0.5], [0.1], [0.2], [0.4], [0.3],
    ])
    const lookY = lerpRange(progress, sections, [
      [0.3], [0.4], [0.5], [0.2], [0.3], [0.3], [0.3],
    ])

    groupRef.current.position.x += (posX[0] - groupRef.current.position.x) * damp
    groupRef.current.position.y += (posY[0] - groupRef.current.position.y) * damp

    const idleRotY = Math.sin(elapsed * 0.3) * 0.08
    const idleRotX = Math.sin(elapsed * 0.2) * 0.03
    groupRef.current.rotation.y += (idleRotY + rotY[0] - groupRef.current.rotation.y) * damp
    groupRef.current.rotation.x += (idleRotX + rotX[0] - groupRef.current.rotation.x) * damp

    camPos.current.lerp(new THREE.Vector3(camX[0], camY[0], camZ[0]), damp)
    camTarget.current.lerp(new THREE.Vector3(0, lookY[0], 0), damp)
    state.camera.position.copy(camPos.current)
    state.camera.lookAt(camTarget.current)

    bgColor.current.set('#0a0a0a')
    state.scene.background = bgColor.current
  })

  return (
    <>
      {/* apartment أهدأ بكتير من studio */}
      <Environment preset="apartment" background={false} />

      {/* Ambient خافت جداً */}
      <ambientLight intensity={0.05} />

      {/* Key light — من أعلى اليمين، warm white */}
      <directionalLight
        position={[3, 5, 2]}
        intensity={1.0}
        color="#fff8f0"
        castShadow
      />

      {/* Rim light — من خلف اليسار، golden */}
      <pointLight
        position={[-3, 1, -2]}
        intensity={1.5}
        color="#c9a96e"
        distance={10}
      />

      {/* Cool fill — من أسفل اليمين */}
      <pointLight
        position={[2, -2, 2]}
        intensity={0.4}
        color="#1a3a5c"
        distance={8}
      />

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={4}
        blur={2.5}
        far={2.5}
        resolution={256}
        color="#000000"
      />

      <group ref={groupRef}>
        <PerfumeBottle />
      </group>

      <Particles />
      <PostProcessing />
    </>
  )
}