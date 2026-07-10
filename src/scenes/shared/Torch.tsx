import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import * as THREE from 'three'

interface TorchProps {
  position: [number, number, number]
  height?: number
  color?: string
}

/** A flickering torch: pole + emissive flame blob + light + rising embers. Reused across fire-lit story worlds. */
export function Torch({ position, height = 1.6, color = '#ff8a3d' }: TorchProps) {
  const flame = useRef<THREE.Mesh>(null)
  const light = useRef<THREE.PointLight>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const flicker = 0.8 + Math.sin(t * 13 + position[0]) * 0.12 + Math.sin(t * 27 + position[2]) * 0.08
    if (flame.current) flame.current.scale.setScalar(flicker)
    if (light.current) light.current.intensity = 3.2 * flicker
  })

  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.04, 0.05, height, 6]} />
        <meshStandardMaterial color="#2b1c12" roughness={0.9} />
      </mesh>
      <mesh ref={flame} position={[0, height + 0.12, 0]}>
        <coneGeometry args={[0.13, 0.34, 8]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <pointLight ref={light} position={[0, height + 0.2, 0]} color={color} intensity={3} distance={5} decay={2} />
      <Sparkles count={8} scale={[0.3, 0.6, 0.3]} position={[0, height + 0.3, 0]} size={1.5} speed={0.6} color={color} opacity={0.7} />
    </group>
  )
}
