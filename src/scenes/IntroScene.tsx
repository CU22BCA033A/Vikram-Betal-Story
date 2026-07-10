import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Float } from '@react-three/drei'
import * as THREE from 'three'
import { Atmosphere } from './shared/Atmosphere'
import { CameraDrift } from './shared/CameraDrift'
import { BanyanTree } from './shared/BanyanTree'
import { FloatingVikramBetal } from './shared/VikramBetal'
import { GradientSky } from './shared/GradientSky'
import { useStore } from '../store/useStore'
import { INTRO_NARRATION } from '../data/stories'

function MagicalSun() {
  return (
    <group position={[-10, 8, -16]}>
      <mesh>
        <sphereGeometry args={[2.2, 24, 24]} />
        <meshBasicMaterial color="#fff2b0" toneMapped={false} />
      </mesh>
      <pointLight color="#ffd98a" intensity={35} distance={70} decay={2} />
    </group>
  )
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[80, 80, 1, 1]} />
      <meshStandardMaterial color="#4a9950" roughness={0.95} />
    </mesh>
  )
}

const FLOWER_COLORS = ['#ff6b6b', '#ffd166', '#4cc9f0', '#f72585', '#ffffff']

function FlowerPatch() {
  const flowers = useMemo(() => {
    const list: { pos: [number, number, number]; color: string; scale: number }[] = []
    let seed = 11
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    for (let i = 0; i < 40; i++) {
      const angle = rand() * Math.PI * 2
      const dist = 3.5 + rand() * 11
      list.push({
        pos: [Math.cos(angle) * dist, 0, Math.sin(angle) * dist],
        color: FLOWER_COLORS[i % FLOWER_COLORS.length],
        scale: 0.7 + rand() * 0.6,
      })
    }
    return list
  }, [])

  return (
    <>
      {flowers.map((f, i) => (
        <group key={i} position={f.pos} scale={f.scale}>
          <mesh position={[0, 0.18, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.36, 5]} />
            <meshStandardMaterial color="#2f7a3a" />
          </mesh>
          <mesh position={[0, 0.38, 0]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color={f.color} emissive={f.color} emissiveIntensity={0.35} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </>
  )
}

function FairytaleCastle() {
  const towerColors = ['#ff8fab', '#4cc9f0', '#ffd166']
  return (
    <group position={[11, 0, -22]}>
      {[0, 1, 2].map((i) => (
        <group key={i} position={[i * 3.2 - 3.2, 0, i % 2 === 0 ? 0 : 1.5]}>
          <mesh position={[0, 2, 0]} castShadow>
            <cylinderGeometry args={[1.05, 1.15, 4, 12]} />
            <meshStandardMaterial color="#fef6e4" roughness={0.8} />
          </mesh>
          <mesh position={[0, 4.4, 0]}>
            <coneGeometry args={[1.35, 1.6, 12]} />
            <meshStandardMaterial color={towerColors[i]} roughness={0.6} />
          </mesh>
          <mesh position={[0.62, 2.2, 0.9]}>
            <planeGeometry args={[0.3, 0.4]} />
            <meshBasicMaterial color="#ffe08a" toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function BetalHangingFromTree({ visible }: { visible: boolean }) {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.6) * 0.08
  })
  if (!visible) return null
  return (
    <group ref={ref} position={[0.6, 3.6, 0.4]} rotation={[Math.PI, 0, 0]}>
      <mesh>
        <sphereGeometry args={[0.17, 12, 12]} />
        <meshStandardMaterial color="#9d7fd6" roughness={0.65} />
      </mesh>
      <mesh position={[0, -0.28, 0]}>
        <capsuleGeometry args={[0.1, 0.35, 4, 8]} />
        <meshStandardMaterial color="#7c5cbc" roughness={0.65} />
      </mesh>
      <mesh position={[-0.06, -0.1, -0.13]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshBasicMaterial color="#5eead4" />
      </mesh>
      <mesh position={[0.06, -0.1, -0.13]}>
        <sphereGeometry args={[0.025, 6, 6]} />
        <meshBasicMaterial color="#5eead4" />
      </mesh>
    </group>
  )
}

export function IntroScene() {
  const narrationIndex = useStore((s) => s.narrationIndex)
  const progress = narrationIndex / (INTRO_NARRATION.length - 1)

  const betalStillOnTree = progress < 0.55
  const pairVisible = progress >= 0.45

  return (
    <>
      <Atmosphere sky="#ffcaa8" fogColor="#ffd9b3" fogNear={16} fogFar={55} />
      <GradientSky topColor="#7b5ea7" bottomColor="#ffcaa8" offset={8} exponent={0.65} />
      <ambientLight intensity={0.85} color="#fff0e0" />
      <hemisphereLight args={['#ffe8c2', '#4a9950', 0.7]} />
      <MagicalSun />
      <Sparkles count={100} scale={[18, 6, 18]} size={2.6} speed={0.3} color="#ffe08a" opacity={0.75} />

      <Ground />
      <FlowerPatch />
      <FairytaleCastle />
      <BanyanTree position={[0, 0, 0]} />
      <BetalHangingFromTree visible={betalStillOnTree} />

      {pairVisible && (
        <Float speed={1.2} floatIntensity={0.4} rotationIntensity={0.1}>
          <FloatingVikramBetal position={[2.2, 0, 2.6]} facing={0.6} scale={1.05} />
        </Float>
      )}

      <CameraDrift
        center={[0, 1, 0]}
        radius={7 - progress * 3}
        height={2.6 - progress * 0.8}
        speed={0.045}
        lookAt={[0, 2, 0]}
        bob={0.12}
      />
    </>
  )
}
