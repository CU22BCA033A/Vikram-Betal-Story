import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function scatter(seed: number, count: number, radius: number, exclude = 3) {
  let s = seed
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return (s % 1000) / 1000
  }
  const list: { x: number; z: number; scale: number; kind: number }[] = []
  while (list.length < count) {
    const x = (rand() - 0.5) * radius * 2
    const z = (rand() - 0.5) * radius * 2
    if (Math.hypot(x, z) < exclude) continue
    list.push({ x, z, scale: 0.8 + rand() * 0.9, kind: Math.floor(rand() * 2) })
  }
  return list
}

function PineTree({ x, z, scale }: { x: number; z: number; scale: number }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.14, 1.8, 6]} />
        <meshStandardMaterial color="#8a5a34" roughness={0.9} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[0, 1.7 + i * 0.9, 0]} castShadow>
          <coneGeometry args={[1.1 - i * 0.25, 1.3, 8]} />
          <meshStandardMaterial color={i === 2 ? '#57cc99' : '#43a86a'} roughness={0.85} />
        </mesh>
      ))}
    </group>
  )
}

function RoundTree({ x, z, scale }: { x: number; z: number; scale: number }) {
  const leafColors = ['#ffb3d9', '#ffd166', '#ff9f5b']
  const color = leafColors[Math.floor(Math.abs(x * z)) % leafColors.length]
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.15, 1.4, 6]} />
        <meshStandardMaterial color="#8a5a34" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.8, 0]} castShadow>
        <sphereGeometry args={[1, 10, 10]} />
        <meshStandardMaterial color={color} roughness={0.8} flatShading />
      </mesh>
    </group>
  )
}

function Mushrooms() {
  const spots = useMemo(() => scatter(31, 14, 8, 2), [])
  return (
    <>
      {spots.map((s, i) => (
        <group key={i} position={[s.x, 0, s.z]} scale={s.scale * 0.5}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 0.3, 6]} />
            <meshStandardMaterial color="#fff6e8" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.32, 0]}>
            <sphereGeometry args={[0.16, 8, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#ff6b6b' : '#f72585'} emissive={i % 2 === 0 ? '#ff6b6b' : '#f72585'} emissiveIntensity={0.25} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </>
  )
}

function Creek() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[4, 0.02, 3]}>
      <planeGeometry args={[3.2, 22]} />
      <MeshDistortMaterial color="#4cc9f0" distort={0.3} speed={1.6} roughness={0.15} metalness={0.3} transparent opacity={0.9} />
    </mesh>
  )
}

function Rabbit() {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.position.set(Math.sin(t * 0.4) * 3, Math.abs(Math.sin(t * 4)) * 0.15, Math.cos(t * 0.4) * 3 - 1)
      ref.current.rotation.y = -t * 0.4 + Math.PI / 2
    }
  })
  return (
    <group ref={ref}>
      <mesh castShadow>
        <capsuleGeometry args={[0.13, 0.2, 4, 8]} />
        <meshStandardMaterial color="#fff6e8" roughness={0.8} />
      </mesh>
      <mesh position={[0.16, 0.06, 0]}>
        <sphereGeometry args={[0.11, 10, 10]} />
        <meshStandardMaterial color="#fff6e8" roughness={0.8} />
      </mesh>
      <mesh position={[0.13, 0.2, -0.04]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.03, 0.14, 4, 6]} />
        <meshStandardMaterial color="#ffd6e8" roughness={0.8} />
      </mesh>
      <mesh position={[0.13, 0.2, 0.04]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.03, 0.14, 4, 6]} />
        <meshStandardMaterial color="#ffd6e8" roughness={0.8} />
      </mesh>
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#5bb567" roughness={0.95} />
    </mesh>
  )
}

export function EnchantedForestScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)
  const pines = useMemo(() => scatter(21, 22, 20, 4), [])
  const round = useMemo(() => scatter(58, 10, 16, 4), [])

  return (
    <>
      <Atmosphere sky="#bfe9d4" fogColor="#cdf0dc" fogNear={8} fogFar={38} />
      <GradientSky topColor="#57cc99" bottomColor="#e8fff0" offset={12} exponent={0.7} />
      <ambientLight intensity={0.85} color="#f0fff2" />
      <directionalLight position={[6, 10, 4]} intensity={1.1} color="#fff6d9" castShadow />
      <hemisphereLight args={['#bfe9d4', '#3a8a4a', 0.6]} />
      <Sparkles count={100} scale={[16, 4, 16]} size={1.8} speed={0.2} color={story.colorSecondary} opacity={0.6} />

      <Ground />
      {pines.map((t, i) => (
        <PineTree key={`p${i}`} x={t.x} z={t.z} scale={t.scale} />
      ))}
      {round.map((t, i) => (
        <RoundTree key={`r${i}`} x={t.x} z={t.z} scale={t.scale} />
      ))}
      <Mushrooms />
      <Creek />
      <Rabbit />

      <CameraDrift center={[0, 1.3, -1]} radius={5.5 - progress * 1.5} height={2} speed={0.045} lookAt={[0, 1, -1.5]} bob={0.14} />
    </>
  )
}
