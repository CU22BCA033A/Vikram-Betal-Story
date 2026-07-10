import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Float } from '@react-three/drei'

interface VikramBetalProps {
  position?: [number, number, number]
  scale?: number
  facing?: number
}

/**
 * Stylized low-poly silhouette of King Vikram carrying Betal over his shoulder.
 * Deliberately iconic/simplified (capsules + cones) rather than realistic —
 * reads as a strong silhouette from a distance across every environment.
 */
export function VikramBetal({ position = [0, 0, 0], scale = 1, facing = 0 }: VikramBetalProps) {
  const group = useRef<THREE.Group>(null)
  const cape = useRef<THREE.Mesh>(null)
  const betalWing = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    if (group.current) {
      group.current.position.y = position[1] + Math.sin(t * 0.9) * 0.04
    }
    if (cape.current) {
      cape.current.rotation.x = -0.15 + Math.sin(t * 1.3) * 0.05
    }
    if (betalWing.current) {
      betalWing.current.rotation.z = Math.sin(t * 2.4) * 0.25
    }
  })

  return (
    <group ref={group} position={position} scale={scale} rotation={[0, facing, 0]}>
      {/* Vikram body — bright royal blue tunic with a golden sash */}
      <mesh position={[0, 1.05, 0]} castShadow>
        <capsuleGeometry args={[0.26, 0.7, 4, 8]} />
        <meshStandardMaterial color="#2a5db0" roughness={0.5} metalness={0.15} />
      </mesh>
      <mesh position={[0, 0.95, 0]} rotation={[0, 0, 0.55]}>
        <torusGeometry args={[0.27, 0.045, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#ffd166" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 1.68, 0]} castShadow>
        <sphereGeometry args={[0.19, 16, 16]} />
        <meshStandardMaterial color="#d99a66" roughness={0.6} />
      </mesh>
      {/* Crown */}
      <mesh position={[0, 1.83, 0]}>
        <coneGeometry args={[0.16, 0.16, 8]} />
        <meshStandardMaterial color="#ffd166" emissive="#ffb703" emissiveIntensity={0.5} metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Cape */}
      <mesh ref={cape} position={[0, 1.05, -0.18]} rotation={[-0.15, 0, 0]}>
        <planeGeometry args={[0.55, 1.05, 4, 6]} />
        <meshStandardMaterial color="#e63946" side={THREE.DoubleSide} roughness={0.75} />
      </mesh>
      {/* Sword hint */}
      <mesh position={[0.28, 0.75, 0.05]} rotation={[0, 0, 0.5]}>
        <boxGeometry args={[0.04, 0.55, 0.04]} />
        <meshStandardMaterial color="#e8edf2" metalness={0.9} roughness={0.15} />
      </mesh>

      {/* Betal — a friendly, colorful bat-imp riding on Vikram's shoulder */}
      <group position={[0.05, 1.55, -0.15]} rotation={[0.3, 0.4, -0.2]}>
        <mesh castShadow>
          <sphereGeometry args={[0.15, 14, 14]} />
          <meshStandardMaterial color="#9d7fd6" roughness={0.6} />
        </mesh>
        <mesh position={[0, -0.16, 0.02]}>
          <capsuleGeometry args={[0.09, 0.22, 4, 8]} />
          <meshStandardMaterial color="#7c5cbc" roughness={0.65} />
        </mesh>
        <mesh ref={betalWing} position={[-0.15, -0.03, 0]}>
          <coneGeometry args={[0.13, 0.3, 4]} />
          <meshStandardMaterial color="#5b3fa0" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0.15, -0.03, 0]} scale={[-1, 1, 1]}>
          <coneGeometry args={[0.13, 0.3, 4]} />
          <meshStandardMaterial color="#5b3fa0" transparent opacity={0.9} side={THREE.DoubleSide} />
        </mesh>
        {/* small round ears */}
        <mesh position={[-0.08, 0.13, 0]}>
          <coneGeometry args={[0.045, 0.09, 8]} />
          <meshStandardMaterial color="#9d7fd6" />
        </mesh>
        <mesh position={[0.08, 0.13, 0]}>
          <coneGeometry args={[0.045, 0.09, 8]} />
          <meshStandardMaterial color="#9d7fd6" />
        </mesh>
        {/* big friendly glowing eyes */}
        <mesh position={[-0.06, 0.02, 0.13]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshBasicMaterial color="#5eead4" />
        </mesh>
        <mesh position={[0.06, 0.02, 0.13]}>
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshBasicMaterial color="#5eead4" />
        </mesh>
      </group>
    </group>
  )
}

/** A gently floating version used in menus/portals where the pair hover in mid-air. */
export function FloatingVikramBetal(props: VikramBetalProps) {
  return (
    <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.6}>
      <VikramBetal {...props} />
    </Float>
  )
}
