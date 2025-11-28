'use client'

import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Calendar, Navigation } from 'lucide-react'

export default function Dealers() {
  const dealers = [
    {
      name: 'Aura Motors São Paulo',
      address: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
      phone: '+55 (11) 3000-0000',
      email: 'sp@auramotors.com',
    },
    {
      name: 'Aura Motors Rio de Janeiro',
      address: 'Av. Atlântica, 2000 - Copacabana, Rio de Janeiro - RJ',
      phone: '+55 (21) 3000-0000',
      email: 'rj@auramotors.com',
    },
    {
      name: 'Aura Motors Brasília',
      address: 'SHN Quadra 1, Bloco A - Asa Norte, Brasília - DF',
      phone: '+55 (61) 3000-0000',
      email: 'bsb@auramotors.com',
    },
  ]

  return (
    <section id="contact" className="py-24 bg-aura-dark relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-aura-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-aura-neon rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Nossas Concessionárias
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Encontre a concessionária Aura Motors mais próxima de você
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {dealers.map((dealer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass rounded-2xl p-6 border border-aura-blue/20 hover:border-aura-neon/50 transition-all"
            >
              <h3 className="text-xl font-bold mb-4 text-white">{dealer.name}</h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="text-aura-neon mt-1 flex-shrink-0" size={20} />
                  <p className="text-gray-300 text-sm">{dealer.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="text-aura-neon flex-shrink-0" size={20} />
                  <p className="text-gray-300 text-sm">{dealer.phone}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="text-aura-neon flex-shrink-0" size={20} />
                  <p className="text-gray-300 text-sm">{dealer.email}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full glass px-4 py-3 text-white font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
              >
                <Calendar size={18} />
                Agendar Visita
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Interactive Map Coming Soon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative glass rounded-2xl h-[500px] overflow-hidden border border-aura-blue/20"
        >
          {/* Animated Background Pattern */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-aura-blue/10 via-transparent to-aura-neon/10"></div>
            
            {/* Grid Pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-20">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00D4FF" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Animated Map Pins */}
            {[...Array(6)].map((_, i) => {
              const positions = [
                { top: '20%', left: '25%' },
                { top: '35%', left: '60%' },
                { top: '60%', left: '40%' },
                { top: '45%', left: '15%' },
                { top: '70%', left: '70%' },
                { top: '30%', left: '80%' },
              ]
              
              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={positions[i]}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.4, 0.8, 0.4],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                  }}
                >
                  <MapPin className="text-aura-neon" size={32} />
                </motion.div>
              )
            })}

            {/* Connection Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-10">
              <line x1="25%" y1="20%" x2="60%" y2="35%" stroke="#00D4FF" strokeWidth="1" />
              <line x1="60%" y1="35%" x2="40%" y2="60%" stroke="#00D4FF" strokeWidth="1" />
              <line x1="40%" y1="60%" x2="15%" y2="45%" stroke="#00D4FF" strokeWidth="1" />
              <line x1="15%" y1="45%" x2="70%" y2="70%" stroke="#00D4FF" strokeWidth="1" />
              <line x1="70%" y1="70%" x2="80%" y2="30%" stroke="#00D4FF" strokeWidth="1" />
            </svg>
          </div>

          {/* Center Content */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="inline-block mb-6"
              >
                <Navigation className="text-aura-neon" size={64} />
              </motion.div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Mapa Interativo
              </h3>
              <p className="text-xl text-gray-300 mb-2">
                Em Breve
              </p>
              <div className="flex items-center justify-center gap-2 text-gray-400">
                <div className="w-2 h-2 bg-aura-neon rounded-full animate-pulse"></div>
                <span className="text-sm">Sistema de localização em desenvolvimento</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

