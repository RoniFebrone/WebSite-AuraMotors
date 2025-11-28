'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'

export default function Comparison() {
  const t = useTranslations('comparison')

  const models = [
    {
      name: 'Model S',
      speed: '250 km/h',
      range: '620 km',
      doors: '4',
      power: '750 hp',
      price: '$89,990',
    },
    {
      name: 'Model X',
      speed: '230 km/h',
      range: '580 km',
      doors: '5',
      power: '670 hp',
      price: '$99,990',
    },
    {
      name: 'Model E',
      speed: '220 km/h',
      range: '550 km',
      doors: '4',
      power: '550 hp',
      price: '$69,990',
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-black to-aura-dark">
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

        <div className="overflow-x-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl overflow-hidden border border-aura-blue/20"
          >
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="px-6 py-4 text-left text-white font-bold">Model</th>
                  <th className="px-6 py-4 text-center text-white font-bold">{t('speed')}</th>
                  <th className="px-6 py-4 text-center text-white font-bold">{t('range')}</th>
                  <th className="px-6 py-4 text-center text-white font-bold">{t('doors')}</th>
                  <th className="px-6 py-4 text-center text-white font-bold">{t('power')}</th>
                  <th className="px-6 py-4 text-center text-white font-bold">{t('price')}</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model, index) => (
                  <motion.tr
                    key={model.name}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="border-b border-gray-800 hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="text-xl font-bold text-aura-neon">{model.name}</span>
                    </td>
                    <td className="px-6 py-4 text-center text-gray-300">{model.speed}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{model.range}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{model.doors}</td>
                    <td className="px-6 py-4 text-center text-gray-300">{model.power}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-white font-bold">{model.price}</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

