import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import HomePage from './pages/HomePage.jsx'
import RatesPage from './pages/RatesPage.jsx'
import BuyFormPage from './pages/BuyFormPage.jsx'
import RefinanceFormPage from './pages/RefinanceFormPage.jsx'
import EquityFormPage from './pages/EquityFormPage.jsx'
import AffordabilityPage from './pages/AffordabilityPage.jsx'
import MortgageCalculatorPage from './pages/MortgageCalculatorPage'

export default function App() {
  const [page, setPage] = useState('home')

  const navigate = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div style={{ paddingTop: 64, background: 'white', minHeight: '100vh' }}>
      <Navbar currentPage={page} onNavigate={navigate} />

      {page === 'home'          && <HomePage           onNavigate={navigate} />}
      {page === 'rates'         && <RatesPage          onNavigate={navigate} />}
      {page === 'form-buy'      && <BuyFormPage        onNavigate={navigate} />}
      {page === 'form-refinance'&& <RefinanceFormPage  onNavigate={navigate} />}
      {page === 'form-equity'   && <EquityFormPage     onNavigate={navigate} />}
      {page === 'affordability' && <AffordabilityPage  onNavigate={navigate} />}
      {page === 'mortgage-calc' && <MortgageCalculatorPage onNavigate={navigate} />}
    </div>
  )
}
