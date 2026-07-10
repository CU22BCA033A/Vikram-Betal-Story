import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import * as THREE from 'three'

interface CameraDriftProps {
  center?: [number, number, number]
  radius?: number
  height?: number
  speed?: number
  lookAt?: [number, number, number]
  /** subtle vertical bob on top of orbit */
  bob?: number
}

/**
 * Gives every scene a living, breathing camera instead of a static shot —
 * a slow autonomous orbit + gentle bob, as if a patient observer were floating
 * through the world.
 *
 * Position and look-target both ease in with frame-rate-independent
 * exponential damping (`THREE.MathUtils.damp`) rather than a fixed per-frame
 * lerp factor — that keeps the motion buttery-smooth and consistent whether
 * the browser is running at 30fps or 120fps, instead of visibly speeding up
 * or stuttering with the frame rate.
 *
 * The camera is shared across every scene (one persistent <Canvas>), so on the
 * very first frame after a scene switch it snaps straight to this scene's
 * orbit path instead of easing in from wherever the previous scene left it —
 * otherwise the camera could spend several seconds drifting in from inside
 * another scene's geometry.
 */
export function CameraDrift({
  center = [0, 1.6, 0],
  radius = 6,
  height = 2.2,
  speed = 0.05,
  lookAt = [0, 1, 0],
  bob = 0.15,
}: CameraDriftProps) {
  // Fixed (not random) start angle: every scene should open on a deliberately
  // framed shot facing its lit subject, not a coin-flip that might face away
  // into the dark toward whatever is behind the camera.
  const t0 = useRef(0.15)
  const smoothLook = useRef(new THREE.Vector3(...lookAt))
  const initialized = useRef(false)

  useFrame(({ camera, clock }, delta) => {
    const t = clock.elapsedTime * speed + t0.current
    const targetX = center[0] + Math.sin(t) * radius
    const targetZ = center[2] + Math.cos(t) * radius
    const targetY = center[1] + height + Math.sin(t * 1.7) * bob

    if (!initialized.current) {
      camera.position.set(targetX, targetY, targetZ)
      smoothLook.current.set(lookAt[0], lookAt[1], lookAt[2])
      initialized.current = true
    } else {
      // dt is clamped so a dropped frame / tab-refocus never causes a visible jump
      const dt = Math.min(delta, 0.1)
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.2, dt)
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.2, dt)
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 2.2, dt)
      smoothLook.current.x = THREE.MathUtils.damp(smoothLook.current.x, lookAt[0], 3.5, dt)
      smoothLook.current.y = THREE.MathUtils.damp(smoothLook.current.y, lookAt[1], 3.5, dt)
      smoothLook.current.z = THREE.MathUtils.damp(smoothLook.current.z, lookAt[2], 3.5, dt)
    }

    camera.lookAt(smoothLook.current)
  })

  return null
}
