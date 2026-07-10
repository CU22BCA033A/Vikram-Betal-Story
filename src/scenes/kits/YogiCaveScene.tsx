import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function CaveWalls() {
  return (
    <mesh position={[0, 7, 0]}>
      <cylinderGeometry args={[18, 18, 14, 32, 1, true]} />
      <meshStandardMaterial color="#2a1650" side={THREE.BackSide} roughness={1} />
    </mesh>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <circleGeometry args={[18, 32]} />
      <meshStandardMaterial color="#3a2166" roughness={0.9} />
    </mesh>
  )
}

function MysticFire({ intensity }: { intensity: number }) {
  const flame = useRef<THREE.Mesh>(null)
  const light = useRef<THREE.PointLight>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const flicker = 1 + Math.sin(t * 9) * 0.12 + Math.sin(t * 21) * 0.08
    if (flame.current) flame.current.scale.set(flicker, flicker * (1 + intensity * 0.4), flicker)
    if (light.current) light.current.intensity = (5 + intensity * 4) * flicker
  })
  return (
    <group position={[0, 0, -4]}>
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.3, 1.5, 0.6, 16]} />
        <meshStandardMaterial color="#4b2a7a" roughness={0.8} />
      </mesh>
      <mesh ref={flame} position={[0, 1.3, 0]}>
        <coneGeometry args={[0.6, 1.6, 10]} />
        <meshBasicMaterial color="#c77dff" toneMapped={false} transparent opacity={0.85} />
      </mesh>
      <pointLight ref={light} position={[0, 1.6, 0]} color="#c77dff" intensity={6} distance={16} decay={2} />
      <Sparkles count={50} scale={[2, 3, 2]} position={[0, 1.3, 0]} size={2.4} speed={0.7} color="#e0aaff" opacity={0.85} />
    </group>
  )
}

function YogiFigure({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (group.current) group.current.rotation.y = Math.sin(clock.elapsedTime * 0.3) * 0.15
  })
  const eyeColor = progress > 0.6 ? '#ff4d6d' : '#ffd166'
  return (
    <group ref={group} position={[0, 0, -7]}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <coneGeometry args={[0.75, 2.4, 10]} />
        <meshStandardMaterial color="#1a1030" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.7, 0]} castShadow>
        <sphereGeometry args={[0.32, 14, 14]} />
        <meshStandardMaterial color="#d9a66b" roughness={0.6} />
      </mesh>
      <mesh position={[-0.11, 2.75, 0.27]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color={eyeColor} toneMapped={false} />
      </mesh>
      <mesh position={[0.11, 2.75, 0.27]}>
        <sphereGeometry args={[0.035, 8, 8]} />
        <meshBasicMaterial color={eyeColor} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 2.7, 0.6]} color={eyeColor} intensity={progress > 0.6 ? 3 : 1} distance={6} />
    </group>
  )
}

function EnergyRings({ color }: { color: string }) {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <Float key={i} speed={1 + i * 0.3} floatIntensity={0.3} rotationIntensity={1.4}>
          <mesh position={[0, 1.5 + i * 0.5, -4]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.4 + i * 0.4, 0.03, 8, 32]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} transparent opacity={0.6} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

export function YogiCaveScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  return (
    <>
      <Atmosphere sky="#2a1650" fogColor="#3a2166" fogNear={6} fogFar={30} />
      <GradientSky topColor="#3a1d6e" bottomColor="#c77dff" offset={14} exponent={0.7} />
      <ambientLight intensity={0.7} color="#c9a6ff" />
      <hemisphereLight args={['#c77dff', '#2a1650', 0.5]} />
      <Sparkles count={110} scale={[16, 6, 16]} size={2.2} speed={0.3} color={story.colorSecondary} opacity={0.7} />

      <CaveWalls />
      <Ground />
      <MysticFire intensity={progress} />
      <YogiFigure progress={progress} />
      <EnergyRings color={story.colorSecondary} />

      <CameraDrift center={[0, 1.8, -3]} radius={6.5 - progress * 2.5} height={2.4} speed={0.05} lookAt={[0, 2, -6]} bob={0.14} />
    </>
  )
}
