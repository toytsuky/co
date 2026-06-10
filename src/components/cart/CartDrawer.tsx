import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../../hooks/useCart'
import { formatPrice } from '../../utils/formatters'
import CartItem from './CartItem'
import Button from '../ui/Button'

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, totalPrice, totalItems, updateQuantity, removeItem, clearCart } = useCart()

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-dark-800 border-l border-dark-500/20 z-50 flex flex-col"
            role="dialog"
            aria-label="Carrito de compras"
          >
            <div className="flex items-center justify-between p-6 border-b border-dark-500/20">
              <div>
                <h2 className="text-xl font-bold text-white">Carrito</h2>
                <p className="text-silver text-sm">{totalItems} artículos</p>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-400 hover:text-red-300 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/10"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                  aria-label="Cerrar carrito"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-16">
                  <svg className="w-16 h-16 text-dark-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                  <p className="text-silver">Tu carrito está vacío</p>
                  <p className="text-silver text-xs mt-1">Agrega productos para continuar</p>
                </div>
              ) : (
                <AnimatePresence>
                  {items.map(item => (
                    <CartItem
                      key={item.product.id}
                      item={item}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeItem}
                    />
                  ))}
                </AnimatePresence>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-dark-500/20 p-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-silver">Subtotal</span>
                    <span className="text-white">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-silver">Envío</span>
                    <span className="text-silver">Calculado al pagar</span>
                  </div>
                  <div className="border-t border-dark-500/20 pt-2 flex items-center justify-between">
                    <span className="text-white font-semibold">Total</span>
                    <span className="text-toytsuky-500 font-bold text-xl">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                </div>
                <Button variant="primary" size="lg" className="w-full" onClick={onClose}>
                  Ir a Pagar
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
