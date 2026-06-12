import { useState, useMemo } from 'react'

/* ══════════════════════════════════════
   DONUT CHART — pure SVG
══════════════════════════════════════ */
function DonutChart({ slices, total, label, value }) {
  const size = 200
  const cx = size / 2
  const cy = size / 2
  const r = 78
  const stroke = 22
  const circumference = 2 * Math.PI * r

  let offset = 0
  const segments = slices.map(s => {
    const pct = total > 0 ? s.value / total : 0
    const dash = pct * circumference
    const gap = circumference - dash
    const seg = { ...s, dash, gap, offset }
    offset += dash
    return seg
  })

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        {/* track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={stroke} />
        {segments.map((s, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={s.color}
            strokeWidth={stroke}
            strokeDasharray={`${s.dash} ${s.gap}`}
            strokeDashoffset={-s.offset}
            strokeLinecap="butt"
          />
        ))}
      </svg>
      {/* centre label */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', fontWeight: 500, marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>{value}</div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   TOGGLE SWITCH
══════════════════════════════════════ */
function Toggle({ value, onChange }) {
  return (
    <div
      onClick={() => onChange(!value)}
      style={{
        width: 52, height: 28, borderRadius: 99, cursor: 'pointer',
        background: value ? '#1a6e42' : '#d1d5db',
        position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 3,
        left: value ? 27 : 3,
        width: 22, height: 22, borderRadius: '50%',
        background: 'white', transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
      }} />
    </div>
  )
}

/* ══════════════════════════════════════
   SLIDER ROW
══════════════════════════════════════ */
function SliderRow({ label, value, min, max, step = 1000, onChange, hint, formatVal }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>{label}</span>
        <input
          type="number"
          value={value}
          onChange={e => onChange(Math.min(max, Math.max(min, Number(e.target.value))))}
          style={{
            width: 130, border: '1.5px solid #e5e7eb', borderRadius: 10,
            padding: '8px 12px', fontSize: 15, fontWeight: 600, color: '#0f172a',
            outline: 'none', textAlign: 'right', fontFamily: 'inherit',
          }}
          onFocus={e => e.target.style.borderColor = '#1a6e42'}
          onBlur={e => e.target.style.borderColor = '#e5e7eb'}
        />
      </div>
      {/* custom styled range */}
      <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', height: 4, width: '100%', background: '#e5e7eb', borderRadius: 99 }} />
        <div style={{ position: 'absolute', height: 4, width: `${pct}%`, background: '#1a6e42', borderRadius: 99 }} />
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: 20 }}
        />
        {/* thumb */}
        <div style={{ position: 'absolute', left: `calc(${pct}% - 10px)`, width: 20, height: 20, borderRadius: '50%', background: '#1a6e42', border: '3px solid white', boxShadow: '0 2px 6px rgba(0,0,0,0.2)', pointerEvents: 'none' }} />
      </div>
      {hint && <p style={{ fontSize: 13, color: '#6b7280', marginTop: 12, lineHeight: 1.6 }}>{hint}</p>}
    </div>
  )
}

/* ══════════════════════════════════════
   CREDIT SLIDER
══════════════════════════════════════ */
const CREDIT_LABELS = ['Fair', 'Good', 'Excellent']
const CREDIT_VALUES = [0, 1, 2]

function CreditSlider({ value, onChange }) {
  const labels = ['Fair (580–669)', 'Good (670–739)', 'Very Good (740–799)', 'Excellent (800+)']
  const ticks = ['Fair', '', 'Good', '', 'Excellent']
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>Credit score</span>
        <span style={{ fontSize: 14, color: '#6b7280', fontWeight: 500 }}>{labels[value] || labels[1]}</span>
      </div>
      <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center', marginBottom: 8 }}>
        {/* gradient track */}
        <div style={{ position: 'absolute', height: 4, width: '100%', background: 'linear-gradient(to right, #86efac, #1a6e42)', borderRadius: 99 }} />
        <input
          type="range" min={0} max={3} step={1} value={value}
          onChange={e => onChange(Number(e.target.value))}
          style={{ position: 'absolute', width: '100%', opacity: 0, cursor: 'pointer', height: 20 }}
        />
        <div style={{ position: 'absolute', left: `calc(${(value / 3) * 100}% - 10px)`, width: 20, height: 20, borderRadius: '50%', background: '#1a6e42', border: '3px solid white', boxShadow: '0 2px 6px rgba(0,0,0,0.2)', pointerEvents: 'none' }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {['Fair', 'Good', 'Excellent'].map(l => (
          <span key={l} style={{ fontSize: 12, color: '#9ca3af' }}>{l}</span>
        ))}
      </div>
      <p style={{ fontSize: 13, color: '#6b7280', marginTop: 12, lineHeight: 1.6 }}>
        This affects your interest rate. A higher score means a better chance of a lower rate. If you have a co-borrower, use the lower score of the two.
      </p>
    </div>
  )
}

/* ══════════════════════════════════════
   SELECT ROW
══════════════════════════════════════ */
function SelectRow({ label, value, options, onChange, hint }) {
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: hint ? 12 : 0 }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>{label}</span>
        <div style={{ position: 'relative' }}>
          <select
            value={value}
            onChange={e => onChange(e.target.value)}
            style={{
              appearance: 'none', border: 'none', background: 'none',
              fontSize: 15, fontWeight: 500, color: '#374151', cursor: 'pointer',
              paddingRight: 24, fontFamily: 'inherit', outline: 'none',
            }}
          >
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
          <span style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', fontSize: 12, color: '#6b7280' }}>▾</span>
        </div>
      </div>
      {hint && <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{hint}</p>}
    </div>
  )
}

/* ══════════════════════════════════════
   BREAKDOWN ROW
══════════════════════════════════════ */
function BreakdownRow({ color, label, amount, open, onToggle, children }) {
  return (
    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
      <div
        onClick={onToggle}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', cursor: onToggle ? 'pointer' : 'default' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {color && <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />}
          <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.85)', fontWeight: 500 }}>
            {onToggle && <span style={{ marginRight: 6, fontSize: 11 }}>{open ? '∨' : '∨'}</span>}
            {label}
          </span>
        </div>
        <span style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{amount}</span>
      </div>
      {open && children && (
        <div style={{ padding: '0 20px 14px 40px' }}>
          {children}
        </div>
      )}
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN CALCULATOR
══════════════════════════════════════ */
export default function AffordabilityPage({ onNavigate }) {
  const [firstTime, setFirstTime] = useState(true)
  const [income, setIncome]       = useState(3000000)
  const [assets, setAssets]       = useState(3000000)
  const [debt, setDebt]           = useState(0)
  const [credit, setCredit]       = useState(2)       // 0=Fair,1=Good,2=VeryGood,3=Excellent
  const [loanTerm, setLoanTerm]   = useState('30-year fixed')
  const [usage, setUsage]         = useState('Primary residence')
  const [openRow, setOpenRow]     = useState(null)

  /* ── Affordability maths (simplified Kenya context) ── */
  const calc = useMemo(() => {
    const RATE_MAP = { 0: 0.155, 1: 0.138, 2: 0.131, 3: 0.125 }
    const TERM_MAP = { '30-year fixed': 30, '20-year fixed': 20, '15-year fixed': 15, '10-year fixed': 10 }
    const annualRate = RATE_MAP[credit]
    const n = (TERM_MAP[loanTerm] || 30) * 12
    const r = annualRate / 12

    // Max monthly payment = 43% of gross monthly income minus existing debt
    const monthlyIncome = income / 12
    const maxPayment = monthlyIncome * 0.43 - debt

    // Solve for principal: P = payment * ((1-(1+r)^-n)/r)
    const loanAmt = maxPayment > 0 ? maxPayment * ((1 - Math.pow(1 + r, -n)) / r) : 0

    // Down payment: 10% if first-time, 20% otherwise
    const downPct = firstTime ? 0.10 : 0.20
    const homePrice = loanAmt / (1 - downPct)
    const downPayment = homePrice * downPct
    const closingCosts = homePrice * 0.03

    // Monthly breakdown
    const monthlyMortgage = maxPayment > 0 ? maxPayment : 0
    const monthlyTax = homePrice * 0.015 / 12          // 1.5% property tax
    const monthlyInsurance = homePrice * 0.005 / 12    // 0.5% insurance
    const monthlyPMI = downPct < 0.2 ? loanAmt * 0.005 / 12 : 0
    const totalMonthly = monthlyMortgage + monthlyTax + monthlyInsurance + monthlyPMI + debt

    const fmt = n => 'KSh ' + Math.round(n).toLocaleString()
    const fmtMo = n => 'KSh ' + Math.round(n).toLocaleString() + '/mo'

    return {
      homePrice, downPayment, downPct, closingCosts, loanAmt,
      monthlyMortgage, monthlyTax, monthlyInsurance, monthlyPMI,
      totalMonthly, annualRate,
      fmt, fmtMo,
      fmtShort: n => 'KSh ' + (n >= 1000000 ? (n/1000000).toFixed(1)+'M' : Math.round(n/1000).toFixed(0)+'K'),
    }
  }, [income, assets, debt, credit, loanTerm, usage, firstTime])

  const donutSlices = [
    { value: calc.monthlyMortgage, color: '#60a5fa' },
    { value: calc.monthlyTax,      color: '#a78bfa' },
    { value: calc.monthlyInsurance,color: '#34d399' },
    { value: calc.monthlyPMI > 0 ? calc.monthlyPMI : 0, color: '#fb923c' },
    { value: debt,                 color: '#f472b6' },
  ]

  return (
    <div style={{ background: '#f5f5f0', minHeight: '100vh', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>

      {/* ── Hero header ── */}
      <div style={{ background: '#f5f5f0', padding: 'clamp(40px,5vw,72px) clamp(20px,5vw,80px) 0', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: '#6b7280', marginBottom: 10, letterSpacing: '0.02em' }}>
              Mortgage affordability calculator
            </p>
            <h1 style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 800, color: '#0f172a', lineHeight: 1.1, letterSpacing: '-0.03em', margin: 0 }}>
              How much house<br />can I afford?
            </h1>
          </div>
          <div>
            <p style={{ fontSize: 16, color: '#4b5563', lineHeight: 1.8, margin: 0 }}>
              Our home affordability calculator estimates the maximum home you can afford — including taxes, PMI, and real-time mortgage rates — based on your income, assets, and monthly debts. Enter your info to find out how much you can afford!
            </p>
          </div>
        </div>
      </div>

      {/* ── Two-column layout ── */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: 'clamp(32px,4vw,56px) clamp(20px,5vw,80px)', display: 'grid', gridTemplateColumns: '1fr 420px', gap: 32, alignItems: 'start' }}>

        {/* ── LEFT: form sections ── */}
        <div>

          {/* Section: Personal information */}
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 16, letterSpacing: '-0.02em' }}>Mortgage information</h2>

          <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid #e5e7eb', overflow: 'hidden', marginBottom: 28 }}>

            {/* First-time homebuyer toggle */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #e5e7eb' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>First time homebuyer?</span>
              <Toggle value={firstTime} onChange={setFirstTime} />
            </div>

            {/* Annual income */}
            <SliderRow
              label="Annual gross income"
              value={income}
              min={100000}
              max={50000000}
              step={100000}
              onChange={setIncome}
              hint="This is your total income before taxes. If you plan on having a co-borrower, include their income too."
            />

            {/* Available assets */}
            <SliderRow
              label="Available assets"
              value={assets}
              min={0}
              max={30000000}
              step={100000}
              onChange={setAssets}
              hint="This is what you'll use for your down payment and closing costs. It can include checking accounts, savings accounts, retirement funds, and CDs."
            />

            {/* Monthly debt */}
            <SliderRow
              label="Monthly debt payments"
              value={debt}
              min={0}
              max={500000}
              step={1000}
              onChange={setDebt}
              hint="Include all monthly obligations: car loans, student loans, credit cards, and other recurring debts."
            />

            {/* Credit score */}
            <CreditSlider value={credit} onChange={setCredit} />

          </div>

          {/* Section: Mortgage information */}
          <h2 style={{ fontSize: 22, fontWeight: 800, color: '#0f172a', marginBottom: 16, letterSpacing: '-0.02em' }}>Mortgage information</h2>

          <div style={{ background: 'white', borderRadius: 14, border: '1.5px solid #e5e7eb', overflow: 'hidden', marginBottom: 28 }}>
            <SelectRow
              label="Loan term"
              value={loanTerm}
              options={['30-year fixed', '20-year fixed', '15-year fixed', '10-year fixed']}
              onChange={setLoanTerm}
              hint="This is how long it will take you to pay off your loan. Some mortgages have 15 or 10 year terms, but 30 is most common."
            />
            <SelectRow
              label="Property usage"
              value={usage}
              options={['Primary residence', 'Second home', 'Investment property']}
              onChange={setUsage}
              hint="Whether you will be using your property to live in, use on the side, or as an investment. Based on what you choose, your loan type and rates can change."
            />
          </div>

          {/* CTA */}
          <button
            onClick={() => onNavigate('form-buy')}
            style={{ background: '#1a6e42', color: 'white', fontSize: 15, fontWeight: 600, padding: '14px 32px', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.15s' }}
            onMouseEnter={e => e.currentTarget.style.background = '#145934'}
            onMouseLeave={e => e.currentTarget.style.background = '#1a6e42'}
          >
            Get pre-approved →
          </button>
        </div>

        {/* ── RIGHT: sticky results panel ── */}
        <div style={{ position: 'sticky', top: 88 }}>
          <div style={{ background: '#1a6e42', borderRadius: 16, overflow: 'hidden' }}>

            {/* Header */}
            <div style={{ padding: '28px 24px 20px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', fontWeight: 500, marginBottom: 8 }}>
                Estimated maximum home price
              </p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 'clamp(28px,3.5vw,38px)', fontWeight: 800, color: 'white', letterSpacing: '-0.03em' }}>
                  {calc.fmtShort(calc.homePrice)}
                </span>
                <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 20 }}>|</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>
                  {calc.fmtShort(calc.totalMonthly).replace('KSh ', 'KSh ')}/mo
                </span>
              </div>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, maxWidth: 320, margin: '0 auto' }}>
                Requires a down payment of {calc.fmt(calc.downPayment)} ({Math.round(calc.downPct * 100)}%) and closing cost of {calc.fmt(calc.closingCosts)} on a {loanTerm} at an estimated rate of {(calc.annualRate * 100).toFixed(3)}%.
              </p>
            </div>

            {/* Donut chart */}
            <div style={{ padding: '24px 24px 16px' }}>
              <DonutChart
                slices={donutSlices}
                total={calc.totalMonthly}
                label="Total monthly payments"
                value={calc.fmtShort(calc.totalMonthly)}
              />
            </div>

            {/* Breakdown rows */}
            <BreakdownRow
              color="#60a5fa"
              label="Monthly mortgage payments"
              amount={calc.fmt(calc.monthlyMortgage)}
              open={openRow === 'mortgage'}
              onToggle={() => setOpenRow(openRow === 'mortgage' ? null : 'mortgage')}
            >
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                Principal + interest at {(calc.annualRate * 100).toFixed(1)}% for {loanTerm}.
              </p>
            </BreakdownRow>

            <BreakdownRow
              color="#f472b6"
              label="Monthly personal expenses"
              amount={calc.fmt(debt)}
              open={openRow === 'debt'}
              onToggle={() => setOpenRow(openRow === 'debt' ? null : 'debt')}
            >
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>
                Your existing monthly debt obligations.
              </p>
            </BreakdownRow>

            <BreakdownRow
              color="#a78bfa"
              label="Property taxes"
              amount={calc.fmt(calc.monthlyTax)}
              open={openRow === 'tax'}
              onToggle={() => setOpenRow(openRow === 'tax' ? null : 'tax')}
            />

            <BreakdownRow
              color="#34d399"
              label="Home insurance"
              amount={calc.fmt(calc.monthlyInsurance)}
              open={openRow === 'ins'}
              onToggle={() => setOpenRow(openRow === 'ins' ? null : 'ins')}
            />

            {calc.monthlyPMI > 0 && (
              <BreakdownRow
                color="#fb923c"
                label="PMI"
                amount={calc.fmt(calc.monthlyPMI)}
                open={openRow === 'pmi'}
                onToggle={() => setOpenRow(openRow === 'pmi' ? null : 'pmi')}
              />
            )}

            {/* Bottom CTA */}
            <div style={{ padding: '20px 24px' }}>
              <button
                onClick={() => onNavigate('form-buy')}
                style={{ width: '100%', background: 'white', color: '#1a6e42', fontSize: 15, fontWeight: 700, padding: '13px', borderRadius: 10, border: 'none', cursor: 'pointer', fontFamily: 'inherit', transition: 'opacity 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                See personalised rates →
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* mobile responsive */}
      <style>{`
        @media (max-width: 860px) {
          .afford-grid { grid-template-columns: 1fr !important; }
          .afford-hero { grid-template-columns: 1fr !important; }
          .afford-sticky { position: static !important; }
        }
      `}</style>
    </div>
  )
}
