import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useDebounce } from '../../hooks/useDebounce'
import { products } from '../../data/products'
import { formatPrice } from '../../utils/formatters'
import type { Product } from '../../types'

interface SearchBarProps {
  isOpen: boolean
  onClose: () => void
  onSelectProduct?: (product: Product) => void
}

export default function SearchBar({ isOpen, onClose, onSelectProduct }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 300)
  const inputRef = useRef<HTMLInputElement>(null)
  const prevOpen = useRef(isOpen)

  const results = products.filter(
    p =>
      p.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      p.game.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      p.expansion.toLowerCase().includes(debouncedQuery.toLowerCase()),
  )

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus()
    } else if (prevOpen.current && !isOpen) {
      setQuery('')
    }
    prevOpen.current = isOpen
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-dark-700 border border-dark-500/30 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-dark-500/30">
              <svg className="w-5 h-5 text-toytsuky-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Busca cartas, juegos, expansiones..."
                className="flex-1 bg-transparent text-white placeholder-silver/50 outline-none text-lg"
                aria-label="Buscar productos"
              />
              <button
                onClick={onClose}
                className="text-silver hover:text-white p-1 rounded-lg hover:bg-white/5"
                aria-label="Cerrar búsqueda"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {debouncedQuery && (
              <div className="max-h-96 overflow-y-auto p-2">
                {results.length === 0 ? (
                  <div className="text-center py-8 text-silver">
                    <p>No se encontraron resultados para "{debouncedQuery}"</p>
                  </div>
                ) : (
                  results.slice(0, 10).map(product => (
                    <button
                      key={product.id}
                      onClick={() => {
                        onSelectProduct?.(product)
                        onClose()
                      }}
                      className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors text-left group"
                    >
                      <div className="w-12 h-16 rounded-lg bg-dark-500/50 overflow-hidden flex-shrink-0">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-medium truncate group-hover:text-toytsuky-500 transition-colors">
                          {product.name}
                        </p>
                        <p className="text-silver text-sm truncate">{product.expansion}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="text-toytsuky-500 font-semibold">{formatPrice(product.price)}</p>
                        <p className="text-silver text-xs">{product.available ? 'En stock' : 'Agotado'}</p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
