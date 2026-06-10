import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'
import { validateEmail, validatePassword } from '../../utils/validators'
import Button from '../ui/Button'

type AuthView = 'login' | 'register' | 'forgot'

export default function AuthModal() {
  const { showAuthModal, setShowAuthModal, login, register, loginWithEmail } = useAuth()
  const [view, setView] = useState<AuthView>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleClose = () => {
    setShowAuthModal(false)
    setView('login')
    setEmail('')
    setPassword('')
    setName('')
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!validateEmail(email)) {
      setError('Ingresa un correo válido')
      return
    }

    if (view === 'register' && !name.trim()) {
      setError('Ingresa tu nombre')
      return
    }

    if (!validatePassword(password)) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return
    }

    setIsLoading(true)
    try {
      if (view === 'login') {
        await loginWithEmail(email, password)
      } else if (view === 'register') {
        await register(email, password, name)
      }
      handleClose()
    } catch {
      setError('Error al procesar la solicitud')
    } finally {
      setIsLoading(false)
    }
  }

  const handleProvider = async (provider: 'google' | 'facebook') => {
    setIsLoading(true)
    setError('')
    try {
      await login(provider)
      handleClose()
    } catch {
      setError(`Error al conectar con ${provider}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {showAuthModal && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-label={view === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
          >
            <div className="w-full max-w-md bg-dark-700 border border-dark-500/30 rounded-2xl overflow-hidden shadow-2xl">
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      {view === 'login' ? 'Bienvenido' : 'Crear cuenta'}
                    </h2>
                    <p className="text-silver text-sm mt-1">
                      {view === 'login'
                        ? 'Inicia sesión en Toytsuky'
                        : 'Únete a la comunidad Toytsuky'}
                    </p>
                  </div>
                  <button
                    onClick={handleClose}
                    className="p-2 text-silver hover:text-white rounded-xl hover:bg-white/5 transition-all"
                    aria-label="Cerrar"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-3 mb-6">
                  <button
                    onClick={() => handleProvider('google')}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-dark-500/30 rounded-xl text-white hover:bg-white/5 transition-all disabled:opacity-50"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                    </svg>
                    Continuar con Google
                  </button>
                  <button
                    onClick={() => handleProvider('facebook')}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-dark-500/30 rounded-xl text-white hover:bg-white/5 transition-all disabled:opacity-50"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#1877F2">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Continuar con Facebook
                  </button>
                </div>

                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-dark-500/30" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-dark-700 px-4 text-silver">o continúa con correo</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {view === 'register' && (
                    <div>
                      <label htmlFor="auth-name" className="block text-sm text-silver mb-1.5">
                        Nombre
                      </label>
                      <input
                        id="auth-name"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-dark-600/50 border border-dark-500/30 rounded-xl text-white placeholder-silver/30 outline-none focus:border-toytsuky-500/50 transition-all"
                        placeholder="Tu nombre"
                      />
                    </div>
                  )}
                  <div>
                    <label htmlFor="auth-email" className="block text-sm text-silver mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-dark-600/50 border border-dark-500/30 rounded-xl text-white placeholder-silver/30 outline-none focus:border-toytsuky-500/50 transition-all"
                      placeholder="tu@correo.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="auth-password" className="block text-sm text-silver mb-1.5">
                      Contraseña
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full px-4 py-3 bg-dark-600/50 border border-dark-500/30 rounded-xl text-white placeholder-silver/30 outline-none focus:border-toytsuky-500/50 transition-all"
                      placeholder="••••••••"
                    />
                  </div>

                  {error && (
                    <p className="text-red-400 text-sm" role="alert">
                      {error}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={isLoading}
                  >
                    {view === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}
                  </Button>
                </form>

                <div className="mt-6 text-center text-sm">
                  {view === 'login' ? (
                    <>
                      <button
                        onClick={() => setView('forgot')}
                        className="text-silver hover:text-toytsuky-500 transition-colors"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                      <p className="mt-2 text-silver">
                        ¿No tienes cuenta?{' '}
                        <button
                          onClick={() => setView('register')}
                          className="text-toytsuky-500 hover:text-toytsuky-400 transition-colors font-medium"
                        >
                          Regístrate
                        </button>
                      </p>
                    </>
                  ) : (
                    <p className="text-silver">
                      ¿Ya tienes cuenta?{' '}
                      <button
                        onClick={() => setView('login')}
                        className="text-toytsuky-500 hover:text-toytsuky-400 transition-colors font-medium"
                      >
                        Inicia sesión
                      </button>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
