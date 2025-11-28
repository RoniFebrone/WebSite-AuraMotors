'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Zap, Battery, Gauge, BatteryCharging, Brain } from 'lucide-react'

export default function Features() {
  const t = useTranslations('features')
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const features = [
    {
      icon: Zap,
      key: 'power',
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Battery,
      key: 'range',
      gradient: 'from-green-400 to-emerald-500',
    },
    {
      icon: Gauge,
      key: 'acceleration',
      gradient: 'from-red-400 to-pink-500',
    },
    {
      icon: BatteryCharging,
      key: 'charging',
      gradient: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Brain,
      key: 'autopilot',
      gradient: 'from-purple-400 to-indigo-500',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="performance" className="py-24 bg-aura-dark">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          {t('title')}
        </motion.h2>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.key}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass rounded-xl p-6 text-center group cursor-pointer"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${feature.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  {t(`${feature.key}.title`)}
                </h3>
                <p className="text-gray-400 text-sm">
                  {t(`${feature.key}.description`)}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

