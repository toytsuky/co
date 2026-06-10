import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Button from '../ui/Button'
import { products } from '../../data/products'
import { formatPrice } from '../../utils/formatters'

const featuredProducts = products.filter(p => p.isFeatured).slice(0, 6)

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Sección principal"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-toytsuky-500/5 via-transparent to-black/60 z-[1]" />
      <div className="absolute inset-0 grid-pattern opacity-40 z-[1]" />

      <motion.div style={{ y, opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-toytsuky-500/10 border border-toytsuky-500/20 text-toytsuky-500 text-xs font-medium mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-toytsuky-500 animate-pulse" />
                Premium TCG Platform
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight mb-6"
            >
              <span className="text-white">El Futuro del</span>
              <br />
              <span className="text-gradient">Coleccionismo</span>
              <br />
              <span className="text-white">TCG</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
              className="text-lg sm:text-xl text-silver leading-relaxed mb-8 max-w-lg"
            >
              La plataforma más moderna de juegos de cartas coleccionables en Colombia. 
              Pokémon, Yu-Gi-Oh!, One Piece, Digimon, Magic y más.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
              className="flex flex-wrap gap-4"
            >
              <Button
                size="lg"
                variant="primary"
                onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Comprar Singles
              </Button>
              <Button
                size="lg"
                variant="secondary"
                onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Ver Productos Sellados
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
            className="hidden lg:block relative"
          >
            <div className="absolute -inset-20 bg-gradient-radial from-toytsuky-500/10 via-transparent to-transparent rounded-full" />
            <div className="relative grid grid-cols-2 gap-4">
              {featuredProducts.slice(0, 4).map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + i * 0.1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`bg-dark-700/80 backdrop-blur-sm border border-dark-500/30 rounded-2xl overflow-hidden group cursor-pointer ${
                    i === 0 ? 'row-span-2' : ''
                  }`}
                >
                  <div className={`${i === 0 ? 'aspect-[3/4]' : 'aspect-square'} relative overflow-hidden`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    {product.isOnSale && product.originalPrice && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </span>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-white font-semibold text-sm truncate">{product.name}</p>
                    <p className="text-toytsuky-500 font-bold">{formatPrice(product.price)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })}
          className="text-silver hover:text-toytsuky-500 transition-colors"
          aria-label="Scroll para ver más"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  )
}
