import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

export default function setLighting(scene: THREE.Scene) {
  let disposed = false;
  let environment: THREE.Texture | undefined;
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.position.set(-0.47, -0.32, -1);
  const pointLight = new THREE.PointLight(0xc2a4ff, 0, 100, 3);
  pointLight.position.set(3, 12, 4);
  scene.add(directionalLight, pointLight);
  new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", (texture) => {
      if (disposed) {
        texture.dispose();
        return;
      }
      texture.mapping = THREE.EquirectangularReflectionMapping;
      environment = texture;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });
  return {
    setPointLight(screen?: THREE.Object3D) {
      if (!(screen instanceof THREE.Mesh)) return;
      const material = screen.material;
      if (!(material instanceof THREE.MeshStandardMaterial)) return;
      pointLight.intensity =
        material.opacity > 0.9 ? material.emissiveIntensity * 20 : 0;
    },
    turnOnLights(reducedMotion = false) {
      gsap.to(scene, {
        environmentIntensity: 0.64,
        duration: reducedMotion ? 0 : 2,
        ease: "power2.inOut",
      });
      gsap.to(directionalLight, {
        intensity: 1,
        duration: reducedMotion ? 0 : 2,
        ease: "power2.inOut",
      });
      gsap.to(".character-rim", {
        y: "55%",
        opacity: 1,
        delay: reducedMotion ? 0 : 0.2,
        duration: reducedMotion ? 0 : 2,
      });
    },
    dispose() {
      disposed = true;
      gsap.killTweensOf([scene, directionalLight, ".character-rim"]);
      scene.environment = null;
      environment?.dispose();
      directionalLight.dispose();
      pointLight.dispose();
    },
  };
}
