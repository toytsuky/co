import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '../../data/products'
import { useDebounce } from '../../hooks/useDebounce'
import ProductCard from './ProductCard'
import ProductFilters from './ProductFilters'
import { ProductCardSkeleton } from '../ui/Skeleton'
import type { FilterState, Product } from '../../types'

const defaultFilters: FilterState = {
  game: 'all',
  type: 'all',
  rarity: 'all',
  condition: 'all',
  minPrice: 0,
  maxPrice: 1000000,
  expansion: '',
  available: false,
  search: '',
  sortBy: 'newest',
}

const ITEMS_PER_PAGE = 12

export default function ProductGrid() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE)
  const [isLoading, setIsLoading] = useState(false)

  const debouncedSearch = useDebounce(filters.search, 300)

  const filtered = useMemo(() => {
    let result = [...products] as Product[]

    if (filters.game !== 'all') {
      result = result.filter(p => p.game === filters.game)
    }
    if (filters.type !== 'all') {
      result = result.filter(p => p.type === filters.type)
    }
    if (filters.rarity !== 'all') {
      result = result.filter(p => p.rarity === filters.rarity)
    }
    if (filters.condition !== 'all') {
      result = result.filter(p => p.condition === filters.condition)
    }
    if (filters.expansion) {
      result = result.filter(p => p.expansion === filters.expansion)
    }
    if (filters.available) {
      result = result.filter(p => p.available)
    }
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase()
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.game.toLowerCase().includes(q) ||
          p.expansion.toLowerCase().includes(q),
      )
    }

    switch (filters.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    return result
  }, [filters, debouncedSearch])

  const visibleProducts = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const loadMore = () => {
    setIsLoading(true)
    setTimeout(() => {
      setVisibleCount(prev => prev + ITEMS_PER_PAGE)
      setIsLoading(false)
    }, 300)
  }

  return (
    <section id="catalogo" className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Catálogo <span className="text-gradient">Premium</span>
          </h2>
          <p className="text-silver max-w-2xl">
            Explora nuestra colección curada de cartas individuales, productos sellados y accesorios.
          </p>

          <div className="mt-6 max-w-md">
            <div className="relative">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-silver" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={filters.search}
                onChange={e => setFilters({ ...filters, search: e.target.value })}
                placeholder="Buscar en el catálogo..."
                className="w-full pl-12 pr-4 py-3 bg-dark-700/50 border border-dark-500/20 rounded-xl text-white placeholder-silver/50 outline-none focus:border-toytsuky-500/30 transition-all"
                aria-label="Buscar en el catálogo"
              />
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <ProductFilters filters={filters} onChange={setFilters} />
          </aside>

          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <p className="text-silver text-sm">
                {filtered.length} {filtered.length === 1 ? 'producto encontrado' : 'productos encontrados'}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {visibleProducts.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-16"
                >
                  <svg className="w-16 h-16 text-dark-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-silver text-lg">No encontramos productos con esos filtros</p>
                  <button
                    onClick={() => setFilters(defaultFilters)}
                    className="mt-4 text-toytsuky-500 hover:text-toytsuky-400 transition-colors text-sm"
                  >
                    Limpiar filtros
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={filters.game + filters.type + filters.sortBy}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
                >
                  {visibleProducts.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                  {isLoading &&
                    Array.from({ length: 3 }).map((_, i) => <ProductCardSkeleton key={`skel-${i}`} />)}
                </motion.div>
              )}
            </AnimatePresence>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  onClick={loadMore}
                  disabled={isLoading}
                  className="px-8 py-3 border border-toytsuky-500/30 text-toytsuky-500 rounded-xl hover:bg-toytsuky-500/10 transition-all font-medium disabled:opacity-50"
                >
                  {isLoading ? 'Cargando...' : `Ver más (${filtered.length - visibleCount} restantes)`}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
