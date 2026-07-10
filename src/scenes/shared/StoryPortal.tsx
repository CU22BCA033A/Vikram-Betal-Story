import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import type { StoryMeta } from '../../data/stories'
import { soundManager } from '../../audio/soundManager'
import { preloadKit } from '../kits/registry'

interface StoryPortalProps {
  story: StoryMeta
  position: [number, number, number]
  onSelect: (id: StoryMeta['id']) => void
}

export function StoryPortal({ story, position, onSelect }: StoryPortalProps) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const disc = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.1)
    const targetScale = hovered ? 1.22 : 1

    if (group.current) {
      group.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.8 + position[0]) * 0.15
      const s = THREE.MathUtils.damp(group.current.scale.x, targetScale, 6, dt)
      group.current.scale.setScalar(s)
    }
    if (ring.current) {
      ring.current.rotation.z += hovered ? 0.025 : 0.008
      const mat = ring.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, hovered ? 2.6 : 1.4, 5, dt)
    }
    if (disc.current) {
      const mat = disc.current.material as THREE.MeshStandardMaterial
      const pulse = Math.sin(clock.elapsedTime * 2.2 + position[0]) * 0.15
      mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, (hovered ? 0.95 : 0.6) + pulse, 5, dt)
      mat.opacity = THREE.MathUtils.damp(mat.opacity, hovered ? 0.62 : 0.4, 5, dt)
    }
  })

  return (
    <group
      ref={group}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
        soundManager.chime(520 + story.order * 40)
        preloadKit(story.environment)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={(e) => {
        e.stopPropagation()
        setHovered(false)
        document.body.style.cursor = 'auto'
      }}
      onClick={(e) => {
        e.stopPropagation()
        onSelect(story.id)
      }}
    >
      <mesh ref={ring}>
        <torusGeometry args={[1, 0.08, 16, 48]} />
        <meshStandardMaterial color={story.color} emissive={story.color} emissiveIntensity={1.4} roughness={0.25} metalness={0.5} />
      </mesh>

      <mesh ref={disc}>
        <circleGeometry args={[0.92, 32]} />
        <meshStandardMaterial
          color={story.colorSecondary}
          transparent
          opacity={0.4}
          emissive={story.colorSecondary}
          emissiveIntensity={0.6}
          roughness={0.45}
        />
      </mesh>

      <Sparkles count={20} scale={[2.3, 2.3, 0.6]} size={2.2} speed={0.4} color={story.color} opacity={hovered ? 1 : 0.6} />

      <Html center position={[0, -1.5, 0]} distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div
          style={{
            width: 220,
            textAlign: 'center',
            fontFamily: "'Baloo 2', sans-serif",
            fontWeight: 700,
            color: hovered ? '#ffe082' : '#ffffff',
            textShadow: '0 2px 8px rgba(0,0,0,0.55), 0 0 16px rgba(0,0,0,0.35)',
            transition: 'color 0.2s ease',
            fontSize: '1rem',
          }}
        >
          <div style={{ fontSize: '1.8rem', lineHeight: 1 }}>{story.icon}</div>
          {story.title}
        </div>
      </Html>
    </group>
  )
}
