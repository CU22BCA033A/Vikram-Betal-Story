import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

interface Branch {
  position: [number, number, number]
  rotation: [number, number, number]
  length: number
  radius: number
}

const FOLIAGE_GREENS = ['#3fae5c', '#4fc06a', '#63cf7c', '#2e9a4a']
const BLOSSOMS = ['#ff8fb3', '#ffd166', '#ff9f5b', '#ffe08a']

/**
 * The Great Wishing Banyan Tree — the beating heart of the frame story, where
 * Betal waits every night. Designed to be a warm, colorful storybook
 * centerpiece: lush layered green canopy, scattered blossoms, warm bark, and
 * a soft magical glow — inviting rather than spooky, since our audience is kids.
 */
export function BanyanTree({ position = [0, 0, 0] as [number, number, number] }) {
  const foliageRef = useRef<THREE.Group>(null)
  const glowRef = useRef<THREE.PointLight>(null)

  const branches = useMemo(() => {
    const rand = mulberry32(42)
    const list: Branch[] = []
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2 + rand() * 0.5
      const tilt = 0.5 + rand() * 0.5
      list.push({
        position: [Math.cos(angle) * 0.3, 2.4 + rand() * 1.2, Math.sin(angle) * 0.3],
        rotation: [tilt * Math.cos(angle), angle, tilt * Math.sin(angle)],
        length: 2.2 + rand() * 1.8,
        radius: 0.14 + rand() * 0.08,
      })
    }
    return list
  }, [])

  const foliageBlobs = useMemo(() => {
    const rand = mulberry32(7)
    return Array.from({ length: 20 }).map((_, i) => ({
      position: [(rand() - 0.5) * 6.5, 4.2 + rand() * 2.6, (rand() - 0.5) * 6.5] as [number, number, number],
      scale: 1.0 + rand() * 1.4,
      color: FOLIAGE_GREENS[i % FOLIAGE_GREENS.length],
    }))
  }, [])

  const blossoms = useMemo(() => {
    const rand = mulberry32(19)
    return Array.from({ length: 26 }).map((_, i) => ({
      position: [(rand() - 0.5) * 7, 3.8 + rand() * 3.2, (rand() - 0.5) * 7] as [number, number, number],
      color: BLOSSOMS[i % BLOSSOMS.length],
      scale: 0.14 + rand() * 0.14,
    }))
  }, [])

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (foliageRef.current) foliageRef.current.rotation.y = Math.sin(t * 0.05) * 0.03
    if (glowRef.current) glowRef.current.intensity = 3 + Math.sin(t * 1.4) * 0.8
  })

  return (
    <group position={position}>
      {/* Warm magical glow pooling at the base */}
      <pointLight ref={glowRef} position={[0, 1, 0]} color="#ffd166" intensity={3} distance={9} decay={2} />

      {/* Trunk */}
      <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.95, 3.2, 12]} />
        <meshStandardMaterial color="#8a5a34" roughness={0.85} />
      </mesh>

      {/* Aerial roots */}
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2
        return (
          <mesh key={i} position={[Math.cos(a) * 0.7, 0.9, Math.sin(a) * 0.7]} rotation={[0.15, a, 0.1]} castShadow>
            <cylinderGeometry args={[0.05, 0.11, 1.8, 6]} />
            <meshStandardMaterial color="#6e4527" roughness={0.9} />
          </mesh>
        )
      })}

      {/* Branches */}
      {branches.map((b, i) => (
        <mesh key={i} position={b.position} rotation={b.rotation} castShadow>
          <cylinderGeometry args={[b.radius * 0.4, b.radius, b.length, 6]} />
          <meshStandardMaterial color="#8a5a34" roughness={0.85} />
        </mesh>
      ))}

      {/* Lush colorful foliage canopy */}
      <group ref={foliageRef}>
        {foliageBlobs.map((f, i) => (
          <mesh key={i} position={f.position} scale={f.scale} castShadow>
            <icosahedronGeometry args={[1, 1]} />
            <meshStandardMaterial color={f.color} roughness={0.75} flatShading />
          </mesh>
        ))}

        {/* Blossoms dotted through the canopy */}
        {blossoms.map((b, i) => (
          <Float key={i} speed={1.4} floatIntensity={0.6} rotationIntensity={0.3}>
            <mesh position={b.position} scale={b.scale}>
              <sphereGeometry args={[1, 8, 8]} />
              <meshStandardMaterial color={b.color} emissive={b.color} emissiveIntensity={0.3} roughness={0.4} />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Fireflies drifting through the branches */}
      <Sparkles count={90} scale={[8, 5, 8]} position={[0, 4.5, 0]} size={2.6} speed={0.35} color="#ffe08a" opacity={0.85} />
    </group>
  )
}
