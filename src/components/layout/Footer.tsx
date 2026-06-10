import { FaInstagram, FaFacebook, FaTwitter, FaTiktok, FaDiscord, FaYoutube } from 'react-icons/fa'
import { SiWhatsapp } from 'react-icons/si'

const footerLinks = {
  productos: [
    { label: 'Singles', href: '#catalogo' },
    { label: 'Productos Sellados', href: '#catalogo' },
    { label: 'Accesorios', href: '#catalogo' },
    { label: 'Coleccionables', href: '#catalogo' },
    { label: 'Novedades', href: '#catalogo' },
  ],
  juegos: [
    { label: 'Pokémon TCG', href: '#catalogo' },
    { label: 'Yu-Gi-Oh!', href: '#catalogo' },
    { label: 'One Piece', href: '#catalogo' },
    { label: 'Digimon', href: '#catalogo' },
    { label: 'Magic TG', href: '#catalogo' },
    { label: 'Riftbound', href: '#catalogo' },
  ],
  soporte: [
    { label: 'FAQ', href: '#' },
    { label: 'Envíos', href: '#' },
    { label: 'Devoluciones', href: '#' },
    { label: 'Términos', href: '#' },
    { label: 'Privacidad', href: '#' },
    { label: 'Contáctanos', href: '#' },
  ],
  comunidad: [
    { label: 'Eventos', href: '#comunidad' },
    { label: 'Torneos', href: '#comunidad' },
    { label: 'Blog', href: '#' },
    { label: 'Rankings', href: '#comunidad' },
    { label: 'ToytsukyBase', href: '#' },
  ],
}

const socialLinks = [
  { icon: FaInstagram, href: '#', label: 'Instagram' },
  { icon: FaFacebook, href: '#', label: 'Facebook' },
  { icon: FaTwitter, href: '#', label: 'Twitter / X' },
  { icon: FaTiktok, href: '#', label: 'TikTok' },
  { icon: FaDiscord, href: '#', label: 'Discord' },
  { icon: FaYoutube, href: '#', label: 'YouTube' },
  { icon: SiWhatsapp, href: '#', label: 'WhatsApp' },
]

const paymentMethods = [
  { name: 'Nequi', icon: 'N' },
  { name: 'Bancolombia', icon: 'B' },
  { name: 'Daviplata', icon: 'D' },
  { name: 'PSE', icon: 'P' },
  { name: 'PayPal', icon: 'P' },
  { name: 'Stripe', icon: 'S' },
]

export default function Footer() {
  return (
    <footer className="bg-dark-800 border-t border-dark-500/20" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#hero" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-toytsuky-500 flex items-center justify-center">
                <span className="text-black font-black text-lg">T</span>
              </div>
              <span className="font-bold text-lg text-white">TOYTSUKY</span>
            </a>
            <p className="text-silver text-sm leading-relaxed mb-6">
              La plataforma más moderna de TCG en Colombia. 
              Premium, tecnológica y pensada para coleccionistas.
            </p>
            <div className="flex gap-2 flex-wrap">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-xl bg-dark-600/50 border border-dark-500/20 flex items-center justify-center text-silver hover:text-toytsuky-500 hover:border-toytsuky-500/30 transition-all"
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h3 className="font-semibold text-white uppercase text-xs tracking-widest mb-4">
                {key === 'productos' ? 'Productos' : key === 'juegos' ? 'Juegos' : key === 'soporte' ? 'Soporte' : 'Comunidad'}
              </h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-silver hover:text-toytsuky-500 text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-dark-500/20 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-silver text-sm">Métodos de pago próximamente:</span>
              <div className="flex gap-2">
                {paymentMethods.map(method => (
                  <div
                    key={method.name}
                    className="w-9 h-6 rounded-md bg-dark-600/50 border border-dark-500/20 flex items-center justify-center text-xs font-bold text-silver"
                    title={method.name}
                  >
                    {method.icon}
                  </div>
                ))}
              </div>
            </div>
            <p className="text-silver text-xs">
              &copy; {new Date().getFullYear()} Toytsuky. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
