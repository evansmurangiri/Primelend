import { useState } from 'react'

/* ══════════════════════════════════════
   DATA — all amounts in KSh
══════════════════════════════════════ */
const RATE_DATA = {
  Purchase: [
    { term: '30-yr fixed',     rate: '13.124%', apr: '13.376%', points: '2.63 (KSh 92,050)' },
    { term: '30-yr fixed FHA', rate: '12.625%', apr: '13.030%', points: '2.62 (KSh 91,700)' },
    { term: '20-yr fixed',     rate: '12.875%', apr: '13.138%', points: '2.10 (KSh 73,500)' },
    { term: '15-yr fixed',     rate: '12.500%', apr: '12.844%', points: '2.20 (KSh 76,970)' },
    { term: '7/1 ARM',         rate: '12.250%', apr: '12.410%', points: '1.85 (KSh 64,750)' },
    { term: '5/1 ARM',         rate: '11.990%', apr: '12.200%', points: '1.60 (KSh 56,000)' },
  ],
  Refinance: [
    { term: '30-yr fixed',     rate: '13.380%', apr: '13.620%', points: '2.70 (KSh 94,500)' },
    { term: '20-yr fixed',     rate: '13.100%', apr: '13.350%', points: '2.30 (KSh 80,500)' },
    { term: '15-yr fixed',     rate: '12.720%', apr: '13.010%', points: '2.15 (KSh 75,250)' },
    { term: '7/1 ARM',         rate: '12.500%', apr: '12.680%', points: '1.90 (KSh 66,500)' },
  ],
  'VA Loans': [
    { term: '30-yr fixed VA',  rate: '12.250%', apr: '12.380%', points: '1.75 (KSh 61,250)' },
    { term: '15-yr fixed VA',  rate: '11.875%', apr: '12.100%', points: '1.50 (KSh 52,500)' },
  ],
  'Home Equity Loans': [
    { term: '10-yr fixed',     rate: '14.500%', apr: '14.720%', points: '0.00 (KSh 0)' },
    { term: '15-yr fixed',     rate: '14.250%', apr: '14.480%', points: '0.00 (KSh 0)' },
  ],
  HELOC: [
    { term: 'Variable',        rate: '15.500%', apr: '15.650%', points: 'N/A' },
  ],
  'Cash-out Refinance': [
    { term: '30-yr fixed',     rate: '13.750%', apr: '13.990%', points: '2.80 (KSh 98,000)' },
    { term: '15-yr fixed',     rate: '13.250%', apr: '13.500%', points: '2.40 (KSh 84,000)' },
  ],
}

const TAB_GROUPS = [
  { group: 'Mortgage',     tabs: ['Purchase', 'Refinance', 'VA Loans'] },
  { group: 'Home equity',  tabs: ['Home Equity Loans', 'HELOC', 'Cash-out Refinance'] },
]

/* ══════════════════════════════════════
   RATE CARD — matches screenshot exactly
══════════════════════════════════════ */
function RateCard({ row, onNavigate }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'white',
        border: `1.5px solid ${hovered ? '#1a6e42' : '#e5e7eb'}`,
        borderRadius: 12,
        padding: '22px 28px',
        display: 'grid',
        gridTemplateColumns: '2fr 1.2fr 1.2fr 1.6fr auto',
        alignItems: 'center',
        gap: 16,
        transition: 'border-color 0.15s, box-shadow 0.15s',
        boxShadow: hovered ? '0 4px 16px rgba(26,110,66,0.08)' : 'none',
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
      }}
    >
      {/* Term */}
      <div>
        <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 500, marginBottom: 6 }}>Term</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: '#0f172a', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: 6 }}>
          {row.term}
          <span style={{ width: 16, height: 16, borderRadius: '50%', border: '1.5px solid #9ca3af', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#9ca3af', flexShrink: 0, cursor: 'help' }}>i</span>
        </div>
      </div>

      {/* Rate */}
      <div>
        <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 500, marginBottom: 6 }}>Rate</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: '#1a6e42', letterSpacing: '-0.02em' }}>{row.rate}</div>
      </div>

      {/* APR */}
      <div>
        <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 500, marginBottom: 6 }}>APR</div>
        <div style={{ fontSize: 22, fontWeight: 600, color: '#0f172a', letterSpacing: '-0.02em' }}>{row.apr}</div>
      </div>

      {/* Points */}
      <div>
        <div style={{ fontSize: 12, color: '#6b7280', fontWeight: 500, marginBottom: 6 }}>Points (cost)</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#0f172a' }}>{row.points}</div>
      </div>

      {/* CTA */}
      <button
        onClick={() => onNavigate('form-buy')}
        style={{
          fontSize: 14,
          fontWeight: 600,
          color: '#0f172a',
          background: 'white',
          border: '1.5px solid #d1d5db',
          borderRadius: 10,
          padding: '12px 20px',
          cursor: 'pointer',
          whiteSpace: 'nowrap',
          transition: 'border-color 0.15s, color 0.15s',
          fontFamily: 'inherit',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor='#1a6e42'; e.currentTarget.style.color='#1a6e42' }}
        onMouseLeave={e => { e.currentTarget.style.borderColor='#d1d5db'; e.currentTarget.style.color='#0f172a' }}
      >
        See my rates
      </button>
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN RATES PAGE
══════════════════════════════════════ */
export default function RatesPage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Purchase')
  const rows = RATE_DATA[activeTab] || []

  return (
    <div
      style={{
        background: '#f0efea',
        minHeight: '100vh',
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        paddingTop: '24px',
      }}
    >
      {/* ── Main content ── */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: 'clamp(24px,3vw,40px) 24px' }}>

        {/* Intro text */}
        <div style={{ marginBottom: 28 }}>
          <h2 style={{ fontSize: 'clamp(22px,3vw,32px)', fontWeight: 800, color: '#0f172a', marginBottom: 12, letterSpacing: '-0.025em' }}>
            Mortgage rates today
          </h2>

          <p style={{ fontSize: 15, color: '#374151', lineHeight: 1.7, maxWidth: 760 }}>
            Here are today's mortgage rates in{' '}
            <strong
              style={{
                color: '#1a6e42',
                cursor: 'pointer',
                textDecoration: 'underline',
              }}
            >
              Nairobi
            </strong>
            . Get a <span style={{ textDecoration: 'underline', cursor: 'pointer' }}>personalised quote</span> for your area in as little as 3 minutes, with no impact to your credit score.
          </p>

          <button
            onClick={() => onNavigate('form-buy')}
            style={{
              marginTop: 18,
              background: '#1a6e42',
              color: 'white',
              fontSize: 15,
              fontWeight: 600,
              padding: '13px 24px',
              borderRadius: 10,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#145934')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#1a6e42')}
          >
            See personalised rates
          </button>
        </div>

        {/* ── Tab groups ── */}
        <div style={{ marginBottom: 28 }}>
          {TAB_GROUPS.map((group) => (
            <div
              key={group.group}
              style={{ display: 'inline-block', marginRight: 40, marginBottom: 8 }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: '#9ca3af',
                  fontWeight: 500,
                  marginBottom: 8,
                  letterSpacing: '0.02em',
                }}
              >
                {group.group}
              </div>

              <div style={{ display: 'flex', gap: 4 }}>
                {group.tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      fontSize: 15,
                      fontWeight: activeTab === tab ? 700 : 500,
                      color: activeTab === tab ? '#1a6e42' : '#374151',
                      background: 'none',
                      border: 'none',
                      borderBottom:
                        activeTab === tab
                          ? '2.5px solid #1a6e42'
                          : '2.5px solid transparent',
                      padding: '6px 12px 8px',
                      cursor: 'pointer',
                      transition: 'color 0.15s, border-color 0.15s',
                      fontFamily: 'inherit',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Rate cards ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {rows.map((row, i) => (
            <RateCard key={i} row={row} onNavigate={onNavigate} />
          ))}
        </div>

        {/* Disclaimer */}
        <p
          style={{
            fontSize: 12,
            color: '#9ca3af',
            marginTop: 14,
            lineHeight: 1.7,
          }}
        >
          *Based on a KSh 3,500,000 loan, 20% down, excellent credit. Rates for
          informational purposes only and subject to change without notice.
        </p>

        {/* ── CTA card ── */}
        <div
          style={{
            background: '#0a3828',
            borderRadius: 16,
            padding: 'clamp(24px,3vw,40px)',
            textAlign: 'center',
            marginTop: 32,
          }}
        >
          <h2
            style={{
              fontSize: 'clamp(20px,2.5vw,28px)',
              fontWeight: 800,
              color: 'white',
              marginBottom: 10,
              letterSpacing: '-0.02em',
            }}
          >
            Get your personalised rate
          </h2>

          <p
            style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: 15,
              marginBottom: 20,
              lineHeight: 1.6,
            }}
          >
            Answer a few questions no impact on your credit score. All amounts
            in KSh.
          </p>

          <button
            onClick={() => onNavigate('form-buy')}
            style={{
              background: '#10b981',
              color: 'white',
              fontSize: 15,
              fontWeight: 600,
              padding: '13px 28px',
              borderRadius: 9999,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#34d399')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#10b981')}
          >
            Check my rate →
          </button>
        </div>
      </div>
    </div>
  )
}