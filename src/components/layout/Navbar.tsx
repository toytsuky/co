import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollPosition } from '../../hooks/useScrollPosition'
import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import SearchBar from '../ui/SearchBar'
import CartDrawer from '../cart/CartDrawer'
import AuthModal from '../auth/AuthModal'

const navLinks = [
  { label: 'Inicio', href: '#hero' },
  { label: 'Singles', href: '#catalogo' },
  { label: 'Sellado', href: '#catalogo' },
  { label: 'Pokémon', href: '#catalogo' },
  { label: 'Yu-Gi-Oh!', href: '#catalogo' },
  { label: 'One Piece', href: '#catalogo' },
  { label: 'Digimon', href: '#catalogo' },
  { label: 'Magic', href: '#catalogo' },
  { label: 'Eventos', href: '#comunidad' },
  { label: 'Comunidad', href: '#comunidad' },
]

export default function Navbar() {
  const { isScrolled } = useScrollPosition()
  const { totalItems } = useCart()
  const { isAuthenticated, user, setShowAuthModal, logout } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-black/90 backdrop-blur-xl border-b border-dark-500/20 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Navegación principal"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <a href="#hero" className="flex items-center gap-2 group" aria-label="Toytsuky - Inicio">
              <div className="w-8 h-8 rounded-lg bg-toytsuky-500 flex items-center justify-center">
                <span className="text-black font-black text-lg">T</span>
              </div>
              <span className="font-bold text-lg tracking-tight text-white group-hover:text-toytsuky-500 transition-colors hidden sm:block">
                TOYTSUKY
              </span>
            </a>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm text-silver hover:text-white rounded-lg hover:bg-white/5 transition-all duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2.5 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                aria-label="Buscar productos"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <div className="relative">
                <button
                  onClick={() => (isAuthenticated ? setUserMenuOpen(!userMenuOpen) : setShowAuthModal(true))}
                  className="p-2.5 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                  aria-label={isAuthenticated ? 'Menú de usuario' : 'Iniciar sesión'}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </button>
                <AnimatePresence>
                  {userMenuOpen && isAuthenticated && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-2 w-56 bg-dark-700 border border-dark-500/30 rounded-xl overflow-hidden shadow-xl"
                    >
                      <div className="p-4 border-b border-dark-500/30">
                        <p className="text-white font-medium truncate">{user?.displayName}</p>
                        <p className="text-silver text-xs truncate">{user?.email}</p>
                      </div>
                      <div className="p-2">
                        <button className="w-full px-3 py-2 text-left text-sm text-silver hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                          Mi perfil
                        </button>
                        <button className="w-full px-3 py-2 text-left text-sm text-silver hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                          Wishlist ({user?.wishlist.length ?? 0})
                        </button>
                        <button className="w-full px-3 py-2 text-left text-sm text-silver hover:text-white rounded-lg hover:bg-white/5 transition-colors">
                          Mi lealtad
                        </button>
                        <button
                          onClick={logout}
                          className="w-full px-3 py-2 text-left text-sm text-red-400 hover:text-red-300 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          Cerrar sesión
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                className="p-2.5 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all relative"
                aria-label="Wishlist"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>

              <button
                onClick={() => setCartOpen(true)}
                className="p-2.5 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all relative"
                aria-label={`Carrito de compras, ${totalItems} artículos`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-toytsuky-500 text-black text-xs font-bold rounded-full flex items-center justify-center">
                    {totalItems > 9 ? '9+' : totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={mobileMenuOpen}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-dark-500/20 bg-black/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="px-4 py-4 space-y-1">
                {navLinks.map(link => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <AuthModal />
    </>
  )
}
