'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Group } from 'three'

interface CarModelDetailedProps {
  color: string
}

export default function CarModelDetailed({ color }: CarModelDetailedProps) {
  const groupRef = useRef<Group>(null)

  // Rotação suave opcional
  useFrame((state) => {
    if (groupRef.current) {
      // groupRef.current.rotation.y += 0.005 // Descomente para rotação automática
    }
  })

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Corpo Principal do Carro */}
      <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.8, 0.8, 1.2]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.9} 
          roughness={0.1}
          envMapIntensity={1}
        />
      </mesh>

      {/* Capô Dianteiro */}
      <mesh position={[0.8, 0.5, 0]} castShadow>
        <boxGeometry args={[0.6, 0.3, 1.2]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.9} 
          roughness={0.1}
        />
      </mesh>

      {/* Teto */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <boxGeometry args={[1.8, 0.6, 1.0]} />
        <meshStandardMaterial 
          color={color} 
          metalness={0.9} 
          roughness={0.1}
        />
      </mesh>

      {/* Para-choque Dianteiro */}
      <mesh position={[1.3, 0.2, 0]} castShadow>
        <boxGeometry args={[0.2, 0.2, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Para-choque Traseiro */}
      <mesh position={[-1.3, 0.2, 0]} castShadow>
        <boxGeometry args={[0.2, 0.2, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.5} roughness={0.3} />
      </mesh>

      {/* Portas (linhas de divisão) */}
      <mesh position={[0.3, 0.7, 0.61]} castShadow>
        <boxGeometry args={[0.05, 0.8, 0.02]} />
        <meshStandardMaterial color="#000000" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[-0.3, 0.7, 0.61]} castShadow>
        <boxGeometry args={[0.05, 0.8, 0.02]} />
        <meshStandardMaterial color="#000000" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Vidros */}
      <mesh position={[0, 1.1, 0.51]} castShadow>
        <boxGeometry args={[1.6, 0.5, 0.05]} />
        <meshStandardMaterial 
          color="#87CEEB" 
          opacity={0.3} 
          transparent 
          metalness={0.1} 
          roughness={0.1}
        />
      </mesh>
      <mesh position={[0.8, 0.5, 0.51]} castShadow>
        <boxGeometry args={[0.5, 0.25, 0.05]} />
        <meshStandardMaterial 
          color="#87CEEB" 
          opacity={0.3} 
          transparent 
          metalness={0.1} 
          roughness={0.1}
        />
      </mesh>

      {/* Faróis Dianteiros */}
      <mesh position={[1.35, 0.4, 0.4]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial 
          color="#FFFFFF" 
          emissive="#FFFFFF" 
          emissiveIntensity={0.5}
          metalness={0.3} 
          roughness={0.2}
        />
      </mesh>
      <mesh position={[1.35, 0.4, -0.4]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 0.1, 16]} />
        <meshStandardMaterial 
          color="#FFFFFF" 
          emissive="#FFFFFF" 
          emissiveIntensity={0.5}
          metalness={0.3} 
          roughness={0.2}
        />
      </mesh>

      {/* Faróis Traseiros */}
      <mesh position={[-1.35, 0.3, 0.4]} castShadow>
        <boxGeometry args={[0.1, 0.15, 0.2]} />
        <meshStandardMaterial 
          color="#FF0000" 
          emissive="#FF0000" 
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[-1.35, 0.3, -0.4]} castShadow>
        <boxGeometry args={[0.1, 0.15, 0.2]} />
        <meshStandardMaterial 
          color="#FF0000" 
          emissive="#FF0000" 
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Grade Dianteira */}
      <mesh position={[1.25, 0.35, 0]} castShadow>
        <boxGeometry args={[0.1, 0.3, 0.6]} />
        <meshStandardMaterial color="#2a2a2a" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Linhas de estilo (detalhes) */}
      <mesh position={[0, 0.9, 0.61]} castShadow>
        <boxGeometry args={[2.0, 0.02, 0.01]} />
        <meshStandardMaterial color="#000000" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Rodas - Dianteiras */}
      <group position={[1.0, -0.2, 0.65]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Aro */}
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      <group position={[1.0, -0.2, -0.65]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Rodas - Traseiras */}
      <group position={[-1.0, -0.2, 0.65]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      <group position={[-1.0, -0.2, -0.65]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.35, 0.35, 0.25, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0, 0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, -0.13]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.05, 32]} />
          <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 0.27, 16]} />
          <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.1} />
        </mesh>
      </group>

      {/* Espelhos Retrovisores */}
      <mesh position={[0.9, 0.8, 0.65]} castShadow>
        <boxGeometry args={[0.15, 0.1, 0.05]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0.9, 0.8, -0.65]} castShadow>
        <boxGeometry args={[0.15, 0.1, 0.05]} />
        <meshStandardMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Antena */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.15, 8]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </group>
  )
}

