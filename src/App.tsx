import { useEffect } from 'react'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'
import Layout from './components/layout/Layout'
import Particles from './components/ui/Particles'
import Hero from './components/home/Hero'
import Features from './components/home/Features'
import ProductGrid from './components/catalog/ProductGrid'
import CommunitySection from './components/community/CommunitySection'
import LoyaltyProgram from './components/loyalty/LoyaltyProgram'
import PaymentSection from './components/payment/PaymentSection'
import Newsletter from './components/home/Newsletter'

function ScrollToHash() {
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash
      if (hash) {
        const el = document.querySelector(hash)
        if (el) {
          setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100)
        }
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  return null
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Particles count={30} />
        <ScrollToHash />
        <Layout>
          <Hero />
          <Features />
          <ProductGrid />
          <LoyaltyProgram />
          <CommunitySection />
          <PaymentSection />
          <Newsletter />
        </Layout>
      </CartProvider>
    </AuthProvider>
  )
}
