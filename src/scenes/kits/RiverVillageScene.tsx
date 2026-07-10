import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, MeshDistortMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function River() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <planeGeometry args={[16, 80]} />
      <MeshDistortMaterial color="#4cc9f0" distort={0.28} speed={1.4} roughness={0.1} metalness={0.3} transparent opacity={0.92} />
    </mesh>
  )
}

function Bank({ side }: { side: 1 | -1 }) {
  return (
    <mesh position={[side * 13, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 80]} />
      <meshStandardMaterial color="#6dc26f" roughness={0.95} />
    </mesh>
  )
}

function Reed({ x, z }: { x: number; z: number }) {
  const ref = useRef<THREE.Group>(null)
  const offset = useMemo(() => Math.random() * 10, [])
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 1.2 + offset) * 0.15
  })
  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.02, 0.03, 1, 5]} />
        <meshStandardMaterial color="#57cc99" />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <capsuleGeometry args={[0.04, 0.16, 4, 6]} />
        <meshStandardMaterial color="#8a5a34" />
      </mesh>
    </group>
  )
}

function Hut({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.9, 0.95, 1.2, 12]} />
        <meshStandardMaterial color="#e8c98a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[1.15, 1.1, 12]} />
        <meshStandardMaterial color="#c17a3d" roughness={0.85} />
      </mesh>
      <mesh position={[0.5, 0.55, 0.86]}>
        <planeGeometry args={[0.3, 0.4]} />
        <meshBasicMaterial color="#ffe08a" toneMapped={false} />
      </mesh>
    </group>
  )
}

function Boat({ color }: { color: string }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (ref.current) {
      ref.current.position.y = 0.12 + Math.sin(t * 1.4) * 0.05
      ref.current.rotation.z = Math.sin(t * 1.1) * 0.05
    }
  })
  return (
    <group ref={ref} position={[1.5, 0.12, -2]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.35, 1.3, 4, 10]} />
        <meshStandardMaterial color="#a9683a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 1, 6]} />
        <meshStandardMaterial color="#6b4527" />
      </mesh>
      <mesh position={[0.25, 0.75, 0]} rotation={[0, 0, -0.15]}>
        <planeGeometry args={[0.5, 0.6]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Dragonflies() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Float key={i} speed={2 + i} floatIntensity={1.2} rotationIntensity={0.4}>
          <mesh position={[Math.sin(i * 2) * 3, 1.5 + i * 0.3, Math.cos(i * 2) * 3 - 1]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#4cc9f0" emissive="#4cc9f0" emissiveIntensity={0.5} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

export function RiverVillageScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)
  const reeds = useMemo(() => {
    const list: { x: number; z: number }[] = []
    let seed = 44
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    for (let i = 0; i < 20; i++) {
      const side = rand() > 0.5 ? 1 : -1
      list.push({ x: side * (7.2 + rand() * 1.5), z: (rand() - 0.5) * 20 })
    }
    return list
  }, [])

  return (
    <>
      <Atmosphere sky="#bfe8f8" fogColor="#d9f0fb" fogNear={12} fogFar={48} />
      <GradientSky topColor="#4cc9f0" bottomColor="#fff9ec" offset={10} exponent={0.7} />
      <ambientLight intensity={0.9} color="#fff6e0" />
      <directionalLight position={[6, 12, 4]} intensity={1.2} color="#fff2cf" castShadow />
      <hemisphereLight args={['#bfe8f8', '#6dc26f', 0.6]} />
      <Sparkles count={70} scale={[16, 4, 16]} size={2} speed={0.3} color={story.colorSecondary} opacity={0.5} />

      <River />
      <Bank side={1} />
      <Bank side={-1} />
      {reeds.map((r, i) => (
        <Reed key={i} x={r.x} z={r.z} />
      ))}
      <Hut x={9} z={-3} />
      <Hut x={-9.5} z={2} />
      <Boat color={story.color} />
      <Dragonflies />

      <CameraDrift center={[0, 1.4, -1]} radius={6 - progress * 1.5} height={2.2} speed={0.04} lookAt={[0, 0.8, -1.5]} bob={0.15} />
    </>
  )
}
