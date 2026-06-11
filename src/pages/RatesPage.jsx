import { useState } from 'react'

const RATES = [
  { type: 'Purchase', typeBg: '#d1fae5', typeColor: '#065f46', term: '30-Year Fixed', rate: '6.75%', apr: '6.89%', monthly: '$1,943' },
  { type: 'Purchase', typeBg: '#d1fae5', typeColor: '#065f46', term: '15-Year Fixed', rate: '6.12%', apr: '6.28%', monthly: '$2,542' },
  { type: 'Purchase', typeBg: '#d1fae5', typeColor: '#065f46', term: '7/1 ARM',       rate: '6.25%', apr: '6.41%', monthly: '$1,847' },
  { type: 'Refinance',typeBg: '#dbeafe', typeColor: '#1e40af', term: '30-Year Fixed', rate: '6.88%', apr: '7.02%', monthly: '$1,977' },
  { type: 'Refinance',typeBg: '#dbeafe', typeColor: '#1e40af', term: '15-Year Fixed', rate: '6.22%', apr: '6.38%', monthly: '$2,578' },
  { type: 'HELOC',    typeBg: '#fef3c7', typeColor: '#92400e', term: 'Variable',      rate: '8.50%', apr: '8.65%', monthly: 'Varies' },
  { type: 'VA Loan',  typeBg: '#ede9fe', typeColor: '#5b21b6', term: '30-Year Fixed', rate: '6.25%', apr: '6.38%', monthly: '$1,847' },
]

function RateRow({ row }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'grid', gridTemplateColumns: '1fr 1.2fr 0.8fr 0.8fr 1fr',
        padding: '13px 18px', borderBottom: '1px solid #f3f4f6',
        alignItems: 'center',
        background: hovered ? '#f0fdf4' : 'white',
        transition: 'background 0.15s',
      }}
    >
      <div>
        <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 20, background: row.typeBg, color: row.typeColor }}>
          {row.type}
        </span>
      </div>
      <div style={{ fontSize: 12, color: '#6b7280' }}>{row.term}</div>
      <div style={{ fontSize: 17, fontWeight: 700, color: '#111827' }}>{row.rate}</div>
      <div style={{ fontSize: 12, color: '#6b7280' }}>{row.apr}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{row.monthly}</div>
    </div>
  )
}

export default function RatesPage({ onNavigate }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: '#0a3828', padding: '40px 24px', textAlign: 'center' }}>
        <h1 style={{ fontSize: 30, fontWeight: 400, color: 'white', marginBottom: 8, fontFamily: "'DM Serif Display', serif" }}>
          Today's Mortgage Rates
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
          Rates updated daily. Get a personalized rate based on your situation.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 10, color: '#6ee7b7', fontSize: 13, fontWeight: 500 }}>
          <i className="ti ti-trending-down" />
          Rates are trending down — a great time to lock in
        </div>
      </div>

      {/* Table */}
      <div style={{ background: '#f9fafb', padding: 24 }}>
        <div style={{ background: 'white', borderRadius: 14, border: '1px solid #e5e7eb', overflow: 'hidden', maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr 0.8fr 0.8fr 1fr', background: '#f9fafb', borderBottom: '1px solid #e5e7eb', padding: '11px 18px' }}>
            {['Type','Term','Rate','APR','Est. Monthly*'].map(h => (
              <span key={h} style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{h}</span>
            ))}
          </div>
          {RATES.map((r, i) => <RateRow key={i} row={r} />)}
        </div>

        <p style={{ fontSize: 11, color: '#9ca3af', margin: '10px auto 0', maxWidth: 900, lineHeight: 1.6 }}>
          *Based on a $350,000 loan, 20% down, excellent credit. Rates for informational purposes only.
        </p>

        <div style={{ background: '#0a3828', borderRadius: 14, padding: 24, textAlign: 'center', marginTop: 20, maxWidth: 900, marginLeft: 'auto', marginRight: 'auto' }}>
          <h2 style={{ fontSize: 20, fontWeight: 400, color: 'white', marginBottom: 8, fontFamily: "'DM Serif Display', serif" }}>
            Get your personalized rate
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 16 }}>
            Answer a few questions — no impact on your credit score.
          </p>
          <button
            onClick={() => onNavigate('form-buy')}
            style={{ background: '#10b981', color: 'white', fontSize: 14, fontWeight: 600, padding: '12px 24px', borderRadius: 9999, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Check my rate <i className="ti ti-arrow-right" />
          </button>
        </div>
      </div>
    </div>
  )
}
