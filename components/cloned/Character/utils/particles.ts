import * as THREE from "three";

/** A small procedural backdrop; no textures or extra asset requests. */
export function createParticles(pixelRatio: number) {
  const count = 96;
  const positions = new Float32Array(count * 3);
  for (let index = 0; index < count; index++) {
    const angle = index * 2.399963;
    const radius = 0.45 + (index / count) * 0.55;
    positions[index * 3] = Math.cos(angle) * radius * 6;
    positions[index * 3 + 1] = 13 + Math.sin(angle) * radius * 3.5;
    positions[index * 3 + 2] = -5 - (index % 7);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vOpacity;
      void main() {
        vec3 point = position;
        point.y += sin(uTime * 0.25 + position.x) * 0.12;
        vOpacity = 0.15 + 0.15 * sin(position.x * 2.0 + uTime * 0.4);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
        gl_PointSize = 2.5 * uPixelRatio;
      }
    `,
    fragmentShader: `
      varying float vOpacity;
      void main() {
        float alpha = 1.0 - smoothstep(0.1, 0.5, distance(gl_PointCoord, vec2(0.5)));
        gl_FragColor = vec4(0.76, 0.64, 1.0, alpha * vOpacity);
      }
    `,
  });
  return {
    mesh: new THREE.Points(geometry, material),
    material,
    dispose() {
      geometry.dispose();
      material.dispose();
    },
  };
}
