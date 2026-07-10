import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

const FLOWER_COLORS = ['#f9a8d4', '#a78bfa', '#67e8f9', '#fde68a', '#fca5a5']

function scatter(seed: number, count: number, radius: number, exclude = 2.5) {
  let s = seed
  const rand = () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff
    return (s % 1000) / 1000
  }
  const list: { x: number; z: number; c: string }[] = []
  while (list.length < count) {
    const x = (rand() - 0.5) * radius * 2
    const z = (rand() - 0.5) * radius * 2
    if (Math.hypot(x, z) < exclude) continue
    list.push({ x, z, c: FLOWER_COLORS[Math.floor(rand() * FLOWER_COLORS.length)] })
  }
  return list
}

function Flower({ x, z, color }: { x: number; z: number; color: string }) {
  const ref = useRef<THREE.Group>(null)
  const offset = useMemo(() => Math.random() * 10, [])
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.8 + offset) * 0.15
  })
  return (
    <group ref={ref} position={[x, 0, z]}>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.5, 5]} />
        <meshStandardMaterial color="#3f7a3f" />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} roughness={0.4} />
      </mesh>
    </group>
  )
}

function Fountain() {
  return (
    <group position={[0, 0, -2]}>
      <mesh position={[0, 0.25, 0]} receiveShadow>
        <cylinderGeometry args={[1.4, 1.5, 0.5, 20]} />
        <meshStandardMaterial color="#fff6e8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.06, 20]} />
        <MeshDistortMaterial color="#7dd3fc" distort={0.3} speed={2} transparent opacity={0.85} roughness={0.1} metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.12, 0.16, 0.8, 10]} />
        <meshStandardMaterial color="#fff6e8" roughness={0.7} />
      </mesh>
      <pointLight position={[0, 1.2, 0]} color="#a5f3fc" intensity={2} distance={8} />
    </group>
  )
}

function Bird({ radius, height, speed, color }: { radius: number; height: number; speed: number; color: string }) {
  const group = useRef<THREE.Group>(null)
  const wingL = useRef<THREE.Mesh>(null)
  const wingR = useRef<THREE.Mesh>(null)
  const t0 = useRef(Math.random() * 10)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed + t0.current
    if (group.current) {
      group.current.position.set(Math.cos(t) * radius, height + Math.sin(t * 2) * 0.3, Math.sin(t) * radius)
      group.current.rotation.y = -t + Math.PI / 2
    }
    const flap = Math.sin(clock.elapsedTime * 12) * 0.6
    if (wingL.current) wingL.current.rotation.z = flap
    if (wingR.current) wingR.current.rotation.z = -flap
  })

  return (
    <group ref={group}>
      <mesh>
        <coneGeometry args={[0.06, 0.22, 6]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh ref={wingL} position={[0.08, 0, 0]}>
        <planeGeometry args={[0.2, 0.06]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={wingR} position={[-0.08, 0, 0]}>
        <planeGeometry args={[0.2, 0.06]} />
        <meshStandardMaterial color={color} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80]} />
      <meshStandardMaterial color="#6dc26f" roughness={1} />
    </mesh>
  )
}

export function MagicGardenScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)
  const flowers = useMemo(() => scatter(58, 60, 14), [])

  return (
    <>
      <Atmosphere sky="#e8d9fb" fogColor="#e8d9fb" fogNear={10} fogFar={40} />
      <GradientSky topColor="#c9a6ff" bottomColor="#fff0f8" offset={12} exponent={0.7} />
      <ambientLight intensity={0.9} color="#fff3e0" />
      <directionalLight position={[6, 10, 4]} intensity={1.15} color="#ffe9c4" castShadow />
      <hemisphereLight args={['#fbe4ff', '#4d8b4f', 0.65]} />
      <Sparkles count={140} scale={[16, 5, 16]} size={2} speed={0.3} color={story.colorSecondary} opacity={0.7} />

      <Ground />
      <Fountain />
      {flowers.map((f, i) => (
        <Flower key={i} x={f.x} z={f.z} color={f.c} />
      ))}

      <Bird radius={5} height={2.6} speed={0.3} color="#fca5a5" />
      <Bird radius={4} height={3.2} speed={-0.22} color="#93c5fd" />
      <Bird radius={6.5} height={2.2} speed={0.18} color="#fde68a" />

      {Array.from({ length: 6 }).map((_, i) => (
        <Float key={i} speed={1 + i * 0.1} floatIntensity={1} rotationIntensity={0.2}>
          <mesh position={[Math.sin(i) * 5, 2 + (i % 3) * 0.6, Math.cos(i) * 5]}>
            <sphereGeometry args={[0.08, 10, 10]} />
            <meshBasicMaterial color={FLOWER_COLORS[i % FLOWER_COLORS.length]} toneMapped={false} />
          </mesh>
        </Float>
      ))}

      <CameraDrift center={[0, 1.4, -1]} radius={6.5 - progress * 1.5} height={2.4} speed={0.04} lookAt={[0, 1.2, -1.5]} bob={0.18} />
    </>
  )
}
