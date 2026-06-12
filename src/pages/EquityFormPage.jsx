import { useState } from 'react'
import {
  CreditRow, FormInput, NextBtn,
  EquityPill, SuccessScreen, CREDIT_OPTIONS,
} from '../components/FormComponents.jsx'

const C = '#1a6e42'

/* ══════════════════════════════════════
   LAYOUT WRAPPER
══════════════════════════════════════ */
function EqWrapper({ step, total, onBack, onNavigate, children }) {
  const pct = total > 0 ? Math.round((step / total) * 100) : 0
  return (
    <div style={{ background: '#f0efea', minHeight: '100vh', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", position: 'relative' }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 32px 0' }}>
        {step > 0
          ? <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', alignItems: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <polyline points="13,3 6,10 13,17" stroke="#1c1c1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          : <div style={{ width: 28 }} />
        }
        <a href="tel:+18005551234" style={{ color: '#1c1c1c', display: 'flex', alignItems: 'center' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.68 1.5h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L7.91 9.06a16 16 0 0 0 6.03 6.03l1.92-1.92a2 2 0 0 1 2.1-.45c.9.35 1.85.58 2.81.71A2 2 0 0 1 22 16.92z"/>
            <polyline points="15 2 20 2 20 7"/>
            <line x1="14" y1="8" x2="20" y2="2"/>
          </svg>
        </a>
      </div>

      {/* Progress bar — only shown after intro */}
      {step > 0 && (
        <div style={{ padding: '14px 32px 0' }}>
          <div style={{ height: 4, background: '#d1d5db', borderRadius: 99, overflow: 'hidden', marginBottom: 4 }}>
            <div style={{ height: '100%', background: C, width: pct + '%', borderRadius: 99, transition: 'width 0.4s ease' }} />
          </div>
          <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{pct}%</div>
        </div>
      )}

      {/* Content */}
      <div style={{ maxWidth: 660, margin: '0 auto', padding: step === 0 ? '20px 24px 120px' : '32px 24px 120px' }}>
        {children}
      </div>

      {/* Ask Betsy FAB */}
      <button
        onClick={() => onNavigate('home')}
        style={{ position: 'fixed', bottom: 28, right: 28, background: '#0a3828', color: 'white', border: 'none', borderRadius: 9999, padding: '12px 20px 12px 14px', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.2)', fontSize: 15, fontWeight: 600, fontFamily: 'inherit', zIndex: 999 }}
      >
        <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🏠</span>
        Ask Betsy
      </button>
    </div>
  )
}

/* ══════════════════════════════════════
   TYPOGRAPHY
══════════════════════════════════════ */
function Heading({ children }) {
  return <h2 style={{ fontSize: 'clamp(26px,4vw,36px)', fontWeight: 800, color: '#1c1c1c', textAlign: 'center', marginBottom: 10, letterSpacing: '-0.025em', lineHeight: 1.2, fontFamily: 'inherit' }}>{children}</h2>
}
function Sub({ children }) {
  return <p style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', marginBottom: 28, lineHeight: 1.6, fontFamily: 'inherit' }}>{children}</p>
}

/* ══════════════════════════════════════
   CHECK CARD (multi-select with sub-label)
══════════════════════════════════════ */
function CheckCard({ icon, label, sub, checked, onClick }) {
  return (
    <button onClick={onClick} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 18, padding: '18px 20px', borderRadius: 12, border: checked ? `2px solid ${C}` : '1.5px solid #c9c9c1', background: '#fff', cursor: 'pointer', marginBottom: 12, textAlign: 'left', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.15s' }}>
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>{icon}</span>
      <span style={{ flex: 1 }}>
        <span style={{ display: 'block', fontSize: 16, fontWeight: 600, color: checked ? C : '#1c1c1c', letterSpacing: '-0.01em', transition: 'color 0.15s' }}>{label}</span>
        {sub && <span style={{ display: 'block', fontSize: 13, color: '#9ca3af', marginTop: 2 }}>{sub}</span>}
      </span>
      <span style={{ width: 22, height: 22, border: checked ? 'none' : '1.5px solid #9ca3af', borderRadius: 4, background: checked ? C : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}>
        {checked && <svg width="13" height="10" viewBox="0 0 13 10" fill="none"><polyline points="1,5 5,9 12,1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </span>
    </button>
  )
}

/* ══════════════════════════════════════
   ICON CARD (single-select, auto-advance)
══════════════════════════════════════ */
function IconCard({ icon, label, selected, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button onClick={onClick} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 20, padding: '20px 24px', borderRadius: 12, border: selected ? `2px solid ${C}` : hovered ? `1.5px solid ${C}` : '1.5px solid #c9c9c1', background: '#fff', cursor: 'pointer', marginBottom: 14, textAlign: 'left', outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.15s' }}>
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>{icon}</span>
      <span style={{ fontSize: 17, fontWeight: 500, color: selected ? C : '#1c1c1c', letterSpacing: '-0.01em', transition: 'color 0.15s' }}>{label}</span>
    </button>
  )
}

/* ══════════════════════════════════════
   SVG ICONS
══════════════════════════════════════ */
function IcoDebt() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="3" y="8" width="24" height="6" rx="1.5" stroke={C} strokeWidth="1.5" fill="none"/>
      <rect x="3" y="18" width="24" height="6" rx="1.5" stroke={C} strokeWidth="1.5" fill="none"/>
      <line x1="7" y1="11" x2="17" y2="11" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
      <line x1="7" y1="21" x2="14" y2="21" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
      <circle cx="28" cy="26" r="6" stroke={C} strokeWidth="1.5" fill="none"/>
      <line x1="24" y1="26" x2="32" y2="26" stroke={C} strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="28" y1="22" x2="28" y2="30" stroke={C} strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}
function IcoBasket() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M5 16 L7 28 H29 L31 16 Z" stroke={C} strokeWidth="1.6" strokeLinejoin="round" fill="none"/>
      <line x1="3" y1="16" x2="33" y2="16" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <polyline points="12,16 15,9 18,13 21,7 24,16" stroke={C} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="13" y1="20" x2="13" y2="25" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
      <line x1="18" y1="20" x2="18" y2="25" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
      <line x1="23" y1="20" x2="23" y2="25" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  )
}
function IcoRecurring() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="13" stroke={C} strokeWidth="1.5" fill="none"/>
      <path d="M11 18 C11 14 14 11 18 11 C22 11 25 14 25 18" stroke={C} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <polyline points="22,11 25,18 18,17" stroke={C} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <line x1="18" y1="18" x2="18" y2="24" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="18" y1="24" x2="22" y2="24" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IcoSomethingElse() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="12" cy="18" r="8" stroke={C} strokeWidth="1.5" fill="none"/>
      <circle cx="26" cy="14" r="6" stroke={C} strokeWidth="1.5" fill="none"/>
      <line x1="18" y1="15" x2="22" y2="12" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  )
}
function IcoHomeMailbox() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={C} strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <rect x="14" y="21" width="8" height="10" rx="1" stroke={C} strokeWidth="1.4" fill="none"/>
      <line x1="28" y1="20" x2="28" y2="31" stroke={C} strokeWidth="1.4" strokeLinecap="round"/>
      <rect x="24" y="15" width="8" height="6" rx="1.5" stroke={C} strokeWidth="1.3" fill="none"/>
      <line x1="28" y1="15" x2="28" y2="18" stroke={C} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}
function IcoPalmHouse() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M22 14 L14 20 H16 V29 H30 V20 H32 Z" stroke={C} strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <rect x="20" y="23" width="4" height="6" rx="0.5" stroke={C} strokeWidth="1.2" fill="none"/>
      <line x1="9" y1="30" x2="9" y2="18" stroke={C} strokeWidth="1.7" strokeLinecap="round"/>
      <path d="M9 20 C7 15 2 14 2 17 C4 16 7 17 9 20Z" stroke={C} strokeWidth="1.2" fill="none"/>
      <path d="M9 20 C11 15 16 14 16 17 C14 16 11 17 9 20Z" stroke={C} strokeWidth="1.2" fill="none"/>
    </svg>
  )
}
function IcoHouseChart() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={C} strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <polyline points="10,26 15,20 19,23 26,16" stroke={C} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <polyline points="22,16 26,16 26,20" stroke={C} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}
function IcoLaptop() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="6" y="8" width="24" height="16" rx="2" stroke={C} strokeWidth="1.6" fill="none"/>
      <line x1="3" y1="24" x2="33" y2="24" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="13" y="24" width="10" height="3" rx="1" stroke={C} strokeWidth="1.3" fill="none"/>
    </svg>
  )
}
function IcoDollarCircle() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="14" stroke={C} strokeWidth="1.6" fill="none"/>
      <line x1="18" y1="9" x2="18" y2="27" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M13 13 C13 13 13 11 18 11 C23 11 23 14 18 15 C13 16 13 19 18 19 C23 19 23 22 18 22 C13 22 13 20 13 20" stroke={C} strokeWidth="1.4" strokeLinecap="round" fill="none"/>
    </svg>
  )
}
function IcoHome() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={C} strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <rect x="14" y="21" width="8" height="10" rx="1" stroke={C} strokeWidth="1.4" fill="none"/>
    </svg>
  )
}
function IcoCircleCheck() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="14" stroke={C} strokeWidth="1.6" fill="none"/>
      <polyline points="11,18 16,23 25,13" stroke={C} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function IcoTrophy() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M8 21 H16 M12 17 V21" stroke={C} strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M5 3 H19 V11 C19 14.3 15.9 17 12 17 C8.1 17 5 14.3 5 11 V3Z" stroke={C} strokeWidth="1.6" strokeLinejoin="round" fill="none"/>
      <path d="M5 6 H2 C2 9 3.5 11 5 11" stroke={C} strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <path d="M19 6 H22 C22 9 20.5 11 19 11" stroke={C} strokeWidth="1.4" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

/* ══════════════════════════════════════
   WHY TOOLTIP
══════════════════════════════════════ */
function WhyTooltip({ text }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={() => setOpen(o => !o)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1c1c1c', fontSize: 14, fontFamily: 'inherit', padding: 0 }}>
        <svg width="10" height="10" viewBox="0 0 10 10" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
          <polyline points="2,1 8,5 2,9" stroke="#1c1c1c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
        <span style={{ textDecoration: 'underline' }}>Why do we need this?</span>
      </button>
      {open && <p style={{ fontSize: 13, color: '#6b7280', marginTop: 10, lineHeight: 1.7, paddingLeft: 16 }}>{text}</p>}
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
const INITIAL = {
  uses: [], address: '', addressTouched: false,
  use: null, price: '', balance: '', credit: null,
  fname: '', lname: '', email: '', phone: '',
}

export default function EquityFormPage({ onNavigate }) {
  const [step, setStep] = useState(0)   // 0 = intro landing
  const [data, setData] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const TOTAL = 7

  const set = (key, val) => setData(d => ({ ...d, [key]: val }))
  const next = () => setStep(s => s + 1)
  const back = () => setStep(s => Math.max(0, s - 1))

  const toggleUse = (val) => setData(d => ({
    ...d,
    uses: d.uses.includes(val) ? d.uses.filter(u => u !== val) : [...d.uses, val],
  }))

  const equity = () => {
    const p = parseFloat(data.price.replace(/,/g, ''))
    const b = parseFloat(data.balance.replace(/,/g, ''))
    return !isNaN(p) && !isNaN(b) && p - b > 0 ? p - b : null
  }

  const addressValid = data.address.trim().length >= 4
  const showAddressError = data.addressTouched && !addressValid

  if (submitted) {
    const eq = equity()
    return (
      <EqWrapper step={TOTAL} total={TOTAL} onBack={back} onNavigate={onNavigate}>
        <SuccessScreen
          title="Application received!"
          message="A PrimeLend home equity specialist will contact you within 24 hours."
          extra={eq ? (
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12, padding: 16, margin: '0 auto 20px', maxWidth: 300 }}>
              <p style={{ fontSize: 12, color: '#065f46', fontWeight: 600, marginBottom: 4 }}>Estimated available equity</p>
              <p style={{ fontSize: 26, fontWeight: 700, color: '#064e3b' }}>KSh {eq.toLocaleString()}</p>
            </div>
          ) : null}
          onHome={() => onNavigate('home')}
        />
      </EqWrapper>
    )
  }

  return (
    <EqWrapper step={step} total={TOTAL} onBack={back} onNavigate={onNavigate}>

      {/* ══ STEP 0: INTRO LANDING ══ */}
      {step === 0 && (
        <>
          <h1 style={{ fontSize: 'clamp(28px,5vw,40px)', fontWeight: 800, color: '#1c1c1c', textAlign: 'center', letterSpacing: '-0.03em', lineHeight: 1.2, marginBottom: 10 }}>
            Get pre-approved in 3 minutes.
          </h1>
          <p style={{ fontSize: 16, color: '#4b5563', textAlign: 'center', marginBottom: 6, fontWeight: 500 }}>
            Tap into 90% of your home's value
          </p>
          <p style={{ fontSize: 14, color: '#9ca3af', textAlign: 'center', marginBottom: 28 }}>
            What makes PrimeLend's home equity products great?
          </p>

          {/* Feature list */}
          <div style={{ marginBottom: 28 }}>
            {[
              [<IcoLaptop />,       'Fast application, fully online'],
              [<IcoDollarCircle />, 'Get between KSh 1.5M–KSh 90M'],
              [<IcoHome />,         'Cash in as little as 7 days with your HELOC'],
              [<IcoCircleCheck />,  'Pay off high interest debt, fund down payments, college funds, and even renovations'],
            ].map(([icon, text], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 18 }}>
                <span style={{ flexShrink: 0, marginTop: 2 }}>{icon}</span>
                <span style={{ fontSize: 15, color: '#1c1c1c', lineHeight: 1.6 }}>{text}</span>
              </div>
            ))}
          </div>

          {/* Learn more link */}
          <p style={{ textAlign: 'center', marginBottom: 20 }}>
            <a href="#" style={{ fontSize: 14, color: '#1c1c1c', textDecoration: 'underline' }}>
              What is home equity and how do I tap into it for cash?
            </a>
          </p>

          {/* CTA */}
          <button
            onClick={next}
            style={{ width: '100%', background: C, color: 'white', fontWeight: 700, fontSize: 17, padding: '18px 0', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.15s', marginBottom: 10 }}
          >
            Let's go
          </button>
          <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7280', marginBottom: 36 }}>
            Tap into 90% of your home's equity
          </p>

          {/* Award block */}
          <div style={{ background: '#f5f5f0', borderRadius: 14, padding: '24px 24px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <IcoTrophy />
              <span style={{ fontSize: 15, fontWeight: 700, color: C }}>Award-winning lender</span>
            </div>
            {[
              { pub: 'THE WALL STREET JOURNAL', style: { fontFamily: 'Georgia,serif', fontSize: 17, fontWeight: 700, letterSpacing: '0.05em' }, award: 'Best Mortgage Lender for Affordability (2024)' },
              { pub: 'yahoo! finance',          style: { fontSize: 18, fontWeight: 800, color: '#7B0099', fontFamily: 'Arial,sans-serif' },          award: 'Best Lender for Quick Loan Approval (2025)' },
              { pub: 'Money',                   style: { fontSize: 20, fontWeight: 900, color: '#c0392b', fontFamily: "'Georgia',serif", fontStyle: 'italic' }, award: 'Best for Fast Closing Time (2024)' },
            ].map(({ pub, style, award }) => (
              <div key={pub} style={{ marginBottom: 18 }}>
                <div style={style}>{pub}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 3 }}>{award}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ══ STEP 1: How will you use the cash? (multi-select) ══ */}
      {step === 1 && (
        <>
          <Heading>How will you use this cash?</Heading>
          <Sub>This helps us recommend the best loan options for you.{'\n'}Please select all that apply.</Sub>
          <CheckCard icon={<IcoDebt />}         label="Pay off debt"              sub="Credit cards, personal loans, student loans"       checked={data.uses.includes('debt')}     onClick={() => toggleUse('debt')} />
          <CheckCard icon={<IcoBasket />}        label="Pay for a one-time expense" sub="Home improvements, medical bills, large purchases"  checked={data.uses.includes('onetime')}  onClick={() => toggleUse('onetime')} />
          <CheckCard icon={<IcoRecurring />}     label="Pay for a recurring expense" sub="Monthly payments, tuition, ongoing obligations"    checked={data.uses.includes('recurring')} onClick={() => toggleUse('recurring')} />
          <CheckCard icon={<IcoSomethingElse />} label="Pay for something else"    sub="Emergency cash reserve, investing, other"          checked={data.uses.includes('other')}    onClick={() => toggleUse('other')} />
          {data.uses.length > 0 && (
            <button onClick={next} style={{ width: '100%', background: C, color: 'white', fontWeight: 700, fontSize: 16, padding: '16px 0', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', marginTop: 6 }}>
              Next
            </button>
          )}
        </>
      )}

      {/* ══ STEP 2: Address ══ */}
      {step === 2 && (
        <>
          <Heading>What's the address of the property{'\n'}you'd like to borrow from?</Heading>
          <WhyTooltip text="Your address helps us look up your home's current estimated value and check local lender rates, so we can give you the most accurate equity options." />

          <div style={{ position: 'relative', marginBottom: 4 }}>
            <input
              placeholder="Address"
              value={data.address}
              onChange={e => set('address', e.target.value)}
              onBlur={() => set('addressTouched', true)}
              style={{ width: '100%', border: showAddressError ? '2px solid #dc2626' : '1.5px solid #c9c9c1', borderRadius: 10, padding: '18px 16px', fontSize: 15, outline: 'none', color: '#1c1c1c', background: '#fff', fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.2s' }}
              onFocus={e => { e.target.style.borderColor = showAddressError ? '#dc2626' : C }}
            />
          </div>

          {/* Error message */}
          {showAddressError && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#dc2626"><circle cx="8" cy="8" r="8"/><line x1="5" y1="5" x2="11" y2="11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/><line x1="11" y1="5" x2="5" y2="11" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>
              <span style={{ fontSize: 13, color: '#dc2626' }}>Make sure to enter a full address</span>
            </div>
          )}

          <button
            onClick={() => { set('addressTouched', true); if (addressValid) next() }}
            disabled={!addressValid}
            style={{ width: '100%', background: addressValid ? C : '#d1d5db', color: addressValid ? 'white' : '#9ca3af', fontWeight: 700, fontSize: 16, padding: '16px 0', borderRadius: 10, border: 'none', cursor: addressValid ? 'pointer' : 'not-allowed', fontFamily: 'inherit', marginTop: 10, transition: 'background 0.15s' }}
          >
            Next
          </button>
        </>
      )}

      {/* ══ STEP 3: Property use ══ */}
      {step === 3 && (
        <>
          <Heading>How do you use this property?</Heading>
          <IconCard icon={<IcoHomeMailbox />} label="I live there full-time"       selected={data.use === 'primary'}    onClick={() => { set('use','primary');    next() }} />
          <IconCard icon={<IcoPalmHouse />}   label="It's my second home"          selected={data.use === 'second'}     onClick={() => { set('use','second');     next() }} />
          <IconCard icon={<IcoHouseChart />}  label="It's an investment property"  selected={data.use === 'investment'} onClick={() => { set('use','investment'); next() }} />
        </>
      )}

      {/* ══ STEP 4: Home value ══ */}
      {step === 4 && (
        <>
          <Heading>What is your home's current value?</Heading>
          <Sub>Enter your best estimate</Sub>
          <FormInput prefix="KSh" placeholder="0" value={data.price} onChange={e => set('price', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.price}>Next</NextBtn>
        </>
      )}

      {/* ══ STEP 5: Mortgage balance ══ */}
      {step === 5 && (
        <>
          <Heading>What is your remaining mortgage balance?</Heading>
          <Sub>Check your most recent mortgage statement</Sub>
          <FormInput prefix="KSh" placeholder="0" value={data.balance} onChange={e => set('balance', e.target.value.replace(/[^0-9,]/g, ''))} />
          {equity() && <EquityPill label="Your available equity" value={equity()} />}
          <NextBtn onClick={next} disabled={!data.balance}>Next</NextBtn>
        </>
      )}

      {/* ══ STEP 6: Credit score ══ */}
      {step === 6 && (
        <>
          <Heading>What's your estimated credit score?</Heading>
          <Sub>This won't affect your credit score</Sub>
          {CREDIT_OPTIONS.map(o => (
            <CreditRow key={o.value} label={o.label} sub={o.sub} selected={data.credit === o.value}
              onClick={() => { set('credit', o.value); next() }} />
          ))}
        </>
      )}

      {/* ══ STEP 7: Contact ══ */}
      {step === 7 && (
        <>
          <Heading>Almost done! Tell us how to reach you.</Heading>
          <Sub>A PrimeLend specialist will be in touch within 24 hours</Sub>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <FormInput placeholder="First name" value={data.fname} onChange={e => set('fname', e.target.value)} />
            <FormInput placeholder="Last name"  value={data.lname} onChange={e => set('lname', e.target.value)} />
          </div>
          <FormInput type="email" placeholder="Email address" value={data.email} onChange={e => set('email', e.target.value)} />
          <FormInput type="tel"   placeholder="Phone number"  value={data.phone} onChange={e => set('phone', e.target.value)} />
          <NextBtn onClick={() => setSubmitted(true)} disabled={!data.fname || !data.lname || !data.email || !data.phone}>
            Get my equity options
          </NextBtn>
          <p style={{ textAlign: 'center', fontSize: 12, color: '#9ca3af', marginTop: 8 }}>
            By clicking, you agree to our <a href="#" style={{ color: C }}>Privacy Policy</a>.
          </p>
        </>
      )}

    </EqWrapper>
  )
}
