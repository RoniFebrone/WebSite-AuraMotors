/**
 * EXEMPLO: Como usar um modelo GLB real no ModelViewer3D
 * 
 * 1. Coloque seu arquivo .glb na pasta public/models/
 * 2. Descomente e use este componente no lugar do CarModel placeholder
 * 3. Ajuste o caminho do modelo conforme necessário
 */

/*
import { useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import { Mesh, MeshStandardMaterial } from 'three'

function CarModelGLB({ color }: { color: string }) {
  const { scene } = useGLTF('/models/aura-model-s.glb')
  
  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof Mesh) {
        child.material = new MeshStandardMaterial({
          color: color,
          metalness: 0.8,
          roughness: 0.2,
        })
      }
    })
  }, [scene, color])
  
  return <primitive object={scene} scale={1} />
}

// Pré-carregar o modelo (opcional, mas recomendado)
useGLTF.preload('/models/aura-model-s.glb')

export default CarModelGLB
*/

