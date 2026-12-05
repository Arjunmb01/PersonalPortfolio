import * as THREE from "three";
import { DRACOLoader, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";

export default function setCharacter() {
  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath("/draco/");
  draco.setWorkerLimit(2);
  loader.setDRACOLoader(draco);
  return {
    async loadCharacter(signal?: AbortSignal) {
      try {
        const data = await decryptFile(
          "/models/character.enc",
          "Character3D#@",
          signal,
        );
        signal?.throwIfAborted();
        const gltf = await loader.parseAsync(data, "/models/");
        gltf.scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.castShadow = false;
            object.receiveShadow = false;
            object.frustumCulled = true;
          }
        });
        const rightFoot = gltf.scene.getObjectByName("footR");
        const leftFoot = gltf.scene.getObjectByName("footL");
        if (rightFoot) rightFoot.position.y = 3.36;
        if (leftFoot) leftFoot.position.y = 3.36;
        // Preparation happens only after parsing; the scene owns GPU cleanup.
        return gltf;
      } finally {
        draco.dispose();
      }
    },
    dispose() {
      draco.dispose();
    },
  };
}
