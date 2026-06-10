import { motion } from 'framer-motion'

const stats = [
  { label: 'Coleccionistas Activos', value: '2,500+' },
  { label: 'Eventos Realizados', value: '48' },
  { label: 'Cartas Vendidas', value: '15,000+' },
  { label: 'Premios Entregados', value: '$12M+' },
]

const events = [
  {
    title: 'Toytsuky Cup #3',
    game: 'Pokémon TCG',
    date: '20 Jul 2026',
    type: 'Torneo',
    spots: '24/32',
  },
  {
    title: 'Lanzamiento OP10',
    game: 'One Piece',
    date: '15 Ago 2026',
    type: 'Pre-release',
    spots: '16/16',
  },
  {
    title: 'Friday Night Magic',
    game: 'Magic TG',
    date: '12 Jun 2026',
    type: 'Casual',
    spots: '8/16',
  },
  {
    title: 'Yu-Gi-Oh! Regional',
    game: 'Yu-Gi-Oh!',
    date: '5 Sep 2026',
    type: 'Competitivo',
    spots: '40/64',
  },
]

export default function CommunitySection() {
  return (
    <section id="comunidad" className="py-20 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Comunidad <span className="text-gradient">Toytsuky</span>
          </h2>
          <p className="text-silver max-w-2xl mx-auto">
            El corazón del coleccionismo TCG en Colombia. Eventos, torneos y una comunidad apasionada.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center p-6 bg-dark-700/50 border border-dark-500/20 rounded-2xl"
            >
              <p className="text-3xl sm:text-4xl font-black text-gradient mb-1">{stat.value}</p>
              <p className="text-silver text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">Próximos Eventos</h3>
              <p className="text-silver text-sm">No te pierdas la acción</p>
            </div>
            <button className="text-toytsuky-500 hover:text-toytsuky-400 text-sm font-medium transition-colors">
              Ver todos
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {events.map((event, i) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-dark-700/50 border border-dark-500/20 rounded-2xl p-5 hover:border-toytsuky-500/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="px-2.5 py-1 bg-toytsuky-500/10 border border-toytsuky-500/20 rounded-lg text-toytsuky-500 text-xs font-medium">
                    {event.type}
                  </span>
                  <span className="text-silver text-xs">{event.game}</span>
                </div>
                <h4 className="text-white font-semibold mb-1">{event.title}</h4>
                <p className="text-silver text-sm mb-3">{event.date}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-silver">
                    Cupos: <span className="text-white">{event.spots}</span>
                  </span>
                  <button className="text-xs text-toytsuky-500 hover:text-toytsuky-400 font-medium transition-colors">
                    Inscribirme
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          className="mt-16"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white">Rankings Toytsuky</h3>
              <p className="text-silver text-sm">Los mejores coleccionistas del mes</p>
            </div>
          </div>

          <div className="bg-dark-700/50 border border-dark-500/20 rounded-2xl overflow-hidden">
            {[
              { rank: 1, name: 'Alejandro M.', points: 12450, tier: 'Leyenda' },
              { rank: 2, name: 'Valentina R.', points: 11200, tier: 'Leyenda' },
              { rank: 3, name: 'Carlos G.', points: 9800, tier: 'Maestro' },
              { rank: 4, name: 'María F.', points: 8700, tier: 'Maestro' },
              { rank: 5, name: 'Juan P.', points: 7600, tier: 'Coleccionista' },
            ].map((player, i) => (
              <div
                key={player.rank}
                className={`flex items-center gap-4 px-6 py-4 ${
                  i < 3 ? 'bg-toytsuky-500/5' : ''
                } ${i !== 4 ? 'border-b border-dark-500/20' : ''}`}
              >
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                    player.rank === 1
                      ? 'bg-gold/20 text-gold'
                      : player.rank === 2
                        ? 'bg-silver/10 text-silver'
                        : player.rank === 3
                          ? 'bg-orange-400/10 text-orange-400'
                          : 'bg-dark-600 text-silver'
                  }`}
                >
                  {player.rank}
                </span>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{player.name}</p>
                  <p className="text-silver text-xs">{player.tier}</p>
                </div>
                <span className="text-toytsuky-500 font-bold">{player.points.toLocaleString()} pts</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
