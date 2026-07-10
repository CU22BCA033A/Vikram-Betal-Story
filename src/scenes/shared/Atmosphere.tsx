import { useThree } from '@react-three/fiber'
import { useEffect } from 'react'
import * as THREE from 'three'

interface AtmosphereProps {
  sky: string
  fogColor: string
  fogNear?: number
  fogFar?: number
}

/** Sets the scene background + fog for a story world. Cleans up on unmount so switching stories never bleeds atmosphere. */
export function Atmosphere({ sky, fogColor, fogNear = 6, fogFar = 34 }: AtmosphereProps) {
  const { scene } = useThree()

  useEffect(() => {
    const prevBg = scene.background
    const prevFog = scene.fog
    scene.background = new THREE.Color(sky)
    scene.fog = new THREE.Fog(fogColor, fogNear, fogFar)
    return () => {
      scene.background = prevBg
      scene.fog = prevFog
    }
  }, [scene, sky, fogColor, fogNear, fogFar])

  return null
}
