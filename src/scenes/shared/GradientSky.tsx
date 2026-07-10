import { useMemo } from 'react'
import * as THREE from 'three'

interface GradientSkyProps {
  topColor: string
  bottomColor: string
  offset?: number
  exponent?: number
}

/**
 * A big inverted sphere painted with a two-color vertical gradient — gives every
 * scene a colorful sunset/sunrise-style sky instead of a flat, moody solid color.
 * Cheap to render (one shader, one mesh) and reused across every environment kit.
 */
export function GradientSky({ topColor, bottomColor, offset = 30, exponent = 0.6 }: GradientSkyProps) {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          topColor: { value: new THREE.Color(topColor) },
          bottomColor: { value: new THREE.Color(bottomColor) },
          offset: { value: offset },
          exponent: { value: exponent },
        },
        vertexShader: `
          varying vec3 vWorldPosition;
          void main() {
            vec4 worldPosition = modelMatrix * vec4(position, 1.0);
            vWorldPosition = worldPosition.xyz;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform vec3 topColor;
          uniform vec3 bottomColor;
          uniform float offset;
          uniform float exponent;
          varying vec3 vWorldPosition;
          void main() {
            float h = normalize(vWorldPosition + vec3(0.0, offset, 0.0)).y;
            gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
          }
        `,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [topColor, bottomColor, offset, exponent],
  )

  return (
    <mesh renderOrder={-1000}>
      <sphereGeometry args={[350, 24, 16]} />
      <primitive object={material} attach="material" />
    </mesh>
  )
}
