import { motion } from 'framer-motion'
import { useState } from 'react'
import { validateEmail } from '../../utils/validators'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) {
      setError('Ingresa un correo válido')
      return
    }
    setSubmitted(true)
    setError('')
    setEmail('')
  }

  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-dark-700 via-dark-800 to-dark-700 border border-dark-500/30 p-8 sm:p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-toytsuky-500/5 via-transparent to-toytsuky-500/5" />
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              Mantente al día con{' '}
              <span className="text-gradient">Toytsuky</span>
            </h2>
            <p className="text-silver mb-8">
              Sé el primero en enterarte de nuevos lanzamientos, eventos exclusivos y ofertas especiales.
            </p>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-toytsuky-500 font-medium"
              >
                ¡Gracias por suscribirte! Te mantendremos al tanto.
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError('') }}
                    placeholder="tu@correo.com"
                    className="w-full px-5 py-3.5 bg-dark-600/50 border border-dark-500/30 rounded-xl text-white placeholder-silver/50 outline-none focus:border-toytsuky-500/50 focus:ring-1 focus:ring-toytsuky-500/20 transition-all"
                    aria-label="Correo electrónico"
                  />
                  {error && <p className="text-red-400 text-xs mt-1 text-left">{error}</p>}
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-toytsuky-500 text-black font-semibold rounded-xl hover:bg-toytsuky-600 transition-all"
                >
                  Suscribirme
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
