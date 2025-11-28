'use client'

import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera, useGLTF } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Sparkles, Circle } from 'lucide-react'
import { Mesh, MeshStandardMaterial } from 'three'

// Modelo do carro com cores separadas
function CarModel({ 
  bodyColor, 
  wheelColor, 
  glassColor,
  interiorColor,
  isMatte,
  //debugMode
}: { 
  bodyColor: string
  wheelColor: string
  glassColor: string
  interiorColor: string
  isMatte: boolean
  //debugMode: boolean
}) {
  const { scene } = useGLTF('/models/bmw_x6m_competition_assetto__www.vecarz.com/scene.gltf')
  
  useEffect(() => {
    if (!scene) return
    
    const allNames: string[] = []
    const materialInfo: Array<{name: string, materialName: string, hasTexture: boolean}> = []
    let bodyCount = 0
    let wheelCount = 0
    let glassCount = 0
    let interiorCount = 0
    
    // Lista de objetos que são interior (para debug e verificação)
    const interiorObjects: string[] = []
    
    scene.traverse((child) => {
      if (child instanceof Mesh) {
        const name = child.name.toLowerCase()
        allNames.push(child.name)
        
        // Função para obter nome do material
        const getMaterialName = (material: any): string => {
          if (material instanceof MeshStandardMaterial) {
            return (material.name || '').toLowerCase()
          } else if (Array.isArray(material)) {
            return material.map((m: any) => (m.name || '').toLowerCase()).join(', ')
          }
          return ''
        }
        
        const materialName = getMaterialName(child.material)
        
        // Coleta informações para debug
        let hasTexture = false
        if (child.material instanceof MeshStandardMaterial) {
          hasTexture = !!(child.material.map || child.material.normalMap)
        } else if (Array.isArray(child.material)) {
          hasTexture = child.material.some((m: any) => !!(m.map || m.normalMap))
        }
        materialInfo.push({ name: child.name, materialName, hasTexture })
        
        // Função auxiliar para aplicar cor
        const applyColor = (material: any, color: string, isGlass = false, isWheel = false, isInterior = false, isBody = false) => {
          if (material instanceof MeshStandardMaterial) {
            material.color.setStyle(color)
            if (isGlass) {
              material.transparent = true
              material.opacity = 0.3
              material.metalness = 0.1
              material.roughness = 0.1
            } else if (isWheel) {
              material.metalness = 0.8
              material.roughness = 0.2
            } else if (isInterior) {
              material.metalness = 0.3
              material.roughness = 0.4
            } else if (isBody) {
              // Aplica acabamento metálico ou fosco para o corpo
              if (isMatte) {
                material.metalness = 0.1
                material.roughness = 0.9
                if (material.envMapIntensity !== undefined) {
                  material.envMapIntensity = 0.3
                }
              } else {
                material.metalness = 0.95
                material.roughness = 0.05
                if (material.envMapIntensity !== undefined) {
                  material.envMapIntensity = 1.5
                }
              }
            } else {
              // Fallback para outros materiais
              material.metalness = 0.95
              material.roughness = 0.05
            }
            if (!isGlass && !isBody) {
              if (material.envMapIntensity !== undefined) {
                material.envMapIntensity = isGlass ? 1 : 1.5
              }
            }
            material.needsUpdate = true
          } else if (Array.isArray(material)) {
            material.forEach((mat: any) => {
              if (mat instanceof MeshStandardMaterial) {
                mat.color.setStyle(color)
                if (isGlass) {
                  mat.transparent = true
                  mat.opacity = 0.3
                  mat.metalness = 0.1
                  mat.roughness = 0.1
                } else if (isWheel) {
                  mat.metalness = 0.8
                  mat.roughness = 0.2
                } else if (isInterior) {
                  mat.metalness = 0.3
                  mat.roughness = 0.4
                } else if (isBody) {
                  // Aplica acabamento metálico ou fosco para o corpo
                  if (isMatte) {
                    mat.metalness = 0.1
                    mat.roughness = 0.9
                    if (mat.envMapIntensity !== undefined) {
                      mat.envMapIntensity = 0.3
                    }
                  } else {
                    mat.metalness = 0.95
                    mat.roughness = 0.05
                    if (mat.envMapIntensity !== undefined) {
                      mat.envMapIntensity = 1.5
                    }
                  }
                } else {
                  // Fallback para outros materiais
                  mat.metalness = 0.95
                  mat.roughness = 0.05
                }
                if (!isGlass && !isBody) {
                  if (mat.envMapIntensity !== undefined) {
                    mat.envMapIntensity = isGlass ? 1 : 1.5
                  }
                }
                mat.needsUpdate = true
              }
            })
          }
        }
        
        // Identifica por nome do material
        // Vidros: material 'glass'
        const isGlass = materialName.includes('glass')
        
        if (isGlass) {
          glassCount++
          applyColor(child.material, glassColor, true)
          return
        }
        
        // Freios a disco (calipers e discos): cor cinza fixa, não afetado por outras cores
        const isCaliper = materialName.includes('caliper') ||
                         name.includes('caliper') ||
                         name.includes('brake') ||
                         materialName.includes('brake') ||
                         name.includes('disc') ||
                         materialName.includes('disc') ||
                         name.includes('rotor') ||
                         materialName.includes('rotor') ||
                         name.includes('disk') ||
                         materialName.includes('disk')
        
        if (isCaliper) {
          // Aplica cor cinza padrão para freios a disco
          const brakeGrayColor = '#4A4A4A' // Cinza padrão
          if (child.material instanceof MeshStandardMaterial) {
            child.material.color.setStyle(brakeGrayColor)
            child.material.metalness = 0.6
            child.material.roughness = 0.3
            child.material.needsUpdate = true
          } else if (Array.isArray(child.material)) {
            child.material.forEach((mat: any) => {
              if (mat instanceof MeshStandardMaterial) {
                mat.color.setStyle(brakeGrayColor)
                mat.metalness = 0.6
                mat.roughness = 0.3
                mat.needsUpdate = true
              }
            })
          }
          return
        }
        
        // Detalhes da frente (retrovisores, grade, para-choque): cor preta padrão tipo plástico
        const isFrontDetail = materialName.includes('grille') ||
                             materialName.includes('grill') ||
                             materialName.includes('mirror') ||
                             materialName.includes('retrovisor') ||
                             materialName.includes('bumper') ||
                             materialName.includes('trim') ||
                             materialName.includes('detail') ||
                             materialName.includes('accent') ||
                             name.includes('grille') ||
                             name.includes('grill') ||
                             name.includes('mirror') ||
                             name.includes('retrovisor') ||
                             name.includes('bumper') ||
                             name.includes('trim') ||
                             name.includes('detail') ||
                             name.includes('accent') ||
                             name.includes('side_mirror') ||
                             name.includes('side_mirror') ||
                             materialName.includes('black_ext') ||
                             materialName.includes('black_trim')
        
        if (isFrontDetail) {
          // Aplica cor preta padrão tipo plástico
          const plasticBlackColor = '#0A0A0A' // Preto padrão
          if (child.material instanceof MeshStandardMaterial) {
            child.material.color.setStyle(plasticBlackColor)
            child.material.metalness = 0.1
            child.material.roughness = 0.7
            if (child.material.envMapIntensity !== undefined) {
              child.material.envMapIntensity = 0.5
            }
            child.material.needsUpdate = true
          } else if (Array.isArray(child.material)) {
            child.material.forEach((mat: any) => {
              if (mat instanceof MeshStandardMaterial) {
                mat.color.setStyle(plasticBlackColor)
                mat.metalness = 0.1
                mat.roughness = 0.7
                if (mat.envMapIntensity !== undefined) {
                  mat.envMapIntensity = 0.5
                }
                mat.needsUpdate = true
              }
            })
          }
          return
        }
        
        // Rodas: tire, wheel, rim (mas não caliper, que já foi tratado acima)
        const isWheel = materialName.includes('tire') ||
                       materialName.includes('wheel') ||
                       materialName.includes('rim')
        
        if (isWheel) {
          wheelCount++
          applyColor(child.material, wheelColor, false, true)
          return
        }
        
        // Lanternas/Lights: não aplica cor, mantém original
        const isLight = materialName.includes('light') ||
                       materialName.includes('lights') ||
                       name.includes('light')
        
        if (isLight) {
          // Mantém a cor original das lanternas (não aplica cor)
          return
        }
        
        // Interior: aplica cor específica (inclui bancos dianteiros, traseiros E volante)
        // Verifica múltiplas possibilidades de nomes, mas EXCLUI freios e detalhes da frente
        const isInterior = !isCaliper && !isFrontDetail && (
                          materialName.includes('dash') ||
                          materialName.includes('int_') ||
                          materialName.includes('metallic_int') ||
                          materialName.includes('leddash') ||
                          materialName.includes('dashext') ||
                          materialName.includes('dashlight') ||
                          materialName.includes('steering') ||
                          materialName.includes('gball') ||
                          (materialName.includes('seat') && !materialName.includes('caliper')) ||
                          (materialName.includes('seats') && !materialName.includes('caliper')) ||
                          (materialName.includes('back') && !materialName.includes('brake') && !materialName.includes('disc')) ||
                          (materialName.includes('rear') && !materialName.includes('brake') && !materialName.includes('disc')) ||
                          materialName.includes('traseiro') ||
                          materialName.includes('dianteiro') ||
                          (materialName.includes('front') && !materialName.includes('brake') && !materialName.includes('disc')) ||
                          materialName.includes('couch') ||
                          materialName.includes('chair') ||
                          (name.includes('interior') && !name.includes('brake') && !name.includes('disc')) ||
                          name.includes('dashboard') ||
                          (name.includes('seat') && !name.includes('caliper') && !name.includes('brake')) ||
                          (name.includes('seats') && !name.includes('caliper') && !name.includes('brake')) ||
                          (name.includes('steering') && !name.includes('brake') && !name.includes('disc')) ||
                          (name.includes('back') && !name.includes('brake') && !name.includes('disc')) ||
                          (name.includes('rear') && !name.includes('brake') && !name.includes('disc')) ||
                          name.includes('traseiro') ||
                          name.includes('dianteiro') ||
                          (name.includes('front') && !name.includes('brake') && !name.includes('disc')) ||
                          name.includes('couch') ||
                          name.includes('chair') ||
                          name.includes('bench'))
        
        if (isInterior) {
          interiorCount++
          interiorObjects.push(child.name)
          child.visible = true // Sempre visível
          applyColor(child.material, interiorColor, false, false, true)
          return
        }
        
        // Se o objeto não é corpo/roda/vidro/lanterna/freio/detalhes da frente,
        // pode ser parte do interior que não foi detectada
        // Vamos verificar se tem material similar ao interior conhecido
        const mightBeInterior = !isCaliper && !isFrontDetail &&
                                !materialName.includes('body') &&
                                !materialName.includes('material_45') &&
                                !materialName.includes('material_44') &&
                                !materialName.includes('material_32') &&
                                !materialName.includes('material_40') &&
                                !materialName.includes('material_31') &&
                                !materialName.includes('black_ext') &&
                                !materialName.includes('logo') &&
                                !materialName.includes('badge') &&
                                !materialName.includes('emblem') &&
                                !materialName.includes('caliper') &&
                                !name.includes('caliper') &&
                                !name.includes('brake') &&
                                !materialName.includes('brake') &&
                                !name.includes('disc') &&
                                !materialName.includes('disc') &&
                                !name.includes('rotor') &&
                                !materialName.includes('rotor') &&
                                !materialName.includes('grille') &&
                                !materialName.includes('grill') &&
                                !materialName.includes('mirror') &&
                                !materialName.includes('bumper') &&
                                !materialName.includes('trim') &&
                                !name.includes('grille') &&
                                !name.includes('grill') &&
                                !name.includes('mirror') &&
                                !name.includes('bumper') &&
                                !name.includes('trim') &&
                                materialName.length > 0
        
        if (mightBeInterior) {
          // Aplica cor do interior como fallback para objetos não identificados
          interiorCount++
          interiorObjects.push(child.name + ' (fallback)')
          child.visible = true // Sempre visível
          applyColor(child.material, interiorColor, false, false, true)
          return
        }
        
        // Corpo: body, Material_45, Material_44, Material_32, Material_40, Material_31
        // NOTA: black_ext é tratado como detalhe da frente, não como corpo
        const isBody = materialName.includes('body') ||
                      materialName.includes('material_45') ||
                      materialName.includes('material_44') ||
                      materialName.includes('material_32') ||
                      materialName.includes('material_40') ||
                      materialName.includes('material_31')
        
        // Exclui: logo, badge, interior, dashboard, lights, calipers, discos, detalhes da frente
        const isExcluded = materialName.includes('logo') ||
                          materialName.includes('badge') ||
                          materialName.includes('emblem') ||
                          materialName.includes('light') ||
                          materialName.includes('lights') ||
                          materialName.includes('caliper') ||
                          name.includes('light') ||
                          name.includes('caliper') ||
                          name.includes('brake') ||
                          materialName.includes('brake') ||
                          name.includes('disc') ||
                          materialName.includes('disc') ||
                          name.includes('rotor') ||
                          materialName.includes('rotor') ||
                          name.includes('disk') ||
                          materialName.includes('disk') ||
                          materialName.includes('grille') ||
                          materialName.includes('grill') ||
                          materialName.includes('mirror') ||
                          materialName.includes('bumper') ||
                          materialName.includes('trim') ||
                          materialName.includes('black_ext') ||
                          name.includes('grille') ||
                          name.includes('grill') ||
                          name.includes('mirror') ||
                          name.includes('bumper') ||
                          name.includes('trim')
        
        // IMPORTANTE: Verifica novamente se é lanterna antes de aplicar cor do corpo
        if (isLight) {
          // Garante que lanternas não recebem cor do corpo
          return
        }
        
        if (isBody && !isExcluded) {
          bodyCount++
          applyColor(child.material, bodyColor, false, false, false, true)
        } else if (!isExcluded && !isGlass && !isWheel && !isLight && !isInterior && !isCaliper && !isFrontDetail && materialName.length > 0) {
          // Se não é excluído e não é vidro/roda/lanterna/interior/caliper/detalhes da frente, assume que é corpo
          bodyCount++
          applyColor(child.material, bodyColor, false, false, false, true)
        }
      }
    })
    
    // Debug: mostra informações
    // if (debugMode) {
    //   console.log('=== TODOS OS NOMES DO MODELO ===')
    //   console.log(Array.from(new Set(allNames)).sort())
    //   console.log('=== OBJETOS IDENTIFICADOS COMO INTERIOR ===')
    //   console.log(interiorObjects)
    //   console.log('=== INFORMAÇÕES DOS MATERIAIS ===')
    //   console.table(materialInfo.slice(0, 30))
    //   console.log(`Corpo: ${bodyCount}, Rodas: ${wheelCount}, Vidros: ${glassCount}, Interior: ${interiorCount}`)
    // }
  }, [scene, bodyColor, wheelColor, glassColor, interiorColor, isMatte, ])
  
  return <primitive object={scene} scale={0.8} position={[0, -0.5, 0]} />
}

// Cena simplificada
function Scene({ bodyColor, wheelColor, glassColor, interiorColor, isMatte,  }: { 
  bodyColor: string
  wheelColor: string
  glassColor: string
  interiorColor: string
  isMatte: boolean
  //debugMode: boolean
}) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[7, 4, 7]} fov={45} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 10, 5]} intensity={0.8} />
      <directionalLight position={[-10, 5, -5]} intensity={0.4} />
      <pointLight position={[0, 10, 0]} intensity={0.3} />
      <Environment preset="studio" />
      
      <Suspense fallback={null}>
        <CarModel 
          bodyColor={bodyColor} 
          wheelColor={wheelColor} 
          glassColor={glassColor}
          interiorColor={interiorColor}
          isMatte={isMatte}
          //debugMode={debugMode}
        />
      </Suspense>
      
      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={15}
        autoRotate
        autoRotateSpeed={0.3}
        enableDamping
      />
    </>
  )
}

// Componente de Collapse para cada seção
function ColorCollapse({ 
  title, 
  isOpen, 
  onToggle, 
  colors, 
  selectedColor, 
  onSelectColor 
}: { 
  title: string
  isOpen: boolean
  onToggle: () => void
  colors: Array<{ name: string; value: string }>
  selectedColor: string
  onSelectColor: (color: string) => void
}) {
  return (
    <div className="w-full">
      <button
        onClick={onToggle}
        className="w-full bg-white/5 hover:bg-white/10 px-4 py-3 rounded-lg flex items-center justify-between transition-colors"
      >
        <span className="text-white font-medium">{title}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown size={20} className="text-gray-400" />
        </motion.div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 mt-2 flex items-center gap-2 flex-wrap">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => onSelectColor(c.value)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    selectedColor === c.value 
                      ? 'border-aura-neon scale-110 shadow-lg shadow-aura-neon/50' 
                      : 'border-transparent hover:border-white/50'
                  }`}
                  style={{ backgroundColor: c.value }}
                  title={c.name}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function ModelViewer3D() {
  const [bodyColor, setBodyColor] = useState('#1a3a5c')
  const [wheelColor, setWheelColor] = useState('#1a1a1a')
  const [glassColor, setGlassColor] = useState('#87CEEB')
  const [interiorColor, setInteriorColor] = useState('#2C2C2C')
  const [isMatte, setIsMatte] = useState(false)
  const [debugMode, setDebugMode] = useState(false)
  
  // Estados dos colapsos
  const [openBody, setOpenBody] = useState(true)
  const [openWheels, setOpenWheels] = useState(false)
  const [openGlass, setOpenGlass] = useState(false)
  const [openInterior, setOpenInterior] = useState(false)

  useEffect(() => {
    useGLTF.preload('/models/bmw_x6m_competition_assetto__www.vecarz.com/scene.gltf')
  }, [])

  // Cores para o corpo
  const bodyColors = [
    { name: 'Dark Blue', value: '#1a3a5c' },
    { name: 'Blue', value: '#0066FF' },
    { name: 'Black', value: '#0A0A0A' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Red', value: '#C8102E' },
    { name: 'Silver', value: '#C0C0C0' },
    { name: 'Grey', value: '#4A4A4A' },
    { name: 'Green', value: '#2D5016' },
  ]

  // Cores para as rodas
  const wheelColors = [
    { name: 'Black', value: '#1a1a1a' },
    { name: 'Silver', value: '#C0C0C0' },
    { name: 'Grey', value: '#4A4A4A' },
    { name: 'Gold', value: '#D4AF37' },
    { name: 'Bronze', value: '#CD7F32' },
    { name: 'White', value: '#FFFFFF' },
  ]

  // Cores para os vidros
  const glassColors = [
    { name: 'Azul Claro', value: '#87CEEB' },
    { name: 'Azul Escuro', value: '#1E3A5F' },
    { name: 'Verde', value: '#2D5016' },
    { name: 'Fumê', value: '#2C2C2C' },
    { name: 'Transparente', value: '#FFFFFF' },
  ]

  // Cores para o interior
  const interiorColors = [
    { name: 'Preto', value: '#1a1a1a' },
    { name: 'Cinza Escuro', value: '#2C2C2C' },
    { name: 'Cinza', value: '#4A4A4A' },
    { name: 'Bege', value: '#D4C5B9' },
    { name: 'Marrom', value: '#8B4513' },
    { name: 'Branco', value: '#F5F5F5' },
  ]

  return (
    <section id="models" className="py-24 bg-aura-dark">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          3D Model Viewer
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-gray-400 mb-12"
        >
          Explore the Aura Model S in 3D. Rotate, zoom, and customize.
        </motion.p>

        <div className="flex flex-col md:flex-row gap-6 h-auto md:h-[600px] lg:h-[700px]">
          {/* Sidebar - Controles */}
          <div className="w-full md:w-80 flex-shrink-0 glass rounded-2xl border border-aura-blue/20 p-6 overflow-y-auto max-h-[400px] md:max-h-none">
            <div className="flex flex-col gap-3">
              {/* Colapso Corpo */}
              <ColorCollapse
                title="Corpo"
                isOpen={openBody}
                onToggle={() => setOpenBody(!openBody)}
                colors={bodyColors}
                selectedColor={bodyColor}
                onSelectColor={setBodyColor}
              />

              {/* Colapso Rodas */}
              <ColorCollapse
                title="Rodas"
                isOpen={openWheels}
                onToggle={() => setOpenWheels(!openWheels)}
                colors={wheelColors}
                selectedColor={wheelColor}
                onSelectColor={setWheelColor}
              />

              {/* Colapso Vidros */}
              <ColorCollapse
                title="Vidros"
                isOpen={openGlass}
                onToggle={() => setOpenGlass(!openGlass)}
                colors={glassColors}
                selectedColor={glassColor}
                onSelectColor={setGlassColor}
              />

              {/* Colapso Interior */}
              <ColorCollapse
                title="Interior"
                isOpen={openInterior}
                onToggle={() => setOpenInterior(!openInterior)}
                colors={interiorColors}
                selectedColor={interiorColor}
                onSelectColor={setInteriorColor}
              />

              {/* Toggle Acabamento Metálico/Fosco */}
              <div className="mt-2">
                <button
                  onClick={() => setIsMatte(!isMatte)}
                  className={`w-full glass px-5 py-2.5 rounded-lg text-white flex items-center justify-center gap-2 hover:bg-white/10 transition-colors ${
                    isMatte ? 'bg-white/10' : ''
                  }`}
                >
                  {isMatte ? (
                    <>
                      <Circle size={18} />
                      <span>Fosco</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      <span>Metálico</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Área do Carro 3D */}
          <div className="flex-1 relative rounded-2xl overflow-hidden glass border border-aura-blue/20 min-h-[500px] md:min-h-0">
            <Canvas shadows>
              <Scene 
                bodyColor={bodyColor} 
                wheelColor={wheelColor} 
                glassColor={glassColor}
                interiorColor={interiorColor}
                isMatte={isMatte}
              />
            </Canvas>

            {/* Instruções */}
            <div className="absolute top-6 right-6 glass px-4 py-2 rounded-lg text-sm text-gray-300">
              <p>Arraste para rotacionar • Scroll para zoom</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
