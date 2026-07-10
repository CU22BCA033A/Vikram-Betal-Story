import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function GoldStatue({ angle, radius, awake, color }: { angle: number; radius: number; awake: boolean; color: string }) {
  const eye = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (eye.current) {
      const m = eye.current.material as THREE.MeshBasicMaterial
      const pulse = awake ? 0.7 + Math.sin(clock.elapsedTime * 3 + angle) * 0.3 : 0.3
      m.color.setScalar(pulse)
    }
  })
  const x = Math.cos(angle) * radius
  const z = Math.sin(angle) * radius
  return (
    <group position={[x, 0, z]} rotation={[0, -angle + Math.PI / 2, 0]}>
      <mesh position={[0, 0.9, 0]} castShadow>
        <capsuleGeometry args={[0.28, 1.1, 4, 10]} />
        <meshStandardMaterial color="#e8c877" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.75, 0]} castShadow>
        <sphereGeometry args={[0.2, 14, 14]} />
        <meshStandardMaterial color="#ffe6a0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh ref={eye} position={[0, 1.78, 0.18]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Throne({ color }: { color: string }) {
  return (
    <group position={[0, 0, -3.6]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[1.4, 0.3, 1.1]} />
        <meshStandardMaterial color="#e8c877" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.4, -0.5]} castShadow>
        <boxGeometry args={[1.4, 1.8, 0.2]} />
        <meshStandardMaterial color="#ffe6a0" metalness={0.85} roughness={0.2} />
      </mesh>
      {[-0.75, 0.75].map((x, i) => (
        <mesh key={i} position={[x, 0.8, 0]} castShadow>
          <boxGeometry args={[0.15, 0.7, 1]} />
          <meshStandardMaterial color="#e8c877" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[0, 2.15, -0.48]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.1} roughness={0.1} metalness={0.3} />
      </mesh>
      <pointLight position={[0, 2.15, 0]} color={color} intensity={2.5} distance={8} />
    </group>
  )
}

function CoinPile({ x, z }: { x: number; z: number }) {
  const coins = useMemo(
    () =>
      Array.from({ length: 10 }).map((_, i) => ({
        y: i * 0.03,
        r: 0.35 - i * 0.015,
        rot: Math.random() * Math.PI,
      })),
    [],
  )
  return (
    <group position={[x, 0, z]}>
      {coins.map((c, i) => (
        <mesh key={i} position={[0, c.y + 0.02, 0]} rotation={[0, c.rot, 0.05]}>
          <cylinderGeometry args={[c.r, c.r, 0.03, 16]} />
          <meshStandardMaterial color="#ffd166" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function FloatingGems() {
  const gemColors = ['#f72585', '#4cc9f0', '#57cc99', '#ff9f1c']
  return (
    <>
      {gemColors.map((c, i) => (
        <Float key={i} speed={1.2 + i * 0.1} floatIntensity={0.8} rotationIntensity={0.6}>
          <mesh position={[Math.sin(i * 2) * 5, 2.4 + i * 0.3, Math.cos(i * 2) * 5]}>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.6} roughness={0.2} metalness={0.4} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function VaultWalls() {
  return (
    <mesh position={[0, 6, 0]}>
      <cylinderGeometry args={[16, 16, 12, 32, 1, true]} />
      <meshStandardMaterial color="#8a6135" side={THREE.BackSide} roughness={0.9} />
    </mesh>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[16, 32]} />
      <meshStandardMaterial color="#a87b3f" roughness={0.85} metalness={0.2} />
    </mesh>
  )
}

export function TreasuryVaultScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)
  const statueCount = 8
  const awakeCount = Math.round(progress * statueCount)

  return (
    <>
      <Atmosphere sky="#3a2a15" fogColor="#4a3620" fogNear={8} fogFar={30} />
      <ambientLight intensity={0.88} color="#ffdca0" />
      <hemisphereLight args={['#ffe6a0', '#8a6135', 0.55]} />
      <pointLight position={[0, 9, 0]} color="#ffe6a0" intensity={6} distance={24} decay={2} />
      <Sparkles count={100} scale={[12, 5, 12]} size={1.6} speed={0.2} color={story.color} opacity={0.55} />

      <VaultWalls />
      <Ground />
      <Throne color={story.colorSecondary} />
      <FloatingGems />

      {Array.from({ length: statueCount }).map((_, i) => (
        <GoldStatue key={i} angle={(i / statueCount) * Math.PI * 2} radius={4.4} awake={i < awakeCount} color={story.colorSecondary} />
      ))}

      <CoinPile x={-2.5} z={1.5} />
      <CoinPile x={2.8} z={0.8} />
      <CoinPile x={1.6} z={2.6} />

      <CameraDrift center={[0, 1.8, -1]} radius={5.5 - progress * 1.5} height={2.4} speed={0.04} lookAt={[0, 1.8, -3]} bob={0.12} />
    </>
  )
}
