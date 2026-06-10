export type Game =
  | 'pokemon'
  | 'yugioh'
  | 'onepiece'
  | 'digimon'
  | 'magic'
  | 'riftbound'
  | 'all'

export type ProductType = 'single' | 'sealed' | 'accessory' | 'collectible'

export type Rarity =
  | 'common'
  | 'uncommon'
  | 'rare'
  | 'super-rare'
  | 'ultra-rare'
  | 'secret-rare'
  | 'alt-art'

export type ProductCondition = 'mint' | 'near-mint' | 'excellent' | 'good' | 'played'

export interface Product {
  id: string
  name: string
  game: Game
  type: ProductType
  rarity: Rarity
  condition: ProductCondition
  expansion: string
  price: number
  originalPrice?: number
  image: string
  description: string
  stock: number
  available: boolean
  isFeatured: boolean
  isNew: boolean
  isOnSale: boolean
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export type PaymentMethod =
  | 'wompi'
  | 'nequi'
  | 'bancolombia'
  | 'daviplata'
  | 'pse'
  | 'paypal'
  | 'stripe'

export type LoyaltyTier = 'novato' | 'coleccionista' | 'maestro' | 'leyenda'

export interface LoyaltyInfo {
  tier: LoyaltyTier
  points: number
  pointsToNext: number
  purchases: number
  referrals: number
  reviews: number
}

export interface User {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  loyalty: LoyaltyInfo
  wishlist: string[]
}

export interface FilterState {
  game: Game
  type: ProductType | 'all'
  rarity: Rarity | 'all'
  condition: ProductCondition | 'all'
  minPrice: number
  maxPrice: number
  expansion: string
  available: boolean
  search: string
  sortBy: 'price-asc' | 'price-desc' | 'name' | 'newest'
}

export type AuthProvider = 'google' | 'facebook' | 'email'
