import { useMemo } from 'react'
import { Sparkles } from '@react-three/drei'
import { DoubleSide } from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { PuffyCloud } from '../shared/PuffyCloud'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[70, 70]} />
      <meshStandardMaterial color="#f6e7c8" roughness={0.85} />
    </mesh>
  )
}

function Pillar({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.4, 4, 16]} />
        <meshStandardMaterial color="#fff9ec" roughness={0.6} />
      </mesh>
      <mesh position={[0, 4.15, 0]}>
        <torusGeometry args={[0.44, 0.09, 8, 16]} />
        <meshStandardMaterial color="#ffd166" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* colorful banner */}
      <mesh position={[0, 2.6, 0.42]}>
        <planeGeometry args={[0.55, 1.6]} />
        <meshStandardMaterial color={color} roughness={0.8} side={DoubleSide} />
      </mesh>
    </group>
  )
}

function Throne({ color, colorSecondary }: { color: string; colorSecondary: string }) {
  return (
    <group position={[0, 0, -5]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.6, 0.3, 1.2]} />
        <meshStandardMaterial color="#ffd166" metalness={0.6} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.5, -0.55]} castShadow>
        <boxGeometry args={[1.6, 2, 0.25]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.6, -0.55]}>
        <sphereGeometry args={[0.35, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#ffd166" metalness={0.7} roughness={0.25} />
      </mesh>
      {[-0.85, 0.85].map((x, i) => (
        <mesh key={i} position={[x, 0.95, 0]} castShadow>
          <boxGeometry args={[0.18, 0.8, 1.1]} />
          <meshStandardMaterial color={colorSecondary} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

function Fountain() {
  return (
    <group position={[0, 0, 1]}>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <cylinderGeometry args={[1.3, 1.4, 0.5, 24]} />
        <meshStandardMaterial color="#fff9ec" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[1.1, 1.1, 0.06, 24]} />
        <meshStandardMaterial color="#4cc9f0" roughness={0.15} metalness={0.3} transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.1, 0.14, 0.8, 10]} />
        <meshStandardMaterial color="#fff9ec" roughness={0.6} />
      </mesh>
      <Sparkles count={30} scale={[1.6, 1.2, 1.6]} position={[0, 0.9, 0]} size={2} speed={0.6} color="#a5f3fc" opacity={0.8} />
    </group>
  )
}

export function RoyalCourtScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  const pillars = useMemo(
    () => [
      { x: -5, z: -2, c: story.color },
      { x: 5, z: -2, c: story.colorSecondary },
      { x: -5, z: 3, c: story.colorSecondary },
      { x: 5, z: 3, c: story.color },
    ],
    [story.color, story.colorSecondary],
  )

  return (
    <>
      <Atmosphere sky="#bfe8f8" fogColor="#d9f0fb" fogNear={16} fogFar={55} />
      <GradientSky topColor="#4cc9f0" bottomColor="#fff9ec" offset={10} exponent={0.7} />
      <ambientLight intensity={0.9} color="#fff6e0" />
      <directionalLight position={[8, 12, 6]} intensity={1.3} color="#fff2cf" castShadow />
      <hemisphereLight args={['#bfe8f8', '#f6e7c8', 0.6]} />
      <PuffyCloud position={[-8, 8, -18]} scale={1.4} opacity={0.85} />
      <PuffyCloud position={[9, 10, -22]} scale={1.2} opacity={0.75} />
      <Sparkles count={50} scale={[16, 5, 16]} size={1.8} speed={0.2} color={story.colorSecondary} opacity={0.4} />

      <Ground />
      {pillars.map((p, i) => (
        <Pillar key={i} x={p.x} z={p.z} color={p.c} />
      ))}
      <Throne color={story.color} colorSecondary={story.colorSecondary} />
      <Fountain />

      <CameraDrift center={[0, 1.6, -2]} radius={7.5 - progress * 2} height={2.4} speed={0.045} lookAt={[0, 1.8, -4]} bob={0.15} />
    </>
  )
}
