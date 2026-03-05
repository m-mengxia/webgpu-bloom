import { Canvas } from '@react-three/fiber'
import { Stats } from '@react-three/drei'
import { Scene } from './Scene'

import { useState } from 'react'
import { WebGPUPostProcessing } from './Post'

import * as THREE from 'three/webgpu'

export const App = () => {
  const [frameloop, setFrameloop] = useState('never')

  return <Canvas
    gl={(canvas) => {
      const renderer = new THREE.WebGPURenderer({
        canvas: canvas.canvas
      })
      renderer.init().then(() => {
        setFrameloop('always')
      })
      return renderer
    }}
    frameloop={frameloop}
    camera={{ position: [0, 1, 6], fov: 25, near: 1, far: 20 }}
  >
    <ambientLight intensity={Math.PI} />
    <Stats />
    <Scene rotation={[0, Math.PI / 2, 0]} position={[0, -1, -0.85]} />
    <WebGPUPostProcessing />
  </Canvas>
}
