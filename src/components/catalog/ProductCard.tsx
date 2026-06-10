import { motion } from 'framer-motion'
import { formatPrice, calculateDiscount, getStockLabel, getStockColor } from '../../utils/formatters'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import Button from '../ui/Button'
import type { Product } from '../../types'

interface ProductCardProps {
  product: Product
  index: number
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const { addItem, isInCart } = useCart()
  const { isAuthenticated, addToWishlist, removeFromWishlist, isInWishlist, setShowAuthModal } = useAuth()

  const inWishlist = isInWishlist(product.id)

  const handleWishlist = () => {
    if (!isAuthenticated) {
      setShowAuthModal(true)
      return
    }
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product.id)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group bg-dark-700/50 border border-dark-500/20 rounded-2xl overflow-hidden hover:border-toytsuky-500/20 hover:shadow-lg hover:shadow-toytsuky-500/5 transition-all duration-500"
    >
      <div className="relative aspect-[3/4] bg-dark-800 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {product.isOnSale && product.originalPrice && (
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded-lg shadow-lg">
              -{calculateDiscount(product.originalPrice, product.price)}%
            </span>
          </div>
        )}

        {product.isNew && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 bg-toytsuky-500 text-black text-xs font-bold rounded-lg shadow-lg">
              NUEVO
            </span>
          </div>
        )}

        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 rounded-xl bg-black/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-black/70"
          aria-label={inWishlist ? 'Quitar de wishlist' : 'Agregar a wishlist'}
        >
          <svg
            className={`w-4 h-4 ${inWishlist ? 'text-red-400 fill-red-400' : 'text-white'}`}
            viewBox="0 0 24 24"
            fill={inWishlist ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {!product.available && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white font-semibold text-lg">Agotado</span>
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-silver uppercase tracking-wider">{product.game}</p>
          <h3 className="text-white font-semibold text-sm leading-tight line-clamp-2 group-hover:text-toytsuky-500 transition-colors">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-silver bg-dark-600/50 px-2 py-0.5 rounded-md">
            {product.rarity.replace('-', ' ')}
          </span>
          <span className={`text-xs ${getStockColor(product.stock)}`}>
            {getStockLabel(product.stock)}
          </span>
        </div>

        <div className="flex items-baseline gap-2">
          <span className="text-toytsuky-500 font-bold text-lg">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-silver text-xs line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <Button
          variant={isInCart(product.id) ? 'secondary' : 'primary'}
          size="sm"
          className="w-full"
          disabled={!product.available}
          onClick={() => addItem(product)}
        >
          {!product.available ? 'Agotado' : isInCart(product.id) ? 'Agregado +' : 'Agregar al carrito'}
        </Button>
      </div>
    </motion.div>
  )
}
