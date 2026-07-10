import { useEffect, useMemo } from 'react'
import { Sparkles } from '@react-three/drei'
import { Atmosphere } from './shared/Atmosphere'
import { CameraDrift } from './shared/CameraDrift'
import { GradientSky } from './shared/GradientSky'
import { PuffyCloud } from './shared/PuffyCloud'
import { BanyanTree } from './shared/BanyanTree'
import { FloatingVikramBetal } from './shared/VikramBetal'
import { StoryPortal } from './shared/StoryPortal'
import { STORIES, type StoryId } from '../data/stories'
import { useStore } from '../store/useStore'
import { soundManager } from '../audio/soundManager'
import { preloadKit } from './kits/registry'

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[120, 120]} />
      <meshStandardMaterial color="#5bb567" roughness={1} />
    </mesh>
  )
}

/** Lays 25 stories out across three concentric rings so the hub reads as a
 * colorful "portal garden" instead of one crowded circle. */
function useRingLayout() {
  return useMemo(() => {
    const rings = [
      { count: 7, radius: 6.5, height: 1.6 },
      { count: 9, radius: 10.5, height: 2.3 },
      { count: 9, radius: 14.5, height: 1.8 },
    ]
    const positions: [number, number, number][] = []
    let cursor = 0
    rings.forEach((ring, ringIndex) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + ringIndex * 0.35
        positions.push([Math.cos(angle) * ring.radius, ring.height, Math.sin(angle) * ring.radius])
        cursor++
      }
    })
    return positions.slice(0, STORIES.length).concat(
      // safety net in case STORIES grows past 25
      Array.from({ length: Math.max(0, STORIES.length - cursor) }).map((_, i) => {
        const angle = (i / 6) * Math.PI * 2
        return [Math.cos(angle) * 18, 2, Math.sin(angle) * 18] as [number, number, number]
      }),
    )
  }, [])
}

export function SelectionScene() {
  const beginJourney = useStore((s) => s.beginJourney)
  const soundEnabled = useStore((s) => s.soundEnabled)
  const positions = useRingLayout()

  useEffect(() => {
    if (soundEnabled) soundManager.playDrone('mystic')
    return () => soundManager.stopDrone()
  }, [soundEnabled])

  const handleSelect = (id: StoryId) => {
    soundManager.whoosh(2.2)
    const story = STORIES.find((s) => s.id === id)
    if (story) preloadKit(story.environment)
    beginJourney(id)
  }

  return (
    <>
      <Atmosphere sky="#bfe0f8" fogColor="#dcefff" fogNear={16} fogFar={60} />
      <GradientSky topColor="#5aa9e6" bottomColor="#fff3d6" offset={16} exponent={0.75} />
      <ambientLight intensity={0.9} color="#fff6e0" />
      <directionalLight position={[10, 16, 8]} intensity={1.15} color="#fff2cf" castShadow />
      <hemisphereLight args={['#bfe0f8', '#5bb567', 0.55]} />
      <PuffyCloud position={[-14, 10, -20]} scale={1.8} opacity={0.85} />
      <PuffyCloud position={[16, 12, -24]} scale={2} opacity={0.75} />
      <PuffyCloud position={[0, 13, -30]} scale={1.5} opacity={0.7} />
      <Sparkles count={160} scale={[34, 8, 34]} size={2} speed={0.2} color="#ffe08a" opacity={0.4} />

      <Ground />
      <BanyanTree position={[0, 0, 0]} />
      <FloatingVikramBetal position={[0, 1.8, 2.2]} scale={1.1} />

      {STORIES.map((story, i) => (
        <StoryPortal key={story.id} story={story} position={positions[i]} onSelect={handleSelect} />
      ))}

      <CameraDrift center={[0, 2, 0]} radius={19} height={4.5} speed={0.018} lookAt={[0, 2.4, 0]} bob={0.3} />
    </>
  )
}
