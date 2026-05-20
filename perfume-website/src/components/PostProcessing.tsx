import { EffectComposer, Bloom, Vignette, DepthOfField } from '@react-three/postprocessing'

export function PostProcessing() {
  return (
    <EffectComposer>
      <Bloom
        intensity={0.3}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.3}
        mipmapBlur
      />
      <DepthOfField
        focusDistance={0.05}
        focalLength={0.06}
        bokehScale={2.5}
        height={480}
      />
      <Vignette
        eskil={false}
        offset={0.3}
        darkness={0.8}
      />
    </EffectComposer>
  )
}