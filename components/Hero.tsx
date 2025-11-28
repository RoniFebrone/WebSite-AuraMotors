'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const t = useTranslations('hero')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
      },
    }),
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image/Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-aura-dark/80 via-aura-dark/60 to-aura-dark z-10"></div>
        <Image
          src="/Teste/logo.svg"
          alt="Aura Model S"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 container mx-auto px-6 text-center"
      >
        {/* Title with letter animation */}
        <motion.h1
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6"
          variants={itemVariants}
        >
          <span className="flex items-center justify-center flex-wrap gap-2">
            {t('title').split('').map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                className={letter === ' ' ? 'w-4' : ''}
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl lg:text-3xl text-gray-300 mb-12 font-light"
        >
          {t('subtitle')}
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-aura-blue hover:bg-aura-blue-light text-white font-bold rounded-lg flex items-center gap-2 transition-colors neon-glow group"
          >
            {t('explorePerformance')}
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 glass text-white font-bold rounded-lg flex items-center gap-2 hover:bg-white/10 transition-colors group"
          >
            <Play className="group-hover:scale-110 transition-transform" size={20} />
            {t('virtualTestDrive')}
          </motion.button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute botton-3 left-1/2 transform-translate-x-1/2 z-60"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-aura-neon rounded-full flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-3 bg-aura-neon rounded-full"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

