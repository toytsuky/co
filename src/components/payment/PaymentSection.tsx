import { motion } from 'framer-motion'

const colombianMethods = [
  { name: 'Wompi', icon: 'W', description: 'Tarjetas, PSE y más' },
  { name: 'Nequi', icon: 'N', description: 'Transferencia inmediata' },
  { name: 'Bancolombia', icon: 'B', description: 'Transferencia bancaria' },
  { name: 'Daviplata', icon: 'D', description: 'Billetera digital' },
  { name: 'PSE', icon: 'P', description: 'Débito desde tu banco' },
]

const internationalMethods = [
  { name: 'PayPal', icon: 'P', description: 'Pagos internacionales seguros' },
  { name: 'Stripe', icon: 'S', description: 'Tarjetas de crédito' },
]

export default function PaymentSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Métodos de{' '}
            <span className="text-gradient">Pago</span>
          </h2>
          <p className="text-silver max-w-2xl mx-auto">
            Próximamente podrás pagar con los métodos más populares de Colombia y del mundo.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-700/50 border border-dark-500/20 rounded-2xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6">Colombia</h3>
            <div className="space-y-4">
              {colombianMethods.map((method, i) => (
                <motion.div
                  key={method.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-dark-600/30 rounded-xl border border-dark-500/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-toytsuky-500/10 border border-toytsuky-500/20 flex items-center justify-center text-toytsuky-500 font-bold text-lg">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium">{method.name}</p>
                    <p className="text-silver text-xs">{method.description}</p>
                  </div>
                  <span className="ml-auto px-2.5 py-1 bg-dark-500/30 rounded-lg text-xs text-silver">
                    Próximamente
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark-700/50 border border-dark-500/20 rounded-2xl p-8"
          >
            <h3 className="text-xl font-bold text-white mb-6">Internacional</h3>
            <div className="space-y-4">
              {internationalMethods.map((method, i) => (
                <motion.div
                  key={method.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-dark-600/30 rounded-xl border border-dark-500/20"
                >
                  <div className="w-12 h-12 rounded-xl bg-toytsuky-500/10 border border-toytsuky-500/20 flex items-center justify-center text-toytsuky-500 font-bold text-lg">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium">{method.name}</p>
                    <p className="text-silver text-xs">{method.description}</p>
                  </div>
                  <span className="ml-auto px-2.5 py-1 bg-dark-500/30 rounded-lg text-xs text-silver">
                    Próximamente
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-dark-600/30 rounded-xl border border-dark-500/20">
              <h4 className="text-white font-medium mb-2">Toytsuky Checkout</h4>
              <p className="text-silver text-sm leading-relaxed">
                Nuestro sistema de pago unificado permitirá pagar con cualquier método 
                en una experiencia fluida y segura. Integración completa con Wompi, 
                Nequi, Bancolombia, Daviplata, PSE, PayPal y Stripe.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
