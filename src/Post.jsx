import * as THREE from "three/webgpu";
import { pass } from "three/tsl";
import { bloom } from "three/addons/tsl/display/BloomNode.js";
import { useThree, useFrame } from "@react-three/fiber";
import { useMemo } from "react";

export function WebGPUPostProcessing() {
  const { gl: renderer, scene, camera } = useThree();

  const pipeline = useMemo(() => {
    if (!renderer) return null;

    const scenePass = pass(scene, camera);
    const sceneColor = scenePass.getTextureNode();
    const bloomNode = bloom(sceneColor, 1, 0.5, 1.5);

    const pipeline = new THREE.RenderPipeline(renderer);
    pipeline.outputNode = sceneColor.add(bloomNode);

    return pipeline;
  }, [renderer, scene, camera]);

  useFrame(() => {
    pipeline?.render();
  }, 1);
}
