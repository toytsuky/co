import { motion } from 'framer-motion'
import { formatPrice } from '../../utils/formatters'
import type { CartItem as CartItemType } from '../../types'

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (id: string, qty: number) => void
  onRemove: (id: string) => void
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      className="flex gap-4 p-4 bg-dark-600/30 rounded-xl border border-dark-500/20 group"
    >
      <div className="w-16 h-20 rounded-lg bg-dark-800 overflow-hidden flex-shrink-0">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-contain p-1"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-white text-sm font-medium truncate">{item.product.name}</h4>
        <p className="text-silver text-xs mt-0.5">{item.product.game}</p>
        <p className="text-toytsuky-500 font-semibold text-sm mt-1">
          {formatPrice(item.product.price)}
        </p>

        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center border border-dark-500/30 rounded-lg overflow-hidden">
            <button
              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center text-silver hover:text-white hover:bg-white/5 transition-colors text-sm"
              aria-label="Disminuir cantidad"
            >
              -
            </button>
            <span className="w-8 text-center text-white text-sm font-medium">
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
              disabled={item.quantity >= item.product.stock}
              className="w-7 h-7 flex items-center justify-center text-silver hover:text-white hover:bg-white/5 transition-colors text-sm disabled:opacity-30"
              aria-label="Aumentar cantidad"
            >
              +
            </button>
          </div>

          <button
            onClick={() => onRemove(item.product.id)}
            className="text-silver hover:text-red-400 transition-colors p-1"
            aria-label={`Eliminar ${item.product.name} del carrito`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      <div className="text-right flex-shrink-0">
        <p className="text-white font-semibold">
          {formatPrice(item.product.price * item.quantity)}
        </p>
      </div>
    </motion.div>
  )
}
