import { useState, useMemo } from 'react'

/* ══════════════════════════════════════
   LABELLED INPUT BOX  (Home price, Down payment, Interest rate)
══════════════════════════════════════ */
function LabelInput({ label, prefix, suffix, value, onChange, placeholder }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{
      border: `1.5px solid ${focused ? '#1a6e42' : '#d1d5db'}`,
      borderRadius: 10, padding: '10px 14px',
      background: 'white', transition: 'border-color 0.15s',
      fontFamily: 'inherit',
    }}>
      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        {prefix && <span style={{ fontSize: 17, color: '#374151', fontWeight: 400 }}>{prefix}</span>}
        <input
          value={value}
          onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          style={{ border: 'none', outline: 'none', fontSize: 17, fontWeight: 500, color: '#0f172a', flex: 1, fontFamily: 'inherit', background: 'transparent', minWidth: 0 }}
        />
        {suffix && <span style={{ fontSize: 17, color: '#374151' }}>{suffix}</span>}
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   HORIZONTAL BAR CHART
══════════════════════════════════════ */
function BarChart({ slices }) {
  const total = slices.reduce((a, s) => a + s.value, 0)
  return (
    <div style={{ display: 'flex', borderRadius: 99, overflow: 'hidden', height: 52, width: '100%' }}>
      {slices.filter(s => s.value > 0).map((s, i) => (
        <div key={i} style={{
          flex: s.value / total, background: s.color,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 600, color: 'white',
          transition: 'flex 0.4s ease',
        }}>
          {Math.round(s.value / total * 100) > 8 ? `${Math.round(s.value / total * 100)}%` : ''}
        </div>
      ))}
    </div>
  )
}

/* ══════════════════════════════════════
   BREAKDOWN LINE
══════════════════════════════════════ */
function BreakLine({ color, label, amount, editable, editValue, onEditChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #f3f4f6' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 4, height: 22, borderRadius: 99, background: color, flexShrink: 0 }} />
        <span style={{ fontSize: 15, color: '#374151', fontWeight: 500 }}>{label}</span>
      </div>
      {editable ? (
        <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #d1d5db', borderRadius: 8, padding: '6px 10px', gap: 4, background: 'white' }}>
          <span style={{ fontSize: 14, color: '#6b7280' }}>KSh</span>
          <input
            value={editValue}
            onChange={e => onEditChange(e.target.value.replace(/[^0-9]/g, ''))}
            style={{ border: 'none', outline: 'none', width: 70, fontSize: 14, textAlign: 'right', fontFamily: 'inherit', color: '#0f172a' }}
          />
        </div>
      ) : (
        <span style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>{amount}</span>
      )}
    </div>
  )
}

/* ══════════════════════════════════════
   EXPANDABLE ITEM (Utilities)
══════════════════════════════════════ */
function ExpandLine({ color, label, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid #f3f4f6' }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', cursor: 'pointer' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 4, height: 22, borderRadius: 99, background: color, flexShrink: 0 }} />
          <span style={{ fontSize: 15, color: '#374151', fontWeight: 500 }}>{label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14, color: '#374151', fontWeight: 600 }}>KSh 0/mo</span>
          <span style={{ fontSize: 12, color: '#6b7280' }}>{open ? '∧' : '∨'}</span>
        </div>
      </div>
      {open && <div style={{ paddingBottom: 12 }}>{children}</div>}
    </div>
  )
}

/* ══════════════════════════════════════
   CHECKBOX
══════════════════════════════════════ */
function Checkbox({ checked, onChange, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginTop: 14 }} onClick={() => onChange(!checked)}>
      <div style={{
        width: 22, height: 22, borderRadius: 5,
        background: checked ? '#1a6e42' : 'white',
        border: `2px solid ${checked ? '#1a6e42' : '#d1d5db'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, transition: 'all 0.15s',
      }}>
        {checked && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <polyline points="2,6 5,9 10,3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      <span style={{ fontSize: 14, color: '#374151' }}>{label}</span>
    </div>
  )
}

/* ══════════════════════════════════════
   FAQ ACCORDION
══════════════════════════════════════ */
function FAQ({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}
      >
        <span style={{ fontSize: 17, fontWeight: 500, color: '#0f172a', paddingRight: 24 }}>{q}</span>
        <span style={{ fontSize: 18, color: '#6b7280', flexShrink: 0, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>▾</span>
      </button>
      {open && (
        <div style={{ fontSize: 15, color: '#4b5563', lineHeight: 1.8, paddingBottom: 20 }}>{a}</div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════
   EXPERT CARD
══════════════════════════════════════ */
const EXPERTS = [
  { title: 'Should I wait for a better market?', body: "If you're buying a home, focus on what works for your budget and lifestyle right now instead of waiting for the 'perfect' market. There are programmes that can make things more affordable...", name: 'James Mwangi', role: 'Loan Consultant', lic: 'CRB #1698258' },
  { title: 'Is it true rates will drop?', body: "We've been hearing that for 3+ years, and many buyers have missed out on their dream home waiting for that 'magic moment.' Nobody has a crystal ball — if the home and the numbers make sense...", name: 'David Kamau', role: 'Loan Consultant', lic: 'CRB #1952787' },
  { title: 'How do I navigate this market?', body: 'Often, the best strategy is to focus on what you can control: your credit, your savings, and your expectations. Work with a PrimeLend advisor to build a plan that helps you compete...', name: 'Priya Odhiambo', role: 'Senior Advisor', lic: 'CRB #2041133' },
]

/* ══════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════ */
export default function MortgageCalculatorPage({ onNavigate }) {
  /* inputs */
  const [homePrice,  setHomePrice]  = useState('5000000')
  const [downAmt,    setDownAmt]    = useState('1000000')
  const [downPct,    setDownPct]    = useState('20')
  const [loanTerm,   setLoanTerm]   = useState('30')
  const [rate,       setRate]       = useState('13.500')
  const [location,   setLocation]   = useState('')

  /* breakdown editables */
  const [taxes,      setTaxes]      = useState('0')
  const [insurance,  setInsurance]  = useState('0')
  const [hoa,        setHoa]        = useState('0')
  const [inclUtils,  setInclUtils]  = useState(true)

  /* expert carousel */
  const [expertIdx,  setExpertIdx]  = useState(0)

  /* sync down amount ↔ percent */
  const handleDownAmt = v => {
    setDownAmt(v)
    const p = parseFloat(homePrice) || 0
    const d = parseFloat(v) || 0
    if (p > 0) setDownPct(String(Math.round(d / p * 100)))
  }
  const handleDownPct = v => {
    setDownPct(v)
    const p = parseFloat(homePrice) || 0
    const pct = parseFloat(v) || 0
    setDownAmt(String(Math.round(p * pct / 100)))
  }
  const handleHomePrice = v => {
    setHomePrice(v)
    const p = parseFloat(v) || 0
    const pct = parseFloat(downPct) || 20
    setDownAmt(String(Math.round(p * pct / 100)))
  }

  /* maths */
  const calc = useMemo(() => {
    const P = (parseFloat(homePrice) || 0) - (parseFloat(downAmt) || 0)
    const r = (parseFloat(rate) || 0) / 100 / 12
    const n = parseInt(loanTerm) * 12
    const pi = P > 0 && r > 0
      ? P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1)
      : P / n
    const taxMo   = parseFloat(taxes)     || 0
    const insMo   = parseFloat(insurance) || 0
    const hoaMo   = parseFloat(hoa)       || 0
    const total   = pi + taxMo + insMo + hoaMo
    const fmt = v => 'KSh ' + Math.round(v).toLocaleString()
    return { pi, taxMo, insMo, hoaMo, total, fmt }
  }, [homePrice, downAmt, loanTerm, rate, taxes, insurance, hoa])

  const sliderMax = 50000000
  const sliderVal = parseFloat(homePrice) || 0
  const sliderPct = Math.min(sliderVal / sliderMax * 100, 100)

  const BAR_SLICES = [
    { color: '#1a6e42', value: calc.pi,    label: 'Principal & interest' },
    { color: '#7c3aed', value: calc.taxMo, label: 'Property taxes' },
    { color: '#a78bfa', value: calc.insMo, label: 'Home insurance' },
    { color: '#f59e0b', value: calc.hoaMo, label: 'HOA' },
  ]

  return (
    <div style={{ background: '#f5f5f0', minHeight: '100vh', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>

      {/* ══ HERO ══ */}
      <section style={{ background: '#eef4f0', padding: 'clamp(48px,6vw,80px) clamp(20px,6vw,100px) 0' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>

          <h1 style={{ fontSize: 'clamp(36px,4.5vw,56px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 48, maxWidth: 640 }}>
            Estimate your monthly<br />mortgage payments
          </h1>

          {/* ── CALCULATOR CARD ── */}
          <div style={{ background: 'white', borderRadius: 20, padding: 'clamp(24px,3vw,40px)', boxShadow: '0 2px 24px rgba(0,0,0,0.06)', display: 'grid', gridTemplateColumns: '1fr auto', gap: 40, alignItems: 'start' }}>

            {/* Left inputs */}
            <div>
              {/* Row 1 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <LabelInput label="Home price" prefix="KSh" value={homePrice} onChange={handleHomePrice} />
                {/* Down payment split */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: 0, border: '1.5px solid #d1d5db', borderRadius: 10, overflow: 'hidden' }}>
                  <div style={{ padding: '10px 14px', borderRight: '1px solid #e5e7eb' }}>
                    <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>Down payment</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 17, color: '#374151' }}>KSh</span>
                      <input value={downAmt} onChange={e => handleDownAmt(e.target.value.replace(/[^0-9]/g, ''))}
                        style={{ border: 'none', outline: 'none', fontSize: 17, fontWeight: 500, color: '#0f172a', flex: 1, fontFamily: 'inherit', minWidth: 0, background: 'transparent' }}/>
                    </div>
                  </div>
                  <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                    <input value={downPct} onChange={e => handleDownPct(e.target.value.replace(/[^0-9]/g, ''))}
                      style={{ border: 'none', outline: 'none', fontSize: 17, fontWeight: 500, color: '#0f172a', width: 48, textAlign: 'right', fontFamily: 'inherit', background: 'transparent' }}/>
                    <span style={{ fontSize: 17, color: '#374151', paddingBottom: 1 }}>%</span>
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
                {/* Loan length dropdown */}
                <div style={{ border: '1.5px solid #d1d5db', borderRadius: 10, padding: '10px 14px', background: 'white' }}>
                  <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>Length of loan</div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <select value={loanTerm} onChange={e => setLoanTerm(e.target.value)}
                      style={{ border: 'none', outline: 'none', fontSize: 17, fontWeight: 500, color: '#0f172a', flex: 1, fontFamily: 'inherit', appearance: 'none', background: 'transparent', cursor: 'pointer' }}>
                      <option value="30">30 years</option>
                      <option value="20">20 years</option>
                      <option value="15">15 years</option>
                      <option value="10">10 years</option>
                    </select>
                    <span style={{ fontSize: 14, color: '#6b7280', pointerEvents: 'none' }}>▾</span>
                  </div>
                </div>

                {/* Interest rate */}
                <div style={{ border: '1.5px solid #d1d5db', borderRadius: 10, padding: '10px 14px', background: 'white' }}>
                  <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>Interest rate</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <input value={rate} onChange={e => setRate(e.target.value.replace(/[^0-9.]/g, ''))}
                      style={{ border: 'none', outline: 'none', fontSize: 17, fontWeight: 500, color: '#0f172a', flex: 1, fontFamily: 'inherit', minWidth: 0, background: 'transparent' }}/>
                    <span style={{ fontSize: 17, color: '#374151' }}>%</span>
                  </div>
                </div>

                {/* Location */}
                <div style={{ border: '1.5px solid #d1d5db', borderRadius: 10, padding: '10px 14px', background: 'white' }}>
                  <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 4 }}>&nbsp;</div>
                  <input value={location} onChange={e => setLocation(e.target.value)}
                    placeholder="Location (optional)"
                    style={{ border: 'none', outline: 'none', fontSize: 15, color: '#9ca3af', width: '100%', fontFamily: 'inherit', background: 'transparent' }}/>
                </div>
              </div>

              {/* Home price slider */}
              <div style={{ position: 'relative', height: 28, display: 'flex', alignItems: 'center' }}>
                <div style={{ position: 'absolute', height: 4, width: '100%', background: '#e5e7eb', borderRadius: 99 }} />
                <div style={{ position: 'absolute', height: 4, width: `${sliderPct}%`, background: '#0f172a', borderRadius: 99 }} />
                <input type="range" min={0} max={sliderMax} step={50000} value={sliderVal}
                  onChange={e => handleHomePrice(e.target.value)}
                  style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: 28 }}/>
                <div style={{ position: 'absolute', left: `calc(${sliderPct}% - 11px)`, width: 22, height: 22, borderRadius: '50%', background: '#0f172a', boxShadow: '0 2px 6px rgba(0,0,0,0.25)', pointerEvents: 'none' }}/>
              </div>
            </div>

            {/* Right: monthly payment + CTA */}
            <div style={{ minWidth: 200, textAlign: 'left' }}>
              <div style={{ fontSize: 14, color: '#374151', fontWeight: 500, marginBottom: 6 }}>Monthly payment</div>
              <div style={{ fontSize: 'clamp(28px,2.5vw,38px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', marginBottom: 20, whiteSpace: 'nowrap' }}>
                {calc.fmt(calc.total)}/mo
              </div>
              <button
                onClick={() => onNavigate('form-buy')}
                style={{ background: '#1a6e42', color: 'white', fontSize: 15, fontWeight: 600, padding: '14px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', width: '100%', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#145934'}
                onMouseLeave={e => e.currentTarget.style.background = '#1a6e42'}
              >
                Get pre-approved
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ BREAKDOWN ══ */}
      <section style={{ background: '#eef4f0', padding: 'clamp(32px,4vw,56px) clamp(20px,6vw,100px)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 24, letterSpacing: '-0.02em' }}>Monthly payment breakdown</h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
            {/* Bar chart */}
            <div>
              <BarChart slices={BAR_SLICES} />
            </div>

            {/* Right breakdown */}
            <div>
              <div style={{ fontSize: 'clamp(26px,3vw,36px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.03em', marginBottom: 16 }}>
                {calc.fmt(calc.total)}/mo
              </div>
              <BreakLine color="#1a6e42" label="Principal & interest" amount={calc.fmt(calc.pi)} />
              <BreakLine color="#7c3aed" label="Property taxes" editable editValue={taxes} onEditChange={setTaxes} />
              <BreakLine color="#a78bfa" label="Homeowners insurance" editable editValue={insurance} onEditChange={setInsurance} />
              <BreakLine color="#f59e0b" label="HOA fees" editable editValue={hoa} onEditChange={setHoa} />
              <ExpandLine color="#ef4444" label="Utilities">
                {['Water/Sewer','Gas','Internet'].map(u => (
                  <div key={u} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0' }}>
                    <span style={{ fontSize: 14, color: '#374151' }}>{u}</span>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1.5px solid #d1d5db', borderRadius: 8, padding: '6px 10px', gap: 4, background: 'white' }}>
                      <span style={{ fontSize: 13, color: '#6b7280' }}>KSh</span>
                      <input defaultValue="0" style={{ border: 'none', outline: 'none', width: 60, fontSize: 14, textAlign: 'right', fontFamily: 'inherit', color: '#0f172a' }}/>
                    </div>
                  </div>
                ))}
                <Checkbox checked={inclUtils} onChange={setInclUtils} label="Include utilities in payment" />
              </ExpandLine>

              <div style={{ marginTop: 20 }}>
                <button style={{ background: '#e5e7eb', color: '#374151', fontSize: 14, fontWeight: 600, padding: '11px 20px', borderRadius: 8, border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}>
                  Copy estimate link
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 3 STEPS ══ */}
      <section style={{ background: 'white', padding: 'clamp(40px,5vw,72px) clamp(20px,6vw,100px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(22px,3vw,34px)', fontWeight: 800, color: '#0f172a', marginBottom: 36, letterSpacing: '-0.025em' }}>
            Simple steps to get pre-approved
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16 }}>
            {[
              { n: '1', title: 'Share a few details', body: 'Tell us about your income, credit, and home goals — it takes as little as 3 minutes and won\'t affect your credit score.' },
              { n: '2', title: 'See your homebuying budget', body: 'In minutes, we\'ll show you exactly how much you can get pre-approved for — so you know your price range before you shop.' },
              { n: '3', title: 'Get your pre-approval letter', body: 'Download your letter instantly and start touring homes with confidence (and a stronger offer in hand).' },
            ].map(s => (
              <div key={s.n} style={{ background: '#eef4f0', borderRadius: 16, padding: '32px 28px' }}>
                <div style={{ fontSize: 52, fontWeight: 800, color: '#10b981', lineHeight: 1, marginBottom: 20 }}>{s.n}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 10 }}>{s.title}</div>
                <div style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7 }}>{s.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CHECK HOMEBUYING POWER ══ */}
      <section style={{ background: '#f9faf8', padding: 'clamp(48px,6vw,88px) 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: '#0f172a', marginBottom: 28, letterSpacing: '-0.03em' }}>
          Check your homebuying power
        </h2>
        <button
          onClick={() => onNavigate('form-buy')}
          style={{ background: '#1a6e42', color: 'white', fontSize: 16, fontWeight: 600, padding: '16px 40px', borderRadius: 12, border: 'none', cursor: 'pointer', fontFamily: 'inherit', marginBottom: 14, transition: 'background 0.15s' }}
          onMouseEnter={e => e.currentTarget.style.background = '#145934'}
          onMouseLeave={e => e.currentTarget.style.background = '#1a6e42'}
        >
          See what I qualify for
        </button>
        <p style={{ fontSize: 14, color: '#6b7280', marginTop: 4 }}>…in as little as 3 minutes – no credit impact</p>
      </section>

      {/* ══ TRUSTPILOT + REVIEW ══ */}
      <section style={{ background: 'white', padding: 'clamp(40px,5vw,72px) clamp(20px,6vw,100px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 24, alignItems: 'stretch' }}>
          {/* Left green card */}
          <div style={{ background: '#86efac', borderRadius: 20, padding: '36px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 'clamp(36px,4vw,56px)', fontWeight: 800, color: '#0f172a', lineHeight: 1, marginBottom: 8 }}>2,400+</div>
              <div style={{ fontSize: 'clamp(28px,3vw,40px)', fontWeight: 800, color: '#0f172a', marginBottom: 16 }}>customers</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, color: '#0f172a', fontWeight: 500 }}>
                <span>provide us 5 stars in</span>
                <span style={{ color: '#1a6e42', fontWeight: 800 }}>★ Trustpilot</span>
              </div>
            </div>
            <button
              onClick={() => onNavigate('form-buy')}
              style={{ marginTop: 28, background: '#1a6e42', color: 'white', fontSize: 15, fontWeight: 600, padding: '14px 20px', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#145934'}
              onMouseLeave={e => e.currentTarget.style.background = '#1a6e42'}
            >
              Tell us about your experience
            </button>
          </div>

          {/* Right review carousel */}
          <div style={{ background: '#eef4f0', borderRadius: 20, padding: '32px 32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>05/12/2025</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 14 }}>
                PrimeLend offered the best rate
              </div>
              <p style={{ fontSize: 14, color: '#374151', lineHeight: 1.7, marginBottom: 20 }}>
                PrimeLend offered the best mortgage rate in Kenya. Other lenders finally agreed to match it, but I stuck with PrimeLend since they offered it first. I would definitely recommend them to anyone.
              </p>
              <a href="#" style={{ fontSize: 14, fontWeight: 600, color: '#1a6e42', textDecoration: 'none' }}>See on Trustpilot →</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: 20, marginTop: 24 }}>
              <button onClick={() => setExpertIdx(i => Math.max(0, i - 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid #d1d5db', background: 'white', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
              <span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>1 / 5</span>
              <button onClick={() => setExpertIdx(i => Math.min(4, i + 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid #d1d5db', background: 'white', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
            </div>
          </div>
        </div>
      </section>

      {/* ══ EXPERT OPINIONS ══ */}
      <section style={{ background: '#f9faf8', padding: 'clamp(40px,5vw,72px) clamp(20px,6vw,100px)', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
            <h2 style={{ fontSize: 'clamp(22px,3vw,34px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.025em', margin: 0 }}>Expert opinions</h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setExpertIdx(i => Math.max(0, i - 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid #d1d5db', background: 'white', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
              <button onClick={() => setExpertIdx(i => Math.min(EXPERTS.length - 1, i + 1))} style={{ width: 36, height: 36, borderRadius: '50%', border: '1.5px solid #d1d5db', background: 'white', cursor: 'pointer', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16 }}>
            {EXPERTS.map((e, i) => (
              <div key={i} style={{ background: '#eef4f0', borderRadius: 16, padding: '28px 24px' }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: '#0f172a', marginBottom: 14, lineHeight: 1.4 }}>{e.title}</div>
                <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7, marginBottom: 20 }}>{e.body}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: '#d1fae5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>👤</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{e.name}</div>
                    <div style={{ fontSize: 13, color: '#6b7280' }}>{e.role}</div>
                    <div style={{ fontSize: 12, color: '#9ca3af' }}>{e.lic}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FAQ ══ */}
      <section style={{ background: 'white', padding: 'clamp(40px,5vw,72px) clamp(20px,6vw,100px)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: '280px 1fr', gap: 64, alignItems: 'start' }}>
          <h2 style={{ fontSize: 'clamp(22px,2.5vw,30px)', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.025em', lineHeight: 1.2, position: 'sticky', top: 100 }}>
            Mortgage Calculator FAQs
          </h2>
          <div>
            {[
              { q: 'How do I calculate my mortgage payment?', a: 'To calculate it manually, you can use this formula: M = P × [ i × (1 + i)ⁿ ] ÷ [ (1 + i)ⁿ − 1]. In this equation, M is your monthly payment, P is the loan amount, i is the monthly interest rate (your annual rate divided by 12), and n is the total number of payments. Most people prefer to use an online mortgage calculator. By entering your loan amount, interest rate, and loan term, you can instantly see your estimated monthly payment. Our calculator also factors in property taxes, homeowners insurance, HOA fees, and PMI.' },
              { q: 'Are mortgages compounded monthly?', a: 'Yes, in Kenya most mortgages compound monthly. Your interest is calculated on the remaining balance each month, which means the outstanding principal decreases with each payment.' },
              { q: 'What do closing costs typically cost?', a: 'Closing costs in Kenya typically range from 2%–5% of the purchase price. This includes legal fees, stamp duty (4% for non-citizens, 2% for citizens on properties above KSh 4M), valuation fees, and bank processing fees.' },
              { q: 'What is the 2% rule for mortgage payoff?', a: 'The 2% rule suggests that if your monthly rental income on an investment property is at least 2% of the purchase price, the property may be a good investment. For example, a KSh 5,000,000 property should rent for at least KSh 100,000/month.' },
              { q: 'How to find your payments with a mortgage calculator for home loans', a: 'Enter your home price, down payment amount or percentage, loan term, and interest rate into the calculator above. The monthly payment will update instantly. You can also add property taxes, insurance, and HOA fees for a more accurate estimate.' },
              { q: 'What you can do with this home payment calculator', a: 'Use it to estimate monthly payments, compare different loan terms, see how different down payment amounts affect your payment, and understand your full cost breakdown including taxes and insurance.' },
              { q: 'What does a mortgage payment include?', a: 'A full mortgage payment typically includes: Principal (paying down your loan), Interest (cost of borrowing), Property taxes (held in escrow), Homeowners insurance, and PMI if your down payment is below 20%.' },
              { q: 'Mortgage payment formula', a: 'M = P × [r(1+r)ⁿ] / [(1+r)ⁿ−1] where P = principal loan amount, r = monthly interest rate (annual rate ÷ 12), n = number of monthly payments (years × 12).' },
              { q: 'How to lower monthly mortgage payments', a: 'You can lower your monthly payment by: making a larger down payment, choosing a longer loan term (30 vs 15 years), improving your credit score for a better rate, shopping multiple lenders, or buying a less expensive home.' },
            ].map((f, i) => <FAQ key={i} q={f.q} a={f.a} />)}
          </div>
        </div>
      </section>

    </div>
  )
}