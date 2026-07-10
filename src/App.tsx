import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { EffectComposer, Bloom, Vignette, HueSaturation, BrightnessContrast } from '@react-three/postprocessing'
import { useStore } from './store/useStore'
import { LoadingScreen } from './components/LoadingScreen'
import { IntroScene } from './scenes/IntroScene'
import { IntroOverlay } from './components/IntroOverlay'
import { SelectionScene } from './scenes/SelectionScene'
import { SelectionOverlay } from './components/SelectionOverlay'
import { TransitionScene } from './scenes/TransitionScene'
import { TransitionOverlay } from './components/TransitionOverlay'
import { StoryOverlay } from './components/StoryOverlay'
import { KIT_SCENES } from './scenes/kits/registry'
import { getStory } from './data/stories'
import { isLowPowerDevice } from './utils/perf'
import { SceneErrorBoundary } from './components/SceneErrorBoundary'

function App() {
  const scene = useStore((s) => s.scene)
  const activeStory = useStore((s) => s.activeStory)
  const [booting, setBooting] = useState(true)
  const [lowPower] = useState(isLowPowerDevice)

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1400)
    return () => clearTimeout(t)
  }, [])

  const ActiveKitScene = activeStory ? KIT_SCENES[getStory(activeStory).environment] : null

  return (
    <div className="app-root">
      {booting && <LoadingScreen />}

      <div className="canvas-layer">
        <SceneErrorBoundary>
          <Canvas
            shadows={!lowPower}
            dpr={lowPower ? 1 : [1, 1.75]}
            gl={{ antialias: !lowPower, powerPreference: 'high-performance' }}
            camera={{ position: [0, 2, 8], fov: 50, near: 0.1, far: 200 }}
          >
            <Suspense fallback={null}>
              {scene === 'intro' && <IntroScene />}
              {scene === 'selection' && <SelectionScene />}
              {scene === 'transition' && <TransitionScene />}
              {scene === 'story' && activeStory && ActiveKitScene && <ActiveKitScene storyId={activeStory} />}

              <EffectComposer multisampling={0}>
                <Bloom
                  luminanceThreshold={0.3}
                  luminanceSmoothing={0.3}
                  intensity={lowPower ? 0.4 : 0.7}
                  mipmapBlur
                  radius={0.6}
                />
                <HueSaturation saturation={lowPower ? 0.08 : 0.16} />
                <BrightnessContrast brightness={0.03} contrast={0.06} />
                <Vignette eskil={false} offset={0.4} darkness={0.28} />
              </EffectComposer>
            </Suspense>
          </Canvas>
        </SceneErrorBoundary>
      </div>

      <div className="ui-layer">
        {scene === 'intro' && <IntroOverlay />}
        {scene === 'selection' && <SelectionOverlay />}
        {scene === 'transition' && <TransitionOverlay />}
        {scene === 'story' && activeStory && <StoryOverlay storyId={activeStory} />}
      </div>
    </div>
  )
}

export default App
