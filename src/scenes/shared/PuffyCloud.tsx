import { useMemo } from 'react'

interface PuffyCloudProps {
  position: [number, number, number]
  scale?: number
  color?: string
  opacity?: number
}

/**
 * A simple cartoon cloud built from overlapping soft spheres — no textures,
 * no external assets, nothing that can fail to load. (drei's <Cloud> pulls a
 * texture from a remote CDN by default, which crashes the whole WebGL canvas
 * if that request ever fails — not worth the risk for a decorative puff.)
 */
export function PuffyCloud({ position, scale = 1, color = '#ffffff', opacity = 0.85 }: PuffyCloudProps) {
  const puffs = useMemo(() => {
    let seed = Math.round(position[0] * 100 + position[2])
    const rand = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      return (seed % 1000) / 1000
    }
    return Array.from({ length: 7 }).map(() => ({
      x: (rand() - 0.5) * 3.2,
      y: (rand() - 0.5) * 0.6,
      z: (rand() - 0.5) * 1.2,
      r: 0.7 + rand() * 0.7,
    }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <group position={position} scale={scale}>
      {puffs.map((p, i) => (
        <mesh key={i} position={[p.x, p.y, p.z]}>
          <sphereGeometry args={[p.r, 10, 10]} />
          <meshStandardMaterial color={color} transparent opacity={opacity} roughness={1} />
        </mesh>
      ))}
    </group>
  )
}
