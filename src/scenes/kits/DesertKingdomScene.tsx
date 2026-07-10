import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function Dune({ x, z, scale }: { x: number; z: number; scale: [number, number, number] }) {
  return (
    <mesh position={[x, -scale[1] * 0.55, z]} scale={scale} receiveShadow>
      <sphereGeometry args={[1, 24, 24]} />
      <meshStandardMaterial color="#f0b85e" roughness={1} />
    </mesh>
  )
}

function Sun() {
  return (
    <group position={[-14, 5, -26]}>
      <mesh>
        <sphereGeometry args={[2.4, 24, 24]} />
        <meshBasicMaterial color="#fff0c0" toneMapped={false} />
      </mesh>
      <pointLight color="#ffb347" intensity={25} distance={70} decay={2} />
    </group>
  )
}

function MirageCity({ shimmer }: { shimmer: number }) {
  const group = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (group.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 1.4) * 0.015 * (1 + shimmer)
      group.current.scale.set(s, 1, s)
    }
  })
  return (
    <group ref={group} position={[6, 0, -30]}>
      {[0, 1, 2, 3, 4].map((i) => {
        const x = (i - 2) * 3.4
        const h = 3 + (i % 3) * 1.6
        return (
          <group key={i} position={[x, 0, (i % 2) * 2]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[1.8, h, 1.8]} />
              <meshStandardMaterial color="#f0c877" emissive="#f0c877" emissiveIntensity={0.25} roughness={0.6} />
            </mesh>
            <mesh position={[0, h + 0.9, 0]}>
              <coneGeometry args={[1.3, 1.8, 4]} />
              <meshStandardMaterial color="#ffe0a3" emissive="#ffe0a3" emissiveIntensity={0.4} roughness={0.4} metalness={0.4} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function CarpetTent({ color, colorSecondary }: { color: string; colorSecondary: string }) {
  return (
    <group position={[0, 0, -1.5]}>
      <mesh position={[0, 1, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.2, 2, 4]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.6, 24]} />
        <meshStandardMaterial color={colorSecondary} roughness={0.7} />
      </mesh>
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <meshStandardMaterial color="#f6cd85" roughness={1} />
    </mesh>
  )
}

export function DesertKingdomScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  const dunes = useMemo(() => {
    const list: { x: number; z: number; scale: [number, number, number] }[] = []
    let seed = 91
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    for (let i = 0; i < 18; i++) {
      const angle = rand() * Math.PI * 2
      const dist = 4 + rand() * 16
      const r = 2 + rand() * 3
      list.push({ x: Math.cos(angle) * dist, z: Math.sin(angle) * dist - 4, scale: [r, r * (0.35 + rand() * 0.2), r] })
    }
    return list
  }, [])

  return (
    <>
      <Atmosphere sky="#ffdca0" fogColor="#ffe0b3" fogNear={10} fogFar={44} />
      <GradientSky topColor="#ffb347" bottomColor="#fff0d0" offset={12} exponent={0.7} />
      <ambientLight intensity={0.9} color="#fff0d0" />
      <directionalLight position={[-10, 6, -14]} intensity={1.4} color="#ffdca0" castShadow />
      <hemisphereLight args={['#ffe9c2', '#c98a3a', 0.55]} />
      <Sparkles count={90} scale={[18, 4, 18]} size={1.4} speed={0.4} color={story.colorSecondary} opacity={0.45} />

      <Ground />
      {dunes.map((d, i) => (
        <Dune key={i} x={d.x} z={d.z} scale={d.scale} />
      ))}
      <Sun />
      <MirageCity shimmer={progress} />
      <CarpetTent color={story.color} colorSecondary={story.colorSecondary} />

      <CameraDrift center={[0, 1.6, -1]} radius={7 - progress * 2} height={2.6} speed={0.04} lookAt={[0, 1.4, -3]} bob={0.16} />
    </>
  )
}
