import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import gsap from 'gsap'
import * as THREE from 'three'
import { useStore } from '../store/useStore'
import { getStory } from '../data/stories'
import { soundManager } from '../audio/soundManager'

const STREAK_COUNT = 260
const TUNNEL_DEPTH = 70
const DURATION = 3.6

function LightStreaks({ color }: { color: string }) {
  const mesh = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const data = useMemo(() => {
    return Array.from({ length: STREAK_COUNT }).map(() => {
      const angle = Math.random() * Math.PI * 2
      const radius = 1.6 + Math.random() * 3.4
      return {
        angle,
        radius,
        z: -Math.random() * TUNNEL_DEPTH,
        speed: 18 + Math.random() * 26,
        len: 0.6 + Math.random() * 2.2,
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useFrame((_, delta) => {
    if (!mesh.current) return
    for (let i = 0; i < data.length; i++) {
      const d = data[i]
      d.z += d.speed * delta
      if (d.z > 4) d.z = -TUNNEL_DEPTH
      const x = Math.cos(d.angle) * d.radius
      const y = Math.sin(d.angle) * d.radius
      dummy.position.set(x, y, d.z)
      dummy.rotation.set(0, 0, Math.atan2(y, x))
      dummy.scale.set(0.04, d.len, 0.04)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    }
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, STREAK_COUNT]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  )
}

function TunnelRings({ color, colorSecondary }: { color: string; colorSecondary: string }) {
  const group = useRef<THREE.Group>(null)
  const rings = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        z: -i * 5,
        rot: Math.random() * Math.PI,
        color: i % 2 === 0 ? color : colorSecondary,
      })),
    [color, colorSecondary],
  )

  useFrame((_, delta) => {
    if (!group.current) return
    group.current.children.forEach((child, i) => {
      child.position.z += (18 + i * 1.5) * delta
      if (child.position.z > 4) child.position.z = -TUNNEL_DEPTH
      child.rotation.z += delta * (0.4 + (i % 3) * 0.2)
    })
  })

  return (
    <group ref={group}>
      {rings.map((r, i) => (
        <mesh key={i} position={[0, 0, r.z]} rotation={[0, 0, r.rot]}>
          <torusGeometry args={[3.2, 0.05, 8, 32]} />
          <meshBasicMaterial color={r.color} toneMapped={false} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  )
}

export function TransitionScene() {
  const { camera } = useThree()
  const pendingStory = useStore((s) => s.pendingStory)
  const arriveAtStory = useStore((s) => s.arriveAtStory)
  const soundEnabled = useStore((s) => s.soundEnabled)
  const story = pendingStory ? getStory(pendingStory) : null

  useEffect(() => {
    if (soundEnabled) soundManager.whoosh(DURATION)
    soundManager.stopDrone(0.3)

    const cam = camera as THREE.PerspectiveCamera
    const startFov = cam.fov
    camera.position.set(0, 0, 4)
    camera.rotation.set(0, 0, 0)

    const tl = gsap.timeline({
      onComplete: () => arriveAtStory(),
    })
    tl.to(cam, { fov: 78, duration: DURATION * 0.35, ease: 'power2.in', onUpdate: () => cam.updateProjectionMatrix() }, 0)
    tl.to(cam, { fov: startFov, duration: DURATION * 0.65, ease: 'power2.out', onUpdate: () => cam.updateProjectionMatrix() }, DURATION * 0.35)
    tl.to(camera.position, { z: 1.5, duration: DURATION, ease: 'power1.inOut' }, 0)
    tl.to(camera.rotation, { z: Math.PI * 0.02, duration: DURATION * 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 0)

    return () => {
      tl.kill()
      cam.fov = startFov
      cam.updateProjectionMatrix()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!story) return null

  return (
    <>
      <color attach="background" args={[story.color]} />
      <fog attach="fog" args={[story.color, 2, TUNNEL_DEPTH * 0.7]} />
      <ambientLight intensity={0.6} />
      <LightStreaks color={story.colorSecondary} />
      <TunnelRings color={story.color} colorSecondary={story.colorSecondary} />
    </>
  )
}
