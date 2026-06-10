import { motion } from 'framer-motion'

const tiers = [
  {
    name: 'Novato',
    icon: '⭐',
    points: 0,
    color: 'from-silver/20 to-silver/5',
    border: 'border-silver/20',
    textColor: 'text-silver',
    benefits: ['Acceso a la tienda', 'Noticias y lanzamientos'],
  },
  {
    name: 'Coleccionista',
    icon: '🌟',
    points: 5000,
    color: 'from-toytsuky-500/20 to-toytsuky-500/5',
    border: 'border-toytsuky-500/30',
    textColor: 'text-toytsuky-500',
    benefits: ['Descuento 5%', 'Acceso anticipado', 'Envío gratis nacional'],
  },
  {
    name: 'Maestro',
    icon: '💫',
    points: 15000,
    color: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/30',
    textColor: 'text-purple-400',
    benefits: ['Descuento 10%', 'Eventos exclusivos', 'Carta promocional mensual', 'Soporte prioritario'],
  },
  {
    name: 'Leyenda Toytsuky',
    icon: '👑',
    points: 30000,
    color: 'from-gold/20 to-gold/5',
    border: 'border-gold/30',
    textColor: 'text-gold',
    benefits: [
      'Descuento 15%',
      'Invitación a lanzamientos',
      'Caja sellada de regalo anual',
      'Nombre en Hall of Fame',
      'Asesoría personalizada',
    ],
  },
]

const waysToEarn = [
  {
    title: 'Comprar productos',
    description: 'Gana 1 punto por cada $1,000 COP gastados',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
    ),
  },
  {
    title: 'Referir amigos',
    description: 'Gana 500 puntos por cada amigo que se registre y compre',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Reseñar productos',
    description: 'Gana 100 puntos por cada reseña con foto publicada',
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
]

export default function LoyaltyProgram() {
  return (
    <section className="py-20 sm:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-toytsuky-500/5 via-transparent to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-toytsuky-500/10 border border-toytsuky-500/20 text-toytsuky-500 text-xs font-medium mb-4">
            Programa de Lealtad
          </span>
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Sube de nivel con{' '}
            <span className="text-gradient">Toytsuky</span>
          </h2>
          <p className="text-silver max-w-2xl mx-auto">
            Cada compra te acerca a nuevos beneficios. Mientras más coleccionas, más ganas.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-4 mb-16">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden rounded-2xl border ${tier.border} bg-gradient-to-b ${tier.color} p-6`}
            >
              <div className="text-3xl mb-3">{tier.icon}</div>
              <h3 className={`text-lg font-bold ${tier.textColor} mb-1`}>{tier.name}</h3>
              <p className="text-silver text-xs mb-4">
                {tier.points.toLocaleString()} pts requeridos
              </p>
              <ul className="space-y-2">
                {tier.benefits.map(benefit => (
                  <li key={benefit} className="flex items-start gap-2 text-xs text-silver">
                    <svg className="w-3.5 h-3.5 text-toytsuky-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">¿Cómo ganar puntos?</h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {waysToEarn.map((way, i) => (
              <motion.div
                key={way.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-dark-700/50 border border-dark-500/20 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-xl bg-toytsuky-500/10 border border-toytsuky-500/20 flex items-center justify-center text-toytsuky-500 mx-auto mb-4">
                  {way.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{way.title}</h4>
                <p className="text-silver text-sm">{way.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
