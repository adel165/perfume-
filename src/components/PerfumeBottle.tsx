import { useRef, useMemo, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF, Html } from '@react-three/drei'
import * as THREE from 'three'
import { audio } from '../hooks/audio'

interface Props {
  scrollContainerRef: React.RefObject<HTMLDivElement | null>
}

// 3D HTML Hotspot Pin Sub-Component
function HotspotPin({ 
  position, 
  title, 
  value, 
  sub, 
  opacity,
  pinId,
  hoveredPin,
  setHoveredPin
}: { 
  position: [number, number, number]
  title: string
  value: string
  sub: string
  opacity: number
  pinId: string
  hoveredPin: string | null
  setHoveredPin: (id: string | null) => void
}) {
  const isHovered = hoveredPin === pinId
  
  const handleMouseEnter = () => {
    setHoveredPin(pinId)
    audio.playClick()
  }
  
  const handleMouseLeave = () => {
    setHoveredPin(null)
  }

  const handlePointerDown = (e: any) => {
    e.stopPropagation()
    audio.playSnap()
  }

  return (
    <Html
      position={position}
      center
      distanceFactor={6}
      style={{
        opacity: opacity,
        transform: `scale(${0.7 + opacity * 0.3})`,
        pointerEvents: opacity > 0.15 ? 'auto' : 'none',
        transition: 'opacity 0.4s ease, transform 0.4s ease',
      }}
    >
      <div className="relative flex items-center justify-center pointer-events-auto select-none z-[99]">
        {/* Pulsing Core Ring Button */}
        <button
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onPointerDown={handlePointerDown}
          className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-500 cursor-pointer ${
            isHovered 
              ? 'bg-[#EF4444] border-white scale-125 shadow-[0_0_20px_#EF4444]' 
              : 'bg-black/60 border-[#D4AF37]/60 scale-100 hover:border-white'
          }`}
        >
          <span className={`w-2 h-2 rounded-full transition-colors duration-500 ${isHovered ? 'bg-white' : 'bg-[#D4AF37]'}`} />
        </button>

        {/* Pulsing Wave Aura */}
        <span className="absolute w-10 h-10 rounded-full border border-[#EF4444]/30 animate-ping pointer-events-none scale-75" />

        {/* Floating Luxurious Tooltip Card */}
        <div
          className={`absolute left-8 w-56 p-4 backdrop-blur-xl bg-black/85 border border-[#EF4444]/35 rounded-xl text-left shadow-[0_0_35px_rgba(163,29,51,0.25)] transition-all duration-500 ${
            isHovered ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-4 scale-90 pointer-events-none'
          }`}
        >
          <p className="text-[#D4AF37] text-[8px] tracking-[0.25em] uppercase font-bold mb-0.5">{title}</p>
          <p className="text-white text-xs font-semibold leading-tight">{value}</p>
          <p className="text-white/40 text-[10px] italic mt-1 leading-normal">{sub}</p>
        </div>
      </div>
    </Html>
  )
}

export function PerfumeBottle({ scrollContainerRef }: Props) {
  const { scene } = useGLTF('/bottle.glb')
  const groupRef = useRef<THREE.Group>(null!)
  const wSmooth = useRef(0)
  
  // Keep a reference to the liquid mesh for fluid sloshing sways
  const liquidMeshRef = useRef<THREE.Mesh | null>(null)

  // Dragging state variables
  const isDragging = useRef(false)
  const previousPointerX = useRef(0)
  const dragRotationY = useRef(0)
  const dragVelocityY = useRef(0)

  // Hotspot visibility state
  const [pinOpacity, setPinOpacity] = useState(0)
  const [hoveredPin, setHoveredPin] = useState<string | null>(null)

  // 1. Listen to pointer events on the window to allow dragging from empty areas
  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      if (!target) return
      
      // If clicking inside interactive HTML components, bypass dragging
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') || 
        target.closest('a') ||
        target.closest('input') ||
        target.closest('.nav-main') ||
        target.closest('.pointer-events-auto')
      ) {
        return
      }

      isDragging.current = true
      previousPointerX.current = e.clientX
      dragVelocityY.current = 0
      audio.playSnap()
    }

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return
      const deltaX = e.clientX - previousPointerX.current
      dragVelocityY.current = deltaX * 0.006
      previousPointerX.current = e.clientX
    }

    const handlePointerUp = () => {
      isDragging.current = false
    }

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [])

  // Custom luxury shaders & physical materials
  const materials = useMemo(() => {
    // 1. Ultra-polished crystal glass with high clearcoat and refraction index
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.16,
      transmission: 0.95,      // Highly transparent
      roughness: 0.02,        // Super glossy reflection
      metalness: 0.02,
      clearcoat: 1.0,         // Additional gloss layer
      clearcoatRoughness: 0.01,
      ior: 1.52,              // Refractive index of standard crystal glass
      thickness: 1.8,         // Volumetric refraction
      depthWrite: false,
    })

    // 2. Translucent glowing crimson liquid (L'Ambre Rouge juice)
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: '#A31D33',       // Velvet Ruby-Crimson Scent Sillage
      transparent: true,
      opacity: 0.85,
      transmission: 0.92,     // High light transmission
      roughness: 0.04,
      ior: 1.35,              // Refractive index of volatile perfume oils
      thickness: 1.4,         // Deeper scattering
    })

    // 3. Luxurious anodized metallic gold for cap and collar
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#D4AF37',       // Prestigious Solid Gold
      metalness: 0.98,
      roughness: 0.05,
    })

    return { glassMat, liquidMat, goldMat }
  }, [])

  // Traverse the GLB meshes and inject custom luxury materials
  useMemo(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true
        child.receiveShadow = true
        
        const name = child.name.toLowerCase()
        if (name.includes('glass') || name.includes('bottle') || name.includes('crystal') || name.includes('crucible') || name.includes('body')) {
          child.material = materials.glassMat
        } else if (name.includes('liquid') || name.includes('perfume') || name.includes('fluid') || name.includes('scent') || name.includes('juice')) {
          child.material = materials.liquidMat
          // Store reference for relative fluid sloshing sway
          liquidMeshRef.current = child
        } else if (name.includes('cap') || name.includes('gold') || name.includes('metal') || name.includes('collar') || name.includes('ring') || name.includes('spray') || name.includes('nozzle')) {
          child.material = materials.goldMat
        } else if (child.material) {
          // Fine-tune generic default textures to look rich
          child.material.roughness = Math.min(child.material.roughness || 0.5, 0.2)
          child.material.needsUpdate = true
        }
      }
    })
  }, [scene, materials])

  useFrame((state) => {
    if (!groupRef.current) return

    // 1. Calculate Scroll Progress (w)
    let w = 0
    if (scrollContainerRef && scrollContainerRef.current) {
      const el = scrollContainerRef.current
      const maxScroll = el.scrollHeight - el.clientHeight
      w = maxScroll > 0 ? el.scrollTop / maxScroll : 0
    }
    w = Math.min(Math.max(w, 0), 1) // Clamp between 0 and 1

    // 2. Buttery-Smooth Lerped Scroll Progress (ws) with velvet friction inertia
    wSmooth.current += (w - wSmooth.current) * 0.078
    const ws = wSmooth.current

    // Hotspot dynamic opacity update based on scroll (bell curve around ws = 0.4 Composition stage)
    const targetPinOpacity = Math.min(Math.max(1.0 - Math.abs(ws - 0.4) * 8.0, 0), 1)
    if (Math.abs(pinOpacity - targetPinOpacity) > 0.03) {
      setPinOpacity(targetPinOpacity)
    }

    // 3. Viewport and Responsive Setup (Math-based to prevent text clashing)
    const { width: vWidth, height: vHeight } = state.viewport
    const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false
    
    // Shift positions responsive layout
    const shiftX = isMobile ? 0 : Math.min(vWidth * 0.22, 2.3)
    const heroY = isMobile ? -vHeight * 0.05 : -vHeight * 0.05
    const heroScale = isMobile ? 1.0 : 1.25

    // 4. Define Viewport-Based Positions & Scales for all 6 Stages
    const posHero = new THREE.Vector3(0, heroY, 0)
    const scaleHero = heroScale
    
    // Section 2: Fragrance Profile (Text is left, bottle shifts right, gets larger)
    const posFragrance = new THREE.Vector3(shiftX, isMobile ? -vHeight * 0.15 : -vHeight * 0.05, 0)
    const scaleFragrance = isMobile ? 1.0 : 1.3
    
    // Section 3: Molecular Composition (Text is right, bottle shifts left, returns to normal size)
    const posComposition = new THREE.Vector3(-shiftX, isMobile ? -vHeight * 0.15 : -vHeight * 0.05, 0)
    const scaleComposition = heroScale
    
    // Section 4: Craftsmanship (Centered, normal size)
    const posCraft = new THREE.Vector3(0, isMobile ? -vHeight * 0.12 : -vHeight * 0.06, 0)
    const scaleCraft = heroScale
    
    // Section 5: Signature (Text is right, bottle shifts extremely to the left, gets massively larger)
    const posSignature = new THREE.Vector3(isMobile ? 0 : -shiftX * 1.5, isMobile ? -vHeight * 0.08 : -vHeight * 0.02, 0)
    const scaleSignature = isMobile ? 1.2 : 1.6
    
    // Section 6: Exit (Moves up to disappear)
    const posExit = new THREE.Vector3(0, 15, 0)
    const scaleExit = 1.0

    // 5. Define ELEGANT, UPRIGHT Rotations for all 6 Stages (No vertical tumbling)
    const rotHero = new THREE.Vector3(0.08, 0.0, 0.0) // Subtle forward tilt for premium camera angle
    const rotFragrance = new THREE.Vector3(0.0, 0.5, -0.02) // Rotates Y to show front-right corner
    const rotComposition = new THREE.Vector3(0.0, -0.5, 0.02) // Rotates Y to show front-left corner
    const rotCraft = new THREE.Vector3(0.08, 0.0, 0.0) // Centered for spec sheets
    const rotSignature = new THREE.Vector3(0.08, -0.3, 0.0) // Perspective view
    const rotExit = new THREE.Vector3(0.0, 0.4, 0.0) // Final exit rise

    // Easing helper (easeInOutSine)
    const ease = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2

    // Interpolated values for current frame
    const targetPos = new THREE.Vector3()
    const targetRot = new THREE.Vector3()
    let targetScale = 1.0

    // Stage switching (0.2 increments across 5 active intervals)
    if (ws <= 0.2) {
      const t = ease(ws * 5)
      targetPos.lerpVectors(posHero, posFragrance, t)
      targetRot.lerpVectors(rotHero, rotFragrance, t)
      targetScale = THREE.MathUtils.lerp(scaleHero, scaleFragrance, t)
    } else if (ws <= 0.4) {
      const t = ease((ws - 0.2) * 5)
      targetPos.lerpVectors(posFragrance, posComposition, t)
      targetRot.lerpVectors(rotFragrance, rotComposition, t)
      targetScale = THREE.MathUtils.lerp(scaleFragrance, scaleComposition, t)
    } else if (ws <= 0.6) {
      const t = ease((ws - 0.4) * 5)
      targetPos.lerpVectors(posComposition, posCraft, t)
      targetRot.lerpVectors(rotComposition, rotCraft, t)
      targetScale = THREE.MathUtils.lerp(scaleComposition, scaleCraft, t)
    } else if (ws <= 0.8) {
      const t = ease((ws - 0.6) * 5)
      targetPos.lerpVectors(posCraft, posSignature, t)
      targetRot.lerpVectors(rotCraft, rotSignature, t)
      targetScale = THREE.MathUtils.lerp(scaleCraft, scaleSignature, t)
    } else {
      const t = ease((ws - 0.8) * 5)
      targetPos.lerpVectors(posSignature, posExit, t)
      targetRot.lerpVectors(rotSignature, rotExit, t)
      targetScale = THREE.MathUtils.lerp(scaleSignature, scaleExit, t)
    }

    // 6. Subtle Floating Idle Effect at Hero (ws < 0.05)
    if (ws < 0.05) {
      const idleAmp = isMobile ? 0.025 : 0.04
      targetPos.y += Math.sin(state.clock.elapsedTime * 1.5) * idleAmp
    }

    // 7. Friction-Based Inertia Drag Rotation Y
    if (isDragging.current) {
      dragRotationY.current += dragVelocityY.current
      dragVelocityY.current *= 0.92
    } else {
      const baseSpinSpeed = 0.003
      const fadeOutScale = ws > 0.8 ? (1.0 - (ws - 0.8) * 5.0) : 1.0
      const targetSpin = baseSpinSpeed * Math.max(fadeOutScale, 0)
      
      dragVelocityY.current += (targetSpin - dragVelocityY.current) * 0.03
      dragRotationY.current += dragVelocityY.current
    }

    // 8. Interactive Mouse Hover Tilting (Damped pointer tilts to prevent jitter)
    const hoverTiltX = state.pointer.y * 0.10
    const hoverTiltY = -state.pointer.x * 0.10

    // 9. Smoothly interpolate Position, Scale, and Rotations with Damped LERPs
    groupRef.current.position.lerp(targetPos, 0.05) 
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.06))
    
    // Combine base scroll rotations, interactive mouse hover tilts, and user Y drags
    const finalRotX = targetRot.x + hoverTiltX
    const finalRotY = targetRot.y + dragRotationY.current + hoverTiltY
    const finalRotZ = targetRot.z

    // Damp actual physical rotations tightly (0.05)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, finalRotX, 0.05)
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, finalRotY, 0.05)
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, finalRotZ, 0.05)

    // 10. Relative Fluid Sloshing Sway Simulation
    if (liquidMeshRef.current) {
      const targetSwayX = -state.pointer.x * 0.05 - dragVelocityY.current * 0.5
      const targetSwayY = -state.pointer.y * 0.03
      
      // Interpolate for thick, heavy-fluid fluidic lag sways
      liquidMeshRef.current.position.x = THREE.MathUtils.lerp(liquidMeshRef.current.position.x, targetSwayX, 0.06)
      liquidMeshRef.current.position.z = THREE.MathUtils.lerp(liquidMeshRef.current.position.z, targetSwayY, 0.06)
      
      // Counter-rotate slightly relative to bottle Y/Z to keep surface balanced
      liquidMeshRef.current.rotation.z = THREE.MathUtils.lerp(
        liquidMeshRef.current.rotation.z, 
        -groupRef.current.rotation.z * 0.45, 
        0.06
      )
    }
  })

  return (
    <group ref={groupRef}>
      <primitive object={scene} />

      {/* Render 3D HTML Hotspots when on the Composition Page */}
      {pinOpacity > 0.01 && (
        <>
          {/* 1. Top Note Hotspot (Near Gold Cap) */}
          <HotspotPin
            position={[0, 0.9, 0]}
            title="Top Notes · Prologue"
            value="Saffron & Crimson Berries"
            sub="Intense gold-crimson prologue that triggers visceral warmth"
            opacity={pinOpacity}
            pinId="top"
            hoveredPin={hoveredPin}
            setHoveredPin={setHoveredPin}
          />

          {/* 2. Heart Note Hotspot (Middle Glass Body) */}
          <HotspotPin
            position={[0.2, 0.0, 0.45]}
            title="Heart Notes · Soul"
            value="Turkish Rose & Black Amber"
            sub="Smoldering honeyed rose velvet absolute that anchors presence"
            opacity={pinOpacity}
            pinId="heart"
            hoveredPin={hoveredPin}
            setHoveredPin={setHoveredPin}
          />

          {/* 3. Base Note Hotspot (Bottom Crucible Glass) */}
          <HotspotPin
            position={[-0.15, -0.9, 0.2]}
            title="Base Notes · Anchor"
            value="Madagascar Vanilla & Mahogany"
            sub="Scorched exotic woods and absolute animalic resin absolute"
            opacity={pinOpacity}
            pinId="base"
            hoveredPin={hoveredPin}
            setHoveredPin={setHoveredPin}
          />
        </>
      )}
    </group>
  )
}

useGLTF.preload('/bottle.glb')