/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useCallback, type ReactNode } from 'react'
import type { User, AuthProvider, LoyaltyTier } from '../types'

export interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  showAuthModal: boolean
  setShowAuthModal: (show: boolean) => void
  login: (provider: AuthProvider) => Promise<void>
  logout: () => void
  register: (email: string, password: string, name: string) => Promise<void>
  loginWithEmail: (email: string, password: string) => Promise<void>
  addToWishlist: (productId: string) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
}

export const AuthContext = createContext<AuthContextType | null>(null)

const mockUser: User = {
  uid: 'mock-001',
  email: 'coleccionista@toytsuky.com',
  displayName: 'Coleccionista Toytsuky',
  photoURL: undefined,
  loyalty: {
    tier: 'coleccionista' as LoyaltyTier,
    points: 2500,
    pointsToNext: 2500,
    purchases: 12,
    referrals: 3,
    reviews: 5,
  },
  wishlist: ['poke-001', 'ygo-001'],
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [showAuthModal, setShowAuthModal] = useState(false)

  const login = useCallback(async (_provider: AuthProvider) => {
    // Firebase: signInWithPopup(auth, provider)
    void _provider
    await new Promise(resolve => setTimeout(resolve, 500))
    setUser(mockUser)
    setShowAuthModal(false)
  }, [])

  const loginWithEmail = useCallback(async (_email: string, _password: string) => {
    // Firebase: signInWithEmailAndPassword(auth, email, password)
    void _email
    void _password
    await new Promise(resolve => setTimeout(resolve, 500))
    setUser(mockUser)
    setShowAuthModal(false)
  }, [])

  const register = useCallback(async (_email: string, _password: string, _name: string) => {
    // Firebase: createUserWithEmailAndPassword(auth, email, password)
    void _email
    void _password
    void _name
    await new Promise(resolve => setTimeout(resolve, 500))
    setUser(mockUser)
    setShowAuthModal(false)
  }, [])

  const logout = useCallback(() => {
    // Firebase: signOut(auth)
    setUser(null)
  }, [])

  const addToWishlist = useCallback((productId: string) => {
    setUser(prev => {
      if (!prev || prev.wishlist.includes(productId)) return prev
      return { ...prev, wishlist: [...prev.wishlist, productId] }
    })
  }, [])

  const removeFromWishlist = useCallback((productId: string) => {
    setUser(prev => {
      if (!prev) return prev
      return { ...prev, wishlist: prev.wishlist.filter(id => id !== productId) }
    })
  }, [])

  const isInWishlist = useCallback(
    (productId: string) => user?.wishlist.includes(productId) ?? false,
    [user],
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        showAuthModal,
        setShowAuthModal,
        login,
        logout,
        register,
        loginWithEmail,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
