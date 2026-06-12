import { useState } from 'react'
import {
  CreditRow, FormInput, NextBtn,
  EquityPill, SuccessScreen, CREDIT_OPTIONS,
} from '../components/FormComponents.jsx'

/* ══════════════════════════════════════
   LAYOUT WRAPPER — cream bg, top bar,
   progress, Ask Betsy FAB
══════════════════════════════════════ */
function RefiWrapper({ step, total, onBack, onNavigate, children }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div style={{ background: '#f0efea', minHeight: '100vh', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif", position: 'relative' }}>

      {/* ── Top bar ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 32px 0' }}>
        {step > 1
          ? <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#1c1c1c', padding: 4 }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <polyline points="13,3 6,10 13,17" stroke="#1c1c1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          : <div style={{ width: 28 }} />
        }
        {/* Phone icon top-right */}
        <a href="tel:+18005551234" style={{ color: '#1c1c1c', display: 'flex', alignItems: 'center' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.68 1.5h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L7.91 9.06a16 16 0 0 0 6.03 6.03l1.92-1.92a2 2 0 0 1 2.1-.45c.9.35 1.85.58 2.81.71A2 2 0 0 1 22 16.92z"/>
            <polyline points="15 2 20 2 20 7" strokeWidth="1.7"/>
            <line x1="14" y1="8" x2="20" y2="2" strokeWidth="1.7"/>
          </svg>
        </a>
      </div>

      {/* ── Progress bar ── */}
      <div style={{ padding: '14px 32px 0' }}>
        <div style={{ height: 4, background: '#d1d5db', borderRadius: 99, overflow: 'hidden', marginBottom: 4 }}>
          <div style={{ height: '100%', background: '#1a6e42', width: pct + '%', borderRadius: 99, transition: 'width 0.4s ease' }} />
        </div>
        <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>{pct}%</div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: 660, margin: '0 auto', padding: '32px 24px 120px' }}>
        {children}
      </div>

      {/* ── Ask Betsy FAB ── */}
      <button
        onClick={() => onNavigate('home')}
        style={{
          position: 'fixed', bottom: 28, right: 28,
          background: '#0a3828', color: 'white',
          border: 'none', borderRadius: 9999,
          padding: '12px 20px 12px 14px',
          display: 'flex', alignItems: 'center', gap: 10,
          cursor: 'pointer', boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          fontSize: 15, fontWeight: 600, fontFamily: 'inherit',
          zIndex: 999,
        }}
      >
        <span style={{ width: 32, height: 32, borderRadius: '50%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>🏠</span>
        Ask Betsy
      </button>
    </div>
  )
}

/* ══════════════════════════════════════
   HEADING + SUB
══════════════════════════════════════ */
function Heading({ children }) {
  return <h2 style={{ fontSize: 'clamp(26px,4vw,36px)', fontWeight: 800, color: '#1c1c1c', textAlign: 'center', marginBottom: 10, letterSpacing: '-0.025em', lineHeight: 1.2, fontFamily: 'inherit' }}>{children}</h2>
}
function Sub({ children }) {
  return <p style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', marginBottom: 28, lineHeight: 1.6 }}>{children}</p>
}

/* ══════════════════════════════════════
   CHECKBOX CARD (multi-select, step 1)
   icon left, label centre-left, checkbox right
══════════════════════════════════════ */
function CheckCard({ icon, label, checked, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 20,
        padding: '22px 24px', borderRadius: 12,
        border: checked ? '2px solid #1a6e42' : '1.5px solid #c9c9c1',
        background: '#ffffff', cursor: 'pointer', marginBottom: 14,
        textAlign: 'left', outline: 'none',
        fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.15s',
      }}
    >
      {/* SVG icon */}
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
        {icon}
      </span>
      {/* Label */}
      <span style={{ flex: 1, fontSize: 17, fontWeight: 500, color: checked ? '#1a6e42' : '#1c1c1c', letterSpacing: '-0.01em', transition: 'color 0.15s' }}>
        {label}
      </span>
      {/* Checkbox */}
      <span style={{ width: 22, height: 22, border: checked ? 'none' : '1.5px solid #9ca3af', borderRadius: 4, background: checked ? '#1a6e42' : 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.15s' }}>
        {checked && (
          <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
            <polyline points="1,5 5,9 12,1" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </span>
    </button>
  )
}

/* ══════════════════════════════════════
   ICON CARD (single-select, steps 3-4)
   centered icon top, label below
══════════════════════════════════════ */
function IconCard({ icon, label, selected, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 20,
        padding: '20px 24px', borderRadius: 12,
        border: selected ? '2px solid #1a6e42' : hovered ? '1.5px solid #1a6e42' : '1.5px solid #c9c9c1',
        background: '#ffffff', cursor: 'pointer', marginBottom: 14,
        textAlign: 'left', outline: 'none',
        fontFamily: 'inherit', boxSizing: 'border-box', transition: 'border-color 0.15s',
      }}
    >
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 40, height: 40 }}>
        {icon}
      </span>
      <span style={{ fontSize: 17, fontWeight: 500, color: selected ? '#1a6e42' : '#1c1c1c', letterSpacing: '-0.01em', transition: 'color 0.15s' }}>
        {label}
      </span>
    </button>
  )
}

/* ══════════════════════════════════════
   SVG ICONS (all green #1a6e42)
══════════════════════════════════════ */
const C = '#1a6e42'

function IcoArrowDown() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="6" y="4" width="24" height="16" rx="2" stroke={C} strokeWidth="1.6" fill="none"/>
      <line x1="18" y1="20" x2="18" y2="31" stroke={C} strokeWidth="1.7" strokeLinecap="round"/>
      <polyline points="12,26 18,32 24,26" stroke={C} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}
function IcoPiggyBank() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <ellipse cx="17" cy="20" rx="11" ry="9" stroke={C} strokeWidth="1.6" fill="none"/>
      <path d="M28 17 C31 17 33 19 33 21 C33 23 31 24 28 24" stroke={C} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <line x1="13" y1="30" x2="12" y2="33" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="22" y1="30" x2="23" y2="33" stroke={C} strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="12" cy="18" r="1.5" fill={C}/>
      <path d="M15 11 C15 9 12 7 12 7 C15 7 18 9 18 11" stroke={C} strokeWidth="1.4" strokeLinecap="round" fill="none"/>
      <line x1="19" y1="15" x2="22" y2="15" stroke={C} strokeWidth="1.3" strokeLinecap="round"/>
    </svg>
  )
}
function IcoCashOut() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="3" y="10" width="24" height="16" rx="2" stroke={C} strokeWidth="1.6" fill="none"/>
      <circle cx="15" cy="18" r="4" stroke={C} strokeWidth="1.4" fill="none"/>
      <polyline points="22,4 28,4 28,10" stroke={C} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      <line x1="20" y1="6" x2="28" y2="4" stroke={C} strokeWidth="1.7" strokeLinecap="round"/>
    </svg>
  )
}
function IcoPercent() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <circle cx="11" cy="12" r="5" stroke={C} strokeWidth="1.6" fill="none"/>
      <circle cx="25" cy="24" r="5" stroke={C} strokeWidth="1.6" fill="none"/>
      <line x1="28" y1="8" x2="8" y2="28" stroke={C} strokeWidth="1.6" strokeLinecap="round"/>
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
function IcoSingleFamily() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={C} strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
      <rect x="14" y="21" width="8" height="10" rx="1" stroke={C} strokeWidth="1.4" fill="none"/>
      <path d="M12 15 L18 9 L24 15" stroke={C} strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}
function IcoCondo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="8" y="8" width="20" height="24" rx="1" stroke={C} strokeWidth="1.7" fill="none"/>
      <line x1="8" y1="14" x2="28" y2="14" stroke={C} strokeWidth="1.2"/>
      <line x1="8" y1="20" x2="28" y2="20" stroke={C} strokeWidth="1.2"/>
      <line x1="8" y1="26" x2="28" y2="26" stroke={C} strokeWidth="1.2"/>
      <line x1="18" y1="8" x2="18" y2="32" stroke={C} strokeWidth="1.2"/>
      <rect x="11" y="10" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="21" y="10" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="11" y="16" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="21" y="16" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="11" y="22" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="21" y="22" width="4" height="3" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
    </svg>
  )
}
function IcoMultiUnit() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="5" y="8" width="26" height="24" rx="1" stroke={C} strokeWidth="1.7" fill="none"/>
      <line x1="5" y1="15" x2="31" y2="15" stroke={C} strokeWidth="1.2"/>
      <line x1="5" y1="22" x2="31" y2="22" stroke={C} strokeWidth="1.2"/>
      <line x1="14" y1="8" x2="14" y2="32" stroke={C} strokeWidth="1.2"/>
      <line x1="23" y1="8" x2="23" y2="32" stroke={C} strokeWidth="1.2"/>
      <rect x="7" y="10" width="5" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="16" y="10" width="5" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="25" y="10" width="4" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="7" y="17" width="5" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="16" y="17" width="5" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
      <rect x="25" y="17" width="4" height="4" rx="0.3" stroke={C} strokeWidth="1" fill="none"/>
    </svg>
  )
}
function IcoManufactured() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="14" width="28" height="14" rx="2" stroke={C} strokeWidth="1.7" fill="none"/>
      <path d="M4 14 L10 8 H30 L32 14" stroke={C} strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <rect x="8" y="18" width="5" height="5" rx="0.5" stroke={C} strokeWidth="1.3" fill="none"/>
      <rect x="16" y="18" width="5" height="5" rx="0.5" stroke={C} strokeWidth="1.3" fill="none"/>
      <circle cx="11" cy="30" r="2" stroke={C} strokeWidth="1.4" fill="none"/>
      <circle cx="25" cy="30" r="2" stroke={C} strokeWidth="1.4" fill="none"/>
    </svg>
  )
}

/* ══════════════════════════════════════
   STATS ROW (shown after step 1 next btn)
══════════════════════════════════════ */
function StatsRow() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 44, flexWrap: 'wrap' }}>
      {[['3 mins','Apply online in as\nlittle as 3 mins'],['24/7','Lock your rate at any\ntime, on your schedule']].map(([val, desc]) => (
        <div key={val} style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#1c1c1c', letterSpacing: '-0.03em' }}>{val}</div>
          <div style={{ fontSize: 13, color: '#6b7280', marginTop: 4, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{desc}</div>
        </div>
      ))}
    </div>
  )
}

/* ══════════════════════════════════════
   ADDRESS STEP — expandable tooltip
══════════════════════════════════════ */
function WhyTooltip() {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ marginBottom: 20 }}>
      <button onClick={() => setOpen(o => !o)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, color: '#1c1c1c', fontSize: 14, fontFamily: 'inherit', padding: 0 }}>
        <svg width="10" height="10" viewBox="0 0 10 10" style={{ transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
          <polyline points="2,1 8,5 2,9" stroke="#1c1c1c" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
        <span style={{ textDecoration: 'underline' }}>Why do we need this?</span>
      </button>
      {open && (
        <p style={{ fontSize: 13, color: '#6b7280', marginTop: 10, lineHeight: 1.7, paddingLeft: 16 }}>
          Your address helps us pull the current estimated value of your home and check local lender rates — so we can give you the most accurate refinance options available.
        </p>
      )}
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
const INITIAL = {
  goals: [],
  address: '', use: null, propType: null,
  price: '', balance: '', credit: null,
  income: '', fname: '', lname: '', email: '', phone: '',
}

export default function RefinanceFormPage({ onNavigate }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const TOTAL = 9

  const set = (key, val) => setData(d => ({ ...d, [key]: val }))
  const next = () => setStep(s => s + 1)
  const back = () => setStep(s => s - 1)

  const toggleGoal = (val) => {
    setData(d => ({
      ...d,
      goals: d.goals.includes(val) ? d.goals.filter(g => g !== val) : [...d.goals, val],
    }))
  }

  const equity = () => {
    const p = parseFloat(data.price.replace(/,/g, ''))
    const b = parseFloat(data.balance.replace(/,/g, ''))
    return !isNaN(p) && !isNaN(b) && p - b > 0 ? p - b : null
  }

  if (submitted) {
    return (
      <RefiWrapper step={TOTAL} total={TOTAL} onBack={back} onNavigate={onNavigate}>
        <SuccessScreen
          title="Application received!"
          message="A PrimeLend refinance specialist will contact you within 24 hours with your personalized rate options."
          onHome={() => onNavigate('home')}
        />
      </RefiWrapper>
    )
  }

  return (
    <RefiWrapper step={step} total={TOTAL} onBack={back} onNavigate={onNavigate}>

      {/* ── STEP 1: Refinance goals (multi-select) ── */}
      {step === 1 && (
        <>
          <Heading>What are your refinance goals?</Heading>
          <Sub>Please select all that apply.</Sub>
          <CheckCard icon={<IcoArrowDown />}  label="Lower my monthly payment" checked={data.goals.includes('lower')}   onClick={() => toggleGoal('lower')} />
          <CheckCard icon={<IcoPiggyBank />}  label="Long-term savings"         checked={data.goals.includes('savings')} onClick={() => toggleGoal('savings')} />
          <CheckCard icon={<IcoCashOut />}    label="Take cash out"             checked={data.goals.includes('cashout')} onClick={() => toggleGoal('cashout')} />
          <CheckCard icon={<IcoPercent />}    label="Just checking rates"       checked={data.goals.includes('checking')}onClick={() => toggleGoal('checking')} />
          {data.goals.length > 0 && (
            <>
              <NextBtn onClick={next} disabled={false}>Next</NextBtn>
              <StatsRow />
            </>
          )}
        </>
      )}

      {/* ── STEP 2: Address ── */}
      {step === 2 && (
        <>
          <Heading>What home are you refinancing?</Heading>
          <WhyTooltip />
          <div style={{ position: 'relative', marginBottom: 14 }}>
            <label style={{ position: 'absolute', top: 10, left: 16, fontSize: 11, color: '#6b7280', fontWeight: 500, pointerEvents: 'none', letterSpacing: '0.03em' }}>
              Address
            </label>
            <input
              value={data.address}
              onChange={e => set('address', e.target.value)}
              autoFocus
              onFocus={e => { e.target.style.borderColor = '#1a6e42'; e.target.style.boxShadow = '0 0 0 3px rgba(26,110,66,0.1)' }}
              onBlur={e => { e.target.style.borderColor = '#1a6e42'; e.target.style.boxShadow = 'none' }}
              style={{ width: '100%', border: '2px solid #1a6e42', borderRadius: 10, padding: '28px 16px 12px', fontSize: 15, outline: 'none', color: '#1c1c1c', background: '#ffffff', fontFamily: 'inherit', boxSizing: 'border-box' }}
            />
          </div>
          <NextBtn onClick={next} disabled={data.address.trim().length < 3}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 3: Property use ── */}
      {step === 3 && (
        <>
          <Heading>How do you use this property?</Heading>
          <IconCard icon={<IcoHomeMailbox />} label="Primary residence"   selected={data.use === 'primary'}    onClick={() => { set('use','primary');    next() }} />
          <IconCard icon={<IcoPalmHouse />}   label="Second home"         selected={data.use === 'second'}     onClick={() => { set('use','second');     next() }} />
          <IconCard icon={<IcoHouseChart />}  label="Investment property" selected={data.use === 'investment'} onClick={() => { set('use','investment'); next() }} />
        </>
      )}

      {/* ── STEP 4: Property type ── */}
      {step === 4 && (
        <>
          <Heading>What type of property is it?</Heading>
          <IconCard icon={<IcoSingleFamily />} label="Single Family"      selected={data.propType === 'single'}  onClick={() => { set('propType','single');  next() }} />
          <IconCard icon={<IcoCondo />}        label="Condo"              selected={data.propType === 'condo'}   onClick={() => { set('propType','condo');   next() }} />
          <IconCard icon={<IcoMultiUnit />}    label="2 to 4 units"       selected={data.propType === 'multi'}   onClick={() => { set('propType','multi');   next() }} />
          <IconCard icon={<IcoManufactured />} label="Manufactured home"  selected={data.propType === 'mfg'}     onClick={() => { set('propType','mfg');     next() }} />
        </>
      )}

      {/* ── STEP 5: Home value ── */}
      {step === 5 && (
        <>
          <Heading>What is your home's current value?</Heading>
          <Sub>Enter your best estimate</Sub>
          <FormInput prefix="KSh" placeholder="0" value={data.price} onChange={e => set('price', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.price}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 6: Mortgage balance ── */}
      {step === 6 && (
        <>
          <Heading>What is your current mortgage balance?</Heading>
          <Sub>Check your most recent mortgage statement</Sub>
          <FormInput prefix="KSh" placeholder="0" value={data.balance} onChange={e => set('balance', e.target.value.replace(/[^0-9,]/g, ''))} />
          {equity() && <EquityPill label="Estimated equity" value={equity()} />}
          <NextBtn onClick={next} disabled={!data.balance}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 7: Credit score ── */}
      {step === 7 && (
        <>
          <Heading>What's your estimated credit score?</Heading>
          <Sub>This won't affect your credit score</Sub>
          {CREDIT_OPTIONS.map(o => (
            <CreditRow key={o.value} label={o.label} sub={o.sub} selected={data.credit === o.value}
              onClick={() => { set('credit', o.value); next() }} />
          ))}
        </>
      )}

      {/* ── STEP 8: Income ── */}
      {step === 8 && (
        <>
          <Heading>What is your annual household income?</Heading>
          <Sub>Include all sources before taxes</Sub>
          <FormInput prefix="KSh" placeholder="0" value={data.income} onChange={e => set('income', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.income}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 9: Contact ── */}
      {step === 9 && (
        <>
          <Heading>Almost done! Tell us how to reach you.</Heading>
          <Sub>A PrimeLend specialist will be in touch within 24 hours</Sub>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 0 }}>
            <FormInput placeholder="First name" value={data.fname} onChange={e => set('fname', e.target.value)} />
            <FormInput placeholder="Last name"  value={data.lname} onChange={e => set('lname', e.target.value)} />
          </div>
          <FormInput type="email" placeholder="Email address" value={data.email} onChange={e => set('email', e.target.value)} />
          <FormInput type="tel"   placeholder="Phone number"  value={data.phone} onChange={e => set('phone', e.target.value)} />
          <NextBtn onClick={() => setSubmitted(true)} disabled={!data.fname || !data.lname || !data.email || !data.phone}>
            Get my refinance rates
          </NextBtn>
          <p style={{ textAlign: 'center', fontSize: 12, color: '#9ca3af', marginTop: 8 }}>
            By clicking, you agree to our <a href="#" style={{ color: '#1a6e42' }}>Privacy Policy</a>.
          </p>
        </>
      )}

    </RefiWrapper>
  )
}
