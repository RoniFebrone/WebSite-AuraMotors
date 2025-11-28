'use client'

import { motion } from 'framer-motion'
import { Radar, Camera, Cpu, Shield, Brain, Zap } from 'lucide-react'

export default function Technology() {
  const technologies = [
    {
      icon: Radar,
      title: 'LIDAR Avançado',
      description: 'Mapeamento preciso do ambiente com tecnologia laser de última geração',
      value: '360°',
      color: 'text-aura-blue',
    },
    {
      icon: Camera,
      title: 'Câmeras com IA',
      description: '8 câmeras de alta resolução com processamento de rede neural',
      value: '8x',
      color: 'text-aura-neon',
    },
    {
      icon: Cpu,
      title: 'AuraDrive™ Chip',
      description: 'Processador de IA customizado com 144 TOPS de poder computacional',
      value: '144 TOPS',
      color: 'text-green-400',
    },
    {
      icon: Shield,
      title: 'Segurança Multi-Camadas',
      description: 'Sistemas de segurança redundantes com múltiplos sensores',
      value: 'Nível 5',
      color: 'text-red-400',
    },
  ]

  return (
    <section id="technology" className="py-24 bg-aura-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-aura-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-aura-neon rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Brain className="text-aura-neon" size={40} />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              AuraDrive™
            </h2>
          </motion.div>
          <p className="text-xl md:text-2xl text-gray-300 mb-4">
            Tecnologia Autônoma de Nível 5
          </p>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            O sistema de direção autônoma mais avançado do mundo, combinando inteligência artificial, 
            sensores de última geração e processamento em tempo real para uma experiência de condução revolucionária.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass rounded-2xl p-6 group cursor-pointer border border-aura-blue/20 hover:border-aura-neon/50 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors ${tech.color}`}>
                    <Icon size={28} />
                  </div>
                  <div className={`text-2xl font-bold ${tech.color}`}>
                    {tech.value}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">{tech.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{tech.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Main Feature Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] rounded-2xl overflow-hidden glass border border-aura-blue/20"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-full">
              {/* Central Car Representation */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-40 h-20 bg-gradient-to-r from-aura-blue/30 via-aura-neon/30 to-aura-blue/30 rounded-xl"
                ></motion.div>
              </div>
              
              {/* Animated Sensor Points */}
              {[...Array(16)].map((_, i) => {
                const angle = (i / 16) * 360
                const radius = 150
                const x = Math.cos((angle * Math.PI) / 180) * radius
                const y = Math.sin((angle * Math.PI) / 180) * radius
                
                return (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 bg-aura-neon rounded-full"
                    style={{
                      top: `calc(50% + ${y}px)`,
                      left: `calc(50% + ${x}px)`,
                    }}
                    animate={{
                      scale: [1, 2, 1],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.1,
                    }}
                  />
                )
              })}

              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-20">
                {[...Array(16)].map((_, i) => {
                  const angle = (i / 16) * 360
                  const radius = 150
                  const x = Math.cos((angle * Math.PI) / 180) * radius
                  const y = Math.sin((angle * Math.PI) / 180) * radius
                  
                  return (
                    <line
                      key={i}
                      x1="50%"
                      y1="50%"
                      x2={`calc(50% + ${x}px)`}
                      y2={`calc(50% + ${y}px)`}
                      stroke="#00D4FF"
                      strokeWidth="1"
                    />
                  )
                })}
              </svg>

              {/* Center Info */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="text-center">
                  <Zap className="mx-auto mb-2 text-aura-neon" size={32} />
                  <p className="text-white font-bold text-lg">AuraDrive™</p>
                  <p className="text-gray-400 text-sm">Sistema Ativo</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

