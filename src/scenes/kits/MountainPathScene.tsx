import { useMemo } from 'react'
import { Sparkles, Float } from '@react-three/drei'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { PuffyCloud } from '../shared/PuffyCloud'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function Mountain({ x, z, height, color }: { x: number; z: number; height: number; color: string }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <coneGeometry args={[height * 0.65, height, 8]} />
        <meshStandardMaterial color={color} roughness={0.9} />
      </mesh>
      <mesh position={[0, height * 0.92, 0]}>
        <coneGeometry args={[height * 0.22, height * 0.24, 8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.6} />
      </mesh>
    </group>
  )
}

function Steps() {
  const steps = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        y: i * 0.18,
        z: -i * 0.55,
        scale: 1 - i * 0.02,
      })),
    [],
  )
  return (
    <>
      {steps.map((s, i) => (
        <mesh key={i} position={[0, s.y, s.z]} scale={[s.scale, 1, 1]} receiveShadow>
          <boxGeometry args={[2, 0.2, 0.55]} />
          <meshStandardMaterial color="#e8dcc8" roughness={0.85} />
        </mesh>
      ))}
    </>
  )
}

function SkyBell({ color }: { color: string }) {
  return (
    <Float speed={1.2} floatIntensity={0.5} rotationIntensity={0.3}>
      <group position={[0, 3.4, -8]}>
        <mesh castShadow>
          <coneGeometry args={[0.5, 0.7, 16, 1, true]} />
          <meshStandardMaterial color={color} metalness={0.7} roughness={0.25} />
        </mesh>
        <pointLight color={color} intensity={2.5} distance={8} />
      </group>
    </Float>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#8fb99a" roughness={0.9} />
    </mesh>
  )
}

export function MountainPathScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  const mountains = useMemo(
    () => [
      { x: -9, z: -10, h: 9, c: '#9aa9c4' },
      { x: 8, z: -14, h: 12, c: '#8497bd' },
      { x: -4, z: -20, h: 14, c: '#7086b0' },
      { x: 12, z: -6, h: 7, c: '#a7b4d1' },
    ],
    [],
  )

  return (
    <>
      <Atmosphere sky="#bfe0f8" fogColor="#dcefff" fogNear={14} fogFar={55} />
      <GradientSky topColor="#4895ef" bottomColor="#fff6e8" offset={14} exponent={0.75} />
      <ambientLight intensity={0.95} color="#fff8ee" />
      <directionalLight position={[8, 14, 6]} intensity={1.3} color="#fff2cf" castShadow />
      <hemisphereLight args={['#bfe0f8', '#8fb99a', 0.6]} />
      <PuffyCloud position={[-6, 6, -12]} scale={1.3} opacity={0.9} />
      <PuffyCloud position={[7, 8, -16]} scale={1.5} opacity={0.8} />
      <Sparkles count={60} scale={[16, 6, 16]} size={2} speed={0.25} color={story.colorSecondary} opacity={0.5} />

      <Ground />
      {mountains.map((m, i) => (
        <Mountain key={i} x={m.x} z={m.z} height={m.h} color={m.c} />
      ))}
      <Steps />
      <SkyBell color={story.color} />

      <CameraDrift center={[0, 1.8, -3]} radius={6.5 - progress * 1.8} height={2.6} speed={0.045} lookAt={[0, 2.2, -6]} bob={0.16} />
    </>
  )
}
