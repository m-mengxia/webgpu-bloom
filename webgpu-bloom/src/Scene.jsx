import { useGLTF, useEnvironment } from '@react-three/drei'

export function Scene(props) {
  const { scene, nodes } = useGLTF('/kitchen-transformed.glb')
  const env = useEnvironment({ preset: 'city' })

  if (nodes.table?.material) {
    nodes.table.material.envMap = env
  }

  return <primitive object={scene} {...props} />
}
