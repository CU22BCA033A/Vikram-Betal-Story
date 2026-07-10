import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function GlowTree({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 2, 8]} />
        <meshStandardMaterial color="#3a2a5c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.3, 0]}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.6} flatShading />
      </mesh>
    </group>
  )
}

function GlowMushroom({ x, z, color }: { x: number; z: number; color: string }) {
  return (
    <group position={[x, 0, z]} scale={0.6}>
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.4, 6]} />
        <meshStandardMaterial color="#e8e0ff" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <sphereGeometry args={[0.2, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} roughness={0.4} />
      </mesh>
    </group>
  )
}

function FriendlySpirit({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.position.set(Math.sin(t * 0.5) * 1.2, 1.8 + Math.sin(t * 1.2) * 0.3, -4 + Math.cos(t * 0.5) * 1.2)
    }
  })
  return (
    <Float speed={1.5} floatIntensity={0.6} rotationIntensity={0.4}>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[0.4, 20, 20]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} transparent opacity={0.75} roughness={0.2} />
        </mesh>
        <mesh position={[-0.13, 0.05, 0.32]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.13, 0.05, 0.32]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <pointLight color={color} intensity={3} distance={8} />
      </group>
    </Float>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[70, 70]} />
      <meshStandardMaterial color="#241c4a" roughness={0.95} />
    </mesh>
  )
}

export function NightSpiritsScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  const trees = useMemo(() => {
    const list: { x: number; z: number; c: string }[] = []
    let seed = 73
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    const palette = ['#c77dff', '#7209b7', '#4cc9f0', '#f72585']
    for (let i = 0; i < 16; i++) {
      const angle = rand() * Math.PI * 2
      const dist = 4 + rand() * 14
      list.push({ x: Math.cos(angle) * dist, z: Math.sin(angle) * dist - 3, c: palette[i % palette.length] })
    }
    return list
  }, [])

  const shrooms = useMemo(() => {
    const list: { x: number; z: number; c: string }[] = []
    let seed = 19
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    const palette = ['#f72585', '#4cc9f0', '#ffd166']
    for (let i = 0; i < 20; i++) {
      const angle = rand() * Math.PI * 2
      const dist = 2 + rand() * 8
      list.push({ x: Math.cos(angle) * dist, z: Math.sin(angle) * dist - 2, c: palette[i % palette.length] })
    }
    return list
  }, [])

  return (
    <>
      <Atmosphere sky="#241c4a" fogColor="#302a5e" fogNear={6} fogFar={34} />
      <GradientSky topColor="#3a2a7a" bottomColor="#f0a6d8" offset={16} exponent={0.7} />
      <ambientLight intensity={0.78} color="#c9b6ff" />
      <hemisphereLight args={['#7d5fff', '#241c4a', 0.55]} />
      <Sparkles count={160} scale={[18, 6, 18]} size={2.4} speed={0.3} color={story.colorSecondary} opacity={0.85} />

      <Ground />
      {trees.map((t, i) => (
        <GlowTree key={i} x={t.x} z={t.z} color={t.c} />
      ))}
      {shrooms.map((s, i) => (
        <GlowMushroom key={i} x={s.x} z={s.z} color={s.c} />
      ))}
      <FriendlySpirit color={story.color} />

      <CameraDrift center={[0, 1.6, -2]} radius={6 - progress * 1.6} height={2.2} speed={0.045} lookAt={[0, 1.8, -4]} bob={0.16} />
    </>
  )
}
