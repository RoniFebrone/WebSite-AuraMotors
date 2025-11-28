'use client'

import { useTranslations } from 'next-intl'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import Image from 'next/image'
import { ArrowRight, Zap, Battery, Gauge } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function ModelsGallery() {
  const t = useTranslations('models')

  const models = [
    {
      name: 'Aura Model S',
      type: 'Sedan Premium',
      specs: {
        range: '650 km',
        power: '750 HP',
        acceleration: '2.1s',
      },
    },
    {
      name: 'Aura Model X',
      type: 'SUV Elétrico',
      specs: {
        range: '580 km',
        power: '680 HP',
        acceleration: '2.5s',
      },
    },
    {
      name: 'Aura Model E',
      type: 'Compacto Elétrico',
      specs: {
        range: '520 km',
        power: '450 HP',
        acceleration: '3.2s',
      },
    },
  ]

  return (
    <section id="models" className="py-24 bg-aura-dark relative overflow-hidden">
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
            Nossos Modelos
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Descubra nossa linha completa de veículos elétricos premium
          </p>
        </motion.div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          className="models-swiper"
        >
          {models.map((model, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative h-[600px] rounded-2xl overflow-hidden group cursor-pointer glass border border-aura-blue/20"
              >
                {/* Logo Section - Background */}
                <div className=" p-8">
                  <div className="absolute inset-0 bg-gradient-to-b from-aura-dark/40 via-transparent to-aura-dark/80"></div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative z-0 w-full h-full flex items-center justify-center opacity-30 group-hover:opacity-40 transition-opacity"
                  >
                    <Image
                      src="/Teste/logo2.svg"
                      alt={model.name}
                      width={300}
                      height={300}
                      className="w-auto h-auto "
                      style={{ filter: 'drop-shadow(0 0 20px rgba(0, 212, 255, 0.2))' }}
                    />
                  </motion.div>
                </div>

                {/* Content - Fixed at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-10">
                  <div className="mb-4">
                    <h3 className="text-3xl md:text-4xl font-bold mb-2 text-white">{model.name}</h3>
                    <p className="text-gray-300 text-lg">{model.type}</p>
                  </div>

                  {/* Specs */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="glass rounded-lg p-3 text-center">
                      <Battery className="mx-auto mb-1 text-aura-neon" size={20} />
                      <p className="text-xs text-gray-400 mb-1">Autonomia</p>
                      <p className="text-sm font-bold text-white">{model.specs.range}</p>
                    </div>
                    <div className="glass rounded-lg p-3 text-center">
                      <Zap className="mx-auto mb-1 text-aura-neon" size={20} />
                      <p className="text-xs text-gray-400 mb-1">Potência</p>
                      <p className="text-sm font-bold text-white">{model.specs.power}</p>
                    </div>
                    <div className="glass rounded-lg p-3 text-center">
                      <Gauge className="mx-auto mb-1 text-aura-neon" size={20} />
                      <p className="text-xs text-gray-400 mb-1">0-100 km/h</p>
                      <p className="text-sm font-bold text-white">{model.specs.acceleration}</p>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="w-full glass px-6 py-3 rounded-lg flex items-center justify-center gap-2 text-white font-medium hover:bg-white/10 transition-colors group/btn"
                  >
                    <span>Explorar Modelo</span>
                    <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" size={18} />
                  </motion.button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-aura-neon/50 rounded-2xl transition-all duration-300 opacity-0 group-hover:opacity-100 pointer-events-none"></div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        .models-swiper .swiper-button-next,
        .models-swiper .swiper-button-prev {
          color: #00D4FF;
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(10px);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid rgba(0, 212, 255, 0.3);
        }
        .models-swiper .swiper-button-next:after,
        .models-swiper .swiper-button-prev:after {
          font-size: 20px;
        }
        .models-swiper .swiper-button-next:hover,
        .models-swiper .swiper-button-prev:hover {
          background: rgba(0, 212, 255, 0.1);
          border-color: #00D4FF;
        }
        .models-swiper .swiper-pagination-bullet {
          background: rgba(0, 212, 255, 0.5);
          width: 12px;
          height: 12px;
        }
        .models-swiper .swiper-pagination-bullet-active {
          background: #00D4FF;
          width: 32px;
          border-radius: 6px;
        }
      `}</style>
    </section>
  )
}

