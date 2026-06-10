export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export const getStockLabel = (stock: number): string => {
  if (stock === 0) return 'Agotado'
  if (stock <= 3) return `Últimas ${stock}`
  if (stock <= 10) return 'Pocas unidades'
  return 'En stock'
}

export const getStockColor = (stock: number): string => {
  if (stock === 0) return 'text-red-400'
  if (stock <= 3) return 'text-yellow-400'
  return 'text-green-400'
}

export const calculateDiscount = (original: number, current: number): number => {
  return Math.round(((original - current) / original) * 100)
}
