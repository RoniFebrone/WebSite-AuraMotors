'use client'

import { useState, useEffect } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter, usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'

export default function Header() {
  const t = useTranslations('header')
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const changeLocale = (newLocale: string) => {
    const currentPath = pathname.replace(`/${locale}`, '') || '/'
    router.push(`/${newLocale}${currentPath}`)
  }

  const menuItems = [
    { key: 'home', href: `/${locale}` },
    { key: 'models', href: `/${locale}#models` },
    { key: 'performance', href: `/${locale}#performance` },
    { key: 'technology', href: `/${locale}#technology` },
    { key: 'contact', href: `/${locale}#contact` },
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glass shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center space-x-2 group">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="text-3xl font-bold"
            >
              <span className="text-white">AURA</span>
            </motion.div>
            <span className="text-sm tracking-widest text-gray-400 group-hover:text-aura-neon transition-colors">
              MOTORS
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group"
              >
                {t(item.key as any)}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-aura-neon group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </div>

          {/* Language Selector & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {['en', 'pt', 'fr'].map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLocale(lang)}
                  className={`px-2 py-1 text-xs font-medium rounded transition-colors ${
                    locale === lang
                      ? 'text-aura-neon bg-aura-blue/20'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2 bg-aura-blue hover:bg-aura-blue-light text-white font-medium rounded-lg transition-colors neon-glow"
            >
              {t('exploreModels')}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 space-y-4 pb-4"
            >
              {menuItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  {t(item.key as any)}
                </Link>
              ))}
              <div className="flex items-center space-x-2 pt-4 border-t border-gray-700">
                {['en', 'pt', 'fr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      changeLocale(lang)
                      setIsMobileMenuOpen(false)
                    }}
                    className={`px-3 py-1 text-xs font-medium rounded ${
                      locale === lang
                        ? 'text-aura-neon bg-aura-blue/20'
                        : 'text-gray-400'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-full px-6 py-2 bg-aura-blue text-white font-medium rounded-lg"
              >
                {t('exploreModels')}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}

