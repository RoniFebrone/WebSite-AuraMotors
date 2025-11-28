'use client'

import Hero from '@/components/Hero'
import Features from '@/components/Features'
import ModelViewer3D from '@/components/3d/ModelViewer3D'
import ModelsGallery from '@/components/ModelsGallery'
import Technology from '@/components/Technology'
import Comparison from '@/components/Comparison'
import Testimonials from '@/components/Testimonials'
import Dealers from '@/components/Dealers'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <ModelViewer3D />
      <ModelsGallery />
      <Technology />
      <Comparison />
      <Testimonials />
      <Dealers />
    </div>
  )
}
