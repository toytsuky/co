import { motion } from 'framer-motion'
import { games, expansions, rarityLabels } from '../../data/products'
import type { FilterState, Rarity, ProductCondition, ProductType } from '../../types'

interface ProductFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
}

const types: { value: ProductType | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'single', label: 'Singles' },
  { value: 'sealed', label: 'Sellado' },
  { value: 'accessory', label: 'Accesorios' },
  { value: 'collectible', label: 'Coleccionables' },
]

const conditions: { value: ProductCondition | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'mint', label: 'Mint' },
  { value: 'near-mint', label: 'Near Mint' },
  { value: 'excellent', label: 'Excellent' },
  { value: 'good', label: 'Good' },
  { value: 'played', label: 'Played' },
]

const sortOptions = [
  { value: 'newest', label: 'Más recientes' },
  { value: 'price-asc', label: 'Menor precio' },
  { value: 'price-desc', label: 'Mayor precio' },
  { value: 'name', label: 'Nombre A-Z' },
] as const

export default function ProductFilters({ filters, onChange }: ProductFiltersProps) {
  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onChange({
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
    })
  }

  const hasActiveFilters =
    filters.game !== 'all' ||
    filters.type !== 'all' ||
    filters.rarity !== 'all' ||
    filters.condition !== 'all' ||
    filters.expansion !== '' ||
    filters.search !== ''

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-dark-700/50 border border-dark-500/20 rounded-2xl p-6 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">Filtros</h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-toytsuky-500 hover:text-toytsuky-400 transition-colors"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Juego</label>
        <div className="flex flex-wrap gap-2">
          {games.map(game => (
            <button
              key={game.value}
              onClick={() => updateFilter('game', game.value)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                filters.game === game.value
                  ? 'bg-toytsuky-500/10 border-toytsuky-500/30 text-toytsuky-500'
                  : 'bg-dark-600/30 border-dark-500/20 text-silver hover:text-white hover:border-dark-500/40'
              }`}
            >
              {game.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Tipo</label>
        <div className="flex flex-wrap gap-2">
          {types.map(t => (
            <button
              key={t.value}
              onClick={() => updateFilter('type', t.value)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                filters.type === t.value
                  ? 'bg-toytsuky-500/10 border-toytsuky-500/30 text-toytsuky-500'
                  : 'bg-dark-600/30 border-dark-500/20 text-silver hover:text-white hover:border-dark-500/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Rareza</label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('rarity', 'all')}
            className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
              filters.rarity === 'all'
                ? 'bg-toytsuky-500/10 border-toytsuky-500/30 text-toytsuky-500'
                : 'bg-dark-600/30 border-dark-500/20 text-silver hover:text-white hover:border-dark-500/40'
            }`}
          >
            Todas
          </button>
          {Object.entries(rarityLabels).map(([value, label]) => (
            <button
              key={value}
              onClick={() => updateFilter('rarity', value as Rarity)}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                filters.rarity === value
                  ? 'bg-toytsuky-500/10 border-toytsuky-500/30 text-toytsuky-500'
                  : 'bg-dark-600/30 border-dark-500/20 text-silver hover:text-white hover:border-dark-500/40'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Estado</label>
        <div className="flex flex-wrap gap-2">
          {conditions.map(c => (
            <button
              key={c.value}
              onClick={() => updateFilter('condition', c.value as ProductCondition | 'all')}
              className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                filters.condition === c.value
                  ? 'bg-toytsuky-500/10 border-toytsuky-500/30 text-toytsuky-500'
                  : 'bg-dark-600/30 border-dark-500/20 text-silver hover:text-white hover:border-dark-500/40'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Expansión</label>
        <select
          value={filters.expansion}
          onChange={e => updateFilter('expansion', e.target.value)}
          className="w-full px-3 py-2 bg-dark-600/30 border border-dark-500/20 rounded-lg text-white text-sm outline-none focus:border-toytsuky-500/30 transition-all"
          aria-label="Filtrar por expansión"
        >
          <option value="">Todas las expansiones</option>
          {expansions.map(exp => (
            <option key={exp} value={exp}>{exp}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm text-silver mb-2">Ordenar por</label>
        <select
          value={filters.sortBy}
          onChange={e => updateFilter('sortBy', e.target.value as FilterState['sortBy'])}
          className="w-full px-3 py-2 bg-dark-600/30 border border-dark-500/20 rounded-lg text-white text-sm outline-none focus:border-toytsuky-500/30 transition-all"
          aria-label="Ordenar productos"
        >
          {sortOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="available-only"
          checked={filters.available}
          onChange={e => updateFilter('available', e.target.checked)}
          className="w-4 h-4 rounded border-dark-500 bg-dark-600 text-toytsuky-500 focus:ring-toytsuky-500/30"
        />
        <label htmlFor="available-only" className="text-sm text-silver cursor-pointer">
          Solo disponibles
        </label>
      </div>
    </motion.div>
  )
}
