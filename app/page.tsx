'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ChevronDown, X, Mail } from 'lucide-react'
import Image from 'next/image'

import img1 from '../images/1.jpeg'
import img2 from '../images/2.jpeg'
import img3 from '../images/3.jpeg'
import img4 from '../images/4.jpeg'
import img5 from '../images/5.png'
import img6 from '../images/6.png'

// Animated Background Particles
function AnimatedParticles() {
  const particles = Array.from({ length: 15 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 4,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{ left: `${particle.left}%` }}
          initial={{ top: '-10%', opacity: 0 }}
          animate={{ top: '110%', opacity: [0, 1, 1, 0] }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
          }}
        >
          <Heart
            size={Math.random() > 0.5 ? 16 : 24}
            className="text-pink-400 fill-pink-400"
          />
        </motion.div>
      ))}
    </div>
  )
}

// Hero Section with Animated Title
function HeroSection() {
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: 'easeOut',
      },
    }),
  }

  const words = ['Pour la', 'meilleure', 'maman', 'du monde', '❤️']

  return (
    <section className="min-h-screen flex items-center justify-center gradient-romantic pt-20 pb-20">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="mb-8"
        >
          <Heart
            size={80}
            className="mx-auto text-pink-500 fill-pink-500 heartbeat"
          />
        </motion.div>

        <div className="space-y-4 mb-12">
          <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500">
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {words.map((word, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={titleVariants}
                  initial="hidden"
                  animate="visible"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </h1>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-lg md:text-xl text-purple-700 mb-12 max-w-2xl mx-auto"
        >
          Un site web créé avec amour pour célébrer la femme extraordinaire que tu es.
        </motion.p>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown
            size={32}
            className="mx-auto text-pink-500 animate-bounce"
          />
        </motion.div>
      </div>
    </section>
  )
}

// Photo Gallery Section
function PhotoGallery() {
  const sources = [img1, img2, img3, img4, img5, img6]

  const photos = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    src: sources[i],
    color: [
      'from-pink-300 to-pink-200',
      'from-purple-300 to-purple-200',
      'from-rose-300 to-pink-200',
      'from-violet-300 to-purple-200',
      'from-pink-300 to-rose-200',
      'from-purple-300 to-pink-200',
    ][i],
  }))

  return (
    <section className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pink-300"
            style={{
              width: '200px',
              height: '200px',
              left: `${i * 30}%`,
              top: `${i * 20}%`,
            }}
            animate={{ y: [0, 20, 0] }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold text-center mb-16 text-purple-900"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Galerie de Souvenirs
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className={`aspect-square rounded-2xl bg-gradient-to-br ${photo.color} p-1 cursor-pointer shadow-lg hover:shadow-2xl transition-shadow`}
            >
              <div className="w-full h-full rounded-xl relative overflow-hidden">
                <Image
                  src={photo.src}
                  alt={`Photo ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Typewriter Message Section
function TypewriterMessage() {
  const [displayedText, setDisplayedText] = useState('')
  const fullText =
    'Tu es la personne la plus importante de ma vie. Ton amour, ta force et ta présence m\'ont aidée à devenir la personne que je suis aujourd\'hui. Chaque jour, tu me montres ce que signifie aimer inconditionnellement, et je suis infiniment reconnaissante pour tout ce que tu as fait pour moi.'

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 30)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-24 px-4 bg-gradient-to-r from-pink-50 to-purple-50">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glassmorphism p-12 md:p-16"
        >
          <p
            className="text-lg md:text-xl leading-relaxed text-purple-900 min-h-40"
            style={{ fontFamily: 'var(--font-lora)' }}
          >
            {displayedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-2xl text-pink-500"
            >
              |
            </motion.span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}

// 3D Opening Card Section
function OpeningCard() {
  const [isOpen, setIsOpen] = useState(false)
  const [isOpenFather, setIsOpenFather] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const cardRefFather = useRef<HTMLDivElement>(null)

  return (
    <section className="py-24 px-4 bg-white">
      <div className="container mx-auto max-w-2xl">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 text-purple-900"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Une Surprise pour Toi
        </motion.h2>

        <div className="flex justify-center min-h-80 gap-8">
          {/* Card for Mom */}
          <motion.div
            ref={cardRef}
            onClick={() => setIsOpen(!isOpen)}
            className="cursor-pointer perspective"
            animate={isOpen ? { rotateY: 180 } : { rotateY: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{
              transformStyle: 'preserve-3d',
              width: '280px',
              height: '320px',
            }}
          >
            <div
              className={`w-full h-full rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center transition-all ${
                isOpen
                  ? 'bg-gradient-to-br from-pink-200 to-purple-200'
                  : 'bg-gradient-to-br from-purple-300 to-pink-300 glassmorphism'
              }`}
              style={{
                backfaceVisibility: 'hidden',
                transform: isOpen ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {!isOpen ? (
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart
                      size={64}
                      className="mx-auto text-white fill-white mb-4"
                    />
                  </motion.div>
                  <p className="text-white font-bold text-xl">Clique-moi</p>
                </div>
              ) : (
                <div className="text-center">
                  <Mail size={40} className="mx-auto text-purple-800 mb-4" />
                  <p className="text-purple-900 font-semibold text-lg mb-4">
                    Je t'aime infiniment ❤️
                  </p>
                  <p className="text-purple-800 text-sm">
                    Merci d'être la meilleure maman du monde
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Card for Dad */}
          <motion.div
            ref={cardRefFather}
            onClick={() => setIsOpenFather(!isOpenFather)}
            className="cursor-pointer perspective"
            animate={isOpenFather ? { rotateY: 180 } : { rotateY: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            style={{
              transformStyle: 'preserve-3d',
              width: '280px',
              height: '320px',
            }}
          >
            <div
              className={`w-full h-full rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center transition-all ${
                isOpenFather
                  ? 'bg-gradient-to-br from-blue-200 to-sky-200'
                  : 'bg-gradient-to-br from-sky-300 to-blue-300 glassmorphism'
              }`}
              style={{
                backfaceVisibility: 'hidden',
                transform: isOpenFather ? 'rotateY(180deg)' : 'rotateY(0deg)',
              }}
            >
              {!isOpenFather ? (
                <div className="text-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Heart
                      size={56}
                      className="mx-auto text-white fill-white mb-4"
                    />
                  </motion.div>
                  <p className="text-white font-bold text-xl">Clique-moi</p>
                </div>
              ) : (
                <div className="text-center">
                  <Mail size={40} className="mx-auto text-sky-800 mb-4" />
                  <p className="text-sky-900 font-semibold text-lg mb-4">
                    Merci Papa ❤️
                  </p>
                  <p className="text-sky-800 text-sm">
                    Pour tout ton soutien et ton amour inconditionnel
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-gray-600 mt-8"
        >
          Clique sur la carte pour découvrir la surprise
        </motion.p>
      </div>
    </section>
  )
}

// Floating Hearts Background Animation
function FloatingHearts() {
  const [hearts, setHearts] = useState<
    Array<{ id: number; x: number; y: number; delay: number }>
  >([])

  useEffect(() => {
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2,
    }))
    setHearts(newHearts)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-pink-300 opacity-40"
          style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() > 0.5 ? 20 : -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            delay: heart.delay,
            repeat: Infinity,
          }}
        >
          <Heart size={Math.random() > 0.5 ? 20 : 32} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  )
}

// Footer Section
function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="py-12 px-4 bg-gradient-to-r from-purple-900 to-pink-900 text-white"
    >
      <div className="container mx-auto text-center">
        <p className="text-lg mb-4">Avec tout mon amour ❤️</p>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <Heart size={32} className="mx-auto fill-white text-white" />
        </motion.div>
      </div>
    </motion.footer>
  )
}

// Main Page Component
export default function Home() {
  return (
    <main className="relative min-h-screen">
      <AnimatedParticles />
      <FloatingHearts />
      <HeroSection />
      <PhotoGallery />
      <TypewriterMessage />
      <OpeningCard />
      <Footer />
    </main>
  )
}
