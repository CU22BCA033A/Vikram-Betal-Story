import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from '../shared/Atmosphere'
import { CameraDrift } from '../shared/CameraDrift'
import { GradientSky } from '../shared/GradientSky'
import { Torch } from '../shared/Torch'
import { useStoryProgress } from '../shared/useStoryProgress'
import type { StoryId } from '../../data/stories'

function Pillar({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.38, 4, 12]} />
        <meshStandardMaterial color="#f6d9a8" roughness={0.75} />
      </mesh>
      <mesh position={[0, 4.15, 0]}>
        <torusGeometry args={[0.42, 0.1, 8, 16]} />
        <meshStandardMaterial color="#ffb703" roughness={0.5} metalness={0.4} />
      </mesh>
      {/* marigold garland */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[0, 3.6 - i * 0.22, 0.4]}>
          <sphereGeometry args={[0.09, 8, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#ff9f1c' : '#ffd166'} emissive={i % 2 === 0 ? '#ff9f1c' : '#ffd166'} emissiveIntensity={0.3} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}

function GentleDeity({ intensity }: { intensity: number }) {
  const haloRef = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (haloRef.current) {
      const pulse = 0.8 + Math.sin(clock.elapsedTime * 1.4) * 0.2 * (0.5 + intensity)
      haloRef.current.scale.setScalar(pulse)
    }
  })
  return (
    <group position={[0, 0, -5]}>
      <mesh position={[0, 0.4, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[1.1, 1.3, 0.8, 10]} />
        <meshStandardMaterial color="#f6d9a8" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.7, 0]} castShadow>
        <capsuleGeometry args={[0.48, 1.4, 4, 12]} />
        <meshStandardMaterial color="#ffd98a" roughness={0.5} metalness={0.15} />
      </mesh>
      <mesh position={[0, 2.75, 0]} castShadow>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshStandardMaterial color="#ffe0a3" roughness={0.5} />
      </mesh>
      <mesh ref={haloRef} position={[0, 2.8, -0.25]}>
        <torusGeometry args={[0.55, 0.06, 8, 24]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffd166" emissiveIntensity={0.8} metalness={0.6} roughness={0.2} />
      </mesh>
      <pointLight position={[0, 2.6, 1]} color="#ffd98a" intensity={2.5 + intensity * 2} distance={10} decay={2} />
      <Sparkles count={40} scale={[2, 2.5, 2]} position={[0, 2, 0.5]} size={2} speed={0.4} color="#fff3b0" opacity={0.7} />
    </group>
  )
}

function Altar() {
  return (
    <mesh position={[0, 0.3, -1.5]} castShadow receiveShadow>
      <boxGeometry args={[1.6, 0.6, 1]} />
      <meshStandardMaterial color="#f6d9a8" roughness={0.8} />
    </mesh>
  )
}

function FloatingLanterns() {
  return (
    <>
      {[-3, -1, 1, 3].map((x, i) => (
        <Float key={i} speed={1 + i * 0.15} floatIntensity={0.8} rotationIntensity={0.15}>
          <mesh position={[x, 2.2 + (i % 2) * 0.5, 1.5]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial color="#ffb703" emissive="#ffb703" emissiveIntensity={0.6} roughness={0.4} />
          </mesh>
        </Float>
      ))}
    </>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#e8c384" roughness={0.9} />
    </mesh>
  )
}

export function TempleShrineScene({ storyId }: { storyId: StoryId }) {
  const { story, progress } = useStoryProgress(storyId)

  return (
    <>
      <Atmosphere sky="#ffd9a0" fogColor="#ffe0b3" fogNear={6} fogFar={30} />
      <GradientSky topColor="#ff9f5b" bottomColor="#ffe8c2" offset={10} exponent={0.65} />
      <ambientLight intensity={0.85} color="#fff0d0" />
      <hemisphereLight args={['#ffe8c2', '#c98a3a', 0.55]} />
      <Sparkles count={70} scale={[12, 5, 12]} size={1.8} speed={0.2} color={story.colorSecondary} opacity={0.5} />

      <Ground />
      <GentleDeity intensity={progress} />
      <Altar />
      <FloatingLanterns />

      {[-3, -1.5, 1.5, 3].map((x, i) => (
        <Pillar key={i} x={x} z={-2 - (i % 2)} />
      ))}
      {[-2.2, 2.2].map((x, i) => (
        <Torch key={i} position={[x, 0, 0.5]} height={0.9} color="#ffb703" />
      ))}
      {[-4, 4].map((x, i) => (
        <Torch key={`b${i}`} position={[x, 0, -6]} height={1.4} color="#ffb703" />
      ))}

      <CameraDrift center={[0, 1.6, -3]} radius={6 - progress * 2} height={2.2} speed={0.045} lookAt={[0, 2, -5]} bob={0.1} />
    </>
  )
}
