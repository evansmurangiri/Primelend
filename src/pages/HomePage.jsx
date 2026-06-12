import { useState, useEffect, useRef } from 'react'
import Footer from '../components/Footer.jsx'

/* ══════════════════════════════════════
   DATA
══════════════════════════════════════ */
const AI_MESSAGES = [
  'Ninataka kupunguza malipo ya kila mwezi, je nirefanishe?',
  'Ni mkopo gani bora kwa mnunuzi wa nyumba mara ya kwanza?',
  'Ninaweza kupata pesa kutoka kwa hisa yangu ya nyumba?',
  'Ninawezaje kupata kibali cha awali cha mkopo?',
  'Ninahitaji alama ngapi za mkopo kununua nyumba?',
]

const SERVICES = [
  { icon: '🏠', title: 'Home Purchase',  desc: 'Apply 100% online with expert support every step.', img: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=600',  action: 'form-buy' },
  { icon: '📈', title: 'Refinance',       desc: 'Lower your rate with zero hidden fees.',            img: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600', action: 'form-refinance' },
  { icon: '🏡', title: 'Home Equity',     desc: 'Access equity for renovation or debt consolidation.', img: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600', action: 'form-equity' },
  { icon: '🔍', title: 'Find a Property', desc: 'Connect with licensed agents across Kenya.',        img: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600',  action: 'form-buy' },
]

const PARTNERS = ['ABSA','KCB','Equity','Stanbic','I&M','NCBA','Jubilee','Britam']
const PARTNER_COLORS = ['#dc2626','#1e3a8a','#ea580c','#15803d','#2563eb','#1e3a8a','#b91c1c','#1d4ed8']

const TESTIMONIALS = [
  { text: '"You all were fabulous and on top of your game, dotting i\'s crossing t\'s."', name: 'SARAH M.', date: 'JUN 10, 2026' },
  { text: '"Smooth process — inquiry to closing in under 30 days. PrimeLend made buying my first home stress-free."', name: 'JAMES K.', date: 'JUN 10, 2026' },
  { text: '"All went well with our home purchase!! Thanks to the team at PrimeLend!"', name: 'PRIYA R.', date: 'JUN 10, 2026' },
  { text: '"I refinanced and saved KSh 40,000 a month. The entire application took me 20 minutes online."', name: 'DAVID O.', date: 'JUN 10, 2026' },
  { text: '"Speed and transparency — PrimeLend delivered on both. I\'ve now financed three properties through them."', name: 'AMINA W.', date: 'JUN 10, 2026' },
  { text: '"Kept us up to date with all information every step of the way. Highly recommend."', name: 'PETER N.', date: 'JUN 10, 2026' },
]

const STATS = [
  { val: 'KSh 24B+', lbl: 'Loans funded' },
  { val: '45k+',     lbl: 'Customers served' },
  { val: '4.9★',     lbl: 'Average rating' },
]

/* ══════════════════════════════════════
   STAR RATING (supports half star)
══════════════════════════════════════ */
function StarRating({ rating = 4.7 }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  const color = '#1e7ab8'
  const size = 32
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
      {Array(full).fill(0).map((_, i) => (
        <svg key={`f${i}`} width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
      {half && (
        <svg width={size} height={size} viewBox="0 0 24 24">
          <defs>
            <linearGradient id="half">
              <stop offset="50%" stopColor={color}/>
              <stop offset="50%" stopColor="#d1d5db"/>
            </linearGradient>
          </defs>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" fill="url(#half)"/>
        </svg>
      )}
      {Array(empty).fill(0).map((_, i) => (
        <svg key={`e${i}`} width={size} height={size} viewBox="0 0 24 24" fill="#d1d5db">
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>
        </svg>
      ))}
    </div>
  )
}

/* ══════════════════════════════════════
   TESTIMONIAL CAROUSEL
══════════════════════════════════════ */
function TestimonialCarousel() {
  const [page, setPage] = useState(0)
  const perPage = 3
  const total = Math.ceil(TESTIMONIALS.length / perPage)
  const visible = TESTIMONIALS.slice(page * perPage, page * perPage + perPage)

  return (
    <section style={{ background: '#e8eef4', padding: 'clamp(48px,6vw,80px) 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px' }}>

        {/* Heading */}
        <h2 style={{ fontSize: 'clamp(24px,3.5vw,38px)', fontWeight: 800, color: '#1c1c1c', textAlign: 'center', marginBottom: 10, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
          Read why people love PrimeLend
        </h2>
        <p style={{ fontSize: 16, color: '#4b5563', textAlign: 'center', marginBottom: 16, fontWeight: 400 }}>
          Rated <strong>4.7 out of 5</strong> stars by our customers
        </p>

        {/* Stars */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          <StarRating rating={4.7} />
        </div>

        {/* Cards row + arrows */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Left arrow */}
          <button
            onClick={() => setPage(p => Math.max(0, p - 1))}
            disabled={page === 0}
            style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'none', cursor: page === 0 ? 'not-allowed' : 'pointer', opacity: page === 0 ? 0.25 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <polyline points="15,4 7,12 15,20" stroke="#1c1c1c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          {/* Cards */}
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            {visible.map((t, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 16, padding: '28px 24px 24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 220, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <p style={{ fontSize: 15, color: '#1c1c1c', lineHeight: 1.7, margin: 0, flex: 1, fontWeight: 400 }}>
                  {t.text}
                </p>
                <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#1c1c1c', letterSpacing: '0.04em' }}>{t.name}</span>
                  <span style={{ fontSize: 13, color: '#9ca3af', fontWeight: 400 }}>{t.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => setPage(p => Math.min(total - 1, p + 1))}
            disabled={page === total - 1}
            style={{ flexShrink: 0, width: 44, height: 44, borderRadius: '50%', border: 'none', background: 'none', cursor: page === total - 1 ? 'not-allowed' : 'pointer', opacity: page === total - 1 ? 0.25 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'opacity 0.2s' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <polyline points="9,4 17,12 9,20" stroke="#1c1c1c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Dot indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 28 }}>
          {Array(total).fill(0).map((_, i) => (
            <button key={i} onClick={() => setPage(i)} style={{ width: i === page ? 24 : 8, height: 8, borderRadius: 99, background: i === page ? '#1e7ab8' : '#d1d5db', border: 'none', cursor: 'pointer', transition: 'all 0.25s', padding: 0 }} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════
   AI TYPEWRITER
══════════════════════════════════════ */
function AITypewriter() {
  const [text, setText] = useState('')
  const msgIdx = useRef(0)
  const charIdx = useRef(0)

  useEffect(() => {
    let timeout
    const type = () => {
      const msg = AI_MESSAGES[msgIdx.current]
      if (charIdx.current < msg.length) {
        setText(msg.slice(0, charIdx.current + 1))
        charIdx.current++
        timeout = setTimeout(type, 38)
      } else {
        timeout = setTimeout(() => {
          msgIdx.current = (msgIdx.current + 1) % AI_MESSAGES.length
          charIdx.current = 0
          type()
        }, 2600)
      }
    }
    timeout = setTimeout(type, 600)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <span>
      {text}
      <span style={{ color: '#10b981', fontWeight: 300 }}>|</span>
    </span>
  )
}

/* ══════════════════════════════════════
   SERVICE CARD
══════════════════════════════════════ */
function ServiceCard({ service, onNavigate }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={() => onNavigate(service.action)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ background: 'white', border: `1.5px solid ${hovered ? '#1a6e42' : '#e5e7eb'}`, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', transition: 'all 0.2s', transform: hovered ? 'translateY(-4px)' : 'translateY(0)', boxShadow: hovered ? '0 12px 32px rgba(26,110,66,0.12)' : '0 2px 8px rgba(0,0,0,0.04)' }}
    >
      <div style={{ height: 160, overflow: 'hidden', background: '#d1fae5', position: 'relative' }}>
        <img src={service.img} alt={service.title} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s', transform: hovered ? 'scale(1.06)' : 'scale(1)' }}/>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 60%)' }}/>
      </div>
      <div style={{ padding: '18px 20px 20px' }}>
        <div style={{ fontSize: 20, marginBottom: 8 }}>{service.icon}</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', marginBottom: 6 }}>{service.title}</div>
        <div style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.6 }}>{service.desc}</div>
        <div style={{ fontSize: 13, color: '#1a6e42', marginTop: 12, fontWeight: 600 }}>Learn more →</div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════
   MAIN HOME PAGE
══════════════════════════════════════ */
export default function HomePage({ onNavigate }) {
  return (
    <div style={{ fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>

      {/* ══ HERO ══ */}
      <section style={{ background: 'linear-gradient(160deg, #0a3828 0%, #0f5235 60%, #1a6e42 100%)', padding: 'clamp(40px,6vw,80px) 24px clamp(48px,7vw,88px)', textAlign: 'center' }}>
        <p style={{ color: '#6ee7b7', fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 14 }}>
          Kenya's #1 Digital Mortgage Platform
        </p>
        <h1 style={{ fontSize: 'clamp(32px,5vw,56px)', fontWeight: 800, color: 'white', marginBottom: 14, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: 700, margin: '0 auto 14px' }}>
          Ask <span style={{ color: '#6ee7b7' }}>Betsy</span> AI
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(14px,2vw,16px)', marginBottom: 36, maxWidth: 480, margin: '0 auto 36px', lineHeight: 1.7 }}>
          The industry's first AI mortgage advisor — get answers in seconds, apply in minutes.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(20px,4vw,48px)', marginBottom: 36, flexWrap: 'wrap' }}>
          {STATS.map(({ val, lbl }) => (
            <div key={lbl} style={{ textAlign: 'center' }}>
              <div style={{ color: 'white', fontSize: 'clamp(20px,3vw,28px)', fontWeight: 800, letterSpacing: '-0.02em' }}>{val}</div>
              <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: 3, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{lbl}</div>
            </div>
          ))}
        </div>
        <div style={{ background: 'white', borderRadius: 20, maxWidth: 540, margin: '0 auto', padding: 'clamp(18px,3vw,26px)', boxShadow: '0 40px 80px rgba(0,0,0,0.3)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg,#1a6e42,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18 }}>🏠</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: '#0f172a' }}>Betsy</div>
              <div style={{ fontSize: 11, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>AI Mortgage Advisor</div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', display: 'inline-block' }}/>
              <span style={{ fontSize: 11, color: '#10b981', fontWeight: 600 }}>Online</span>
            </div>
          </div>
          <div style={{ fontSize: 14, color: '#374151', minHeight: 44, lineHeight: 1.75, textAlign: 'left', padding: '12px 14px', background: '#f8fafc', borderRadius: 10, marginBottom: 14 }}>
            <AITypewriter />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {[['→ Start my pre-approval','form-buy'],['↓ Lower my rate','form-refinance'],['⏱ Check my rates','rates']].map(([label, action]) => (
              <button key={label} onClick={() => onNavigate(action)}
                style={{ fontSize: 13, fontWeight: 500, color: '#374151', background: '#f3f4f6', border: '1.5px solid #e5e7eb', borderRadius: 20, padding: '8px 14px', cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'inherit' }}
                onMouseEnter={e => { e.currentTarget.style.background='#f0fdf4'; e.currentTarget.style.color='#1a6e42'; e.currentTarget.style.borderColor='#1a6e42' }}
                onMouseLeave={e => { e.currentTarget.style.background='#f3f4f6'; e.currentTarget.style.color='#374151'; e.currentTarget.style.borderColor='#e5e7eb' }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TRUST BAR ══ */}
      <div style={{ background: 'white', borderBottom: '1px solid #f3f4f6', padding: '14px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', justifyContent: 'center', gap: 'clamp(16px,4vw,48px)', flexWrap: 'wrap' }}>
          {[['✓','No hidden fees'],['⚡','Decisions in minutes'],['🏅','Licensed nationwide'],['🔒','Bank-grade security']].map(([icon, label]) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#4b5563', fontSize: 13, fontWeight: 500 }}>
              <span style={{ color: '#1a6e42', fontSize: 15 }}>{icon}</span>{label}
            </div>
          ))}
        </div>
      </div>

      {/* ══ SERVICES ══ */}
      <section style={{ background: '#f8fafc', padding: 'clamp(40px,6vw,72px) 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: '#1a6e42', letterSpacing: '0.12em', textTransform: 'uppercase', textAlign: 'center', marginBottom: 10 }}>Our Services</p>
          <h2 style={{ fontSize: 'clamp(24px,3.5vw,36px)', fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: 10, letterSpacing: '-0.025em', lineHeight: 1.2 }}>
            Everything you need for homeownership
          </h2>
          <p style={{ fontSize: 15, color: '#6b7280', textAlign: 'center', marginBottom: 36, lineHeight: 1.7, maxWidth: 560, margin: '0 auto 36px' }}>
            PrimeLend is a family of services built to help you buy, finance, protect, and grow your real estate investment in Kenya.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {SERVICES.map(s => <ServiceCard key={s.title} service={s} onNavigate={onNavigate} />)}
          </div>
        </div>
      </section>

      {/* ══ HOW IT WORKS ══ */}
      <section style={{ background: 'white', padding: 'clamp(40px,6vw,72px) 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(22px,3vw,34px)', fontWeight: 800, color: '#0f172a', textAlign: 'center', marginBottom: 10, letterSpacing: '-0.025em' }}>
            Get approved in 3 simple steps
          </h2>
          <p style={{ fontSize: 15, color: '#6b7280', textAlign: 'center', marginBottom: 44, lineHeight: 1.7 }}>No paperwork, no branch visits. Everything online.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 28 }}>
            {[
              { step: '01', title: 'Fill out the form',  desc: 'Answer a few quick questions about your home goals. Takes under 3 minutes.' },
              { step: '02', title: 'Get pre-approved',   desc: 'We match you with the best rate from our network of 8+ partner banks instantly.' },
              { step: '03', title: 'Close your home',    desc: 'A dedicated advisor guides you from offer to closing — fully digital.' },
            ].map(({ step, title, desc }) => (
              <div key={step} style={{ textAlign: 'center', padding: '28px 20px', borderRadius: 16, border: '1.5px solid #e5e7eb', background: '#f8fafc' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f0fdf4', border: '2px solid #1a6e42', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 14, fontWeight: 800, color: '#1a6e42' }}>{step}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>{title}</div>
                <div style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.7 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PARTNERS ══ */}
      <section style={{ background: '#f8fafc', padding: 'clamp(32px,5vw,56px) 0', overflow: 'hidden' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', padding: '0 24px 28px' }}>
          <h2 style={{ fontSize: 'clamp(20px,3vw,30px)', fontWeight: 800, color: '#0f172a', marginBottom: 6, letterSpacing: '-0.02em' }}>Our Partners</h2>
          <p style={{ fontSize: 14, color: '#6b7280', lineHeight: 1.6 }}>Working with Africa's leading financial institutions</p>
        </div>
        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div style={{ display: 'flex', gap: 14, animation: 'scroll 26s linear infinite', width: 'max-content' }}>
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div key={i} style={{ flexShrink: 0, width: 110, height: 52, border: '1.5px solid #e5e7eb', borderRadius: 12, background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: PARTNER_COLORS[i % PARTNER_COLORS.length], letterSpacing: '0.02em' }}>
                {name}
              </div>
            ))}
          </div>
          <style>{`@keyframes scroll { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }`}</style>
        </div>
      </section>

      {/* ══ TESTIMONIALS CAROUSEL ══ */}
      <TestimonialCarousel />

      {/* ══ RATES TEASER ══ */}
      <section style={{ background: 'white', padding: 'clamp(40px,5vw,64px) 24px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(22px,3vw,34px)', fontWeight: 800, color: '#0f172a', marginBottom: 10, letterSpacing: '-0.025em' }}>Today's mortgage rates</h2>
          <p style={{ fontSize: 15, color: '#6b7280', marginBottom: 36, lineHeight: 1.7 }}>Competitive rates from Kenya's top lenders. All in KSh.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 14, marginBottom: 32 }}>
            {[{ type: '30-yr Fixed', rate: '13.5%' },{ type: '15-yr Fixed', rate: '12.8%' },{ type: 'Variable', rate: '11.9%' }].map(({ type, rate }) => (
              <div key={type} style={{ border: '1.5px solid #e5e7eb', borderRadius: 14, padding: '22px 16px', background: '#f8fafc' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#1a6e42', letterSpacing: '-0.02em' }}>{rate}</div>
                <div style={{ fontSize: 13, color: '#6b7280', marginTop: 4, fontWeight: 500 }}>{type}</div>
              </div>
            ))}
          </div>
          <button onClick={() => onNavigate('rates')}
            style={{ fontSize: 15, fontWeight: 600, color: '#1a6e42', background: 'none', border: '2px solid #1a6e42', borderRadius: 10, padding: '12px 28px', cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.15s' }}
            onMouseEnter={e => { e.currentTarget.style.background='#1a6e42'; e.currentTarget.style.color='white' }}
            onMouseLeave={e => { e.currentTarget.style.background='none'; e.currentTarget.style.color='#1a6e42' }}>
            See all rates
          </button>
        </div>
      </section>

      {/* ══ CTA BANNER ══ */}
      <section style={{ background: '#1a6e42', padding: 'clamp(48px,6vw,80px) 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(24px,4vw,42px)', fontWeight: 800, color: 'white', marginBottom: 14, letterSpacing: '-0.03em', lineHeight: 1.1, maxWidth: 600, margin: '0 auto 14px' }}>
          Ready to find your dream home in Kenya?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, marginBottom: 32, lineHeight: 1.7, maxWidth: 460, margin: '0 auto 32px' }}>
          Get pre-approved in minutes. No impact to your credit score. All amounts in KSh.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
          <button onClick={() => onNavigate('form-buy')}
            style={{ background: 'white', color: '#1a6e42', fontWeight: 700, fontSize: 16, padding: '14px 32px', borderRadius: 12, cursor: 'pointer', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.15)', transition: 'all 0.2s', fontFamily: 'inherit' }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 28px rgba(0,0,0,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 20px rgba(0,0,0,0.15)' }}>
            Start my pre-approval →
          </button>
          <button onClick={() => onNavigate('form-refinance')}
            style={{ border: '2px solid rgba(255,255,255,0.6)', color: 'white', fontSize: 16, fontWeight: 600, padding: '14px 32px', borderRadius: 12, cursor: 'pointer', background: 'transparent', transition: 'all 0.2s', fontFamily: 'inherit' }}
            onMouseEnter={e => { e.currentTarget.style.background='rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor='white' }}
            onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='rgba(255,255,255,0.6)' }}>
            Refinance my home
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}