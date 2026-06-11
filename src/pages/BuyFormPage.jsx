import { useState } from 'react'
import {
  ProgressBar, BackBtn, FormHeading, FormSub,
  OptionCard, CreditRow, FormInput, NextBtn,
  EquityPill, SuccessScreen, FormPageWrapper, CREDIT_OPTIONS,
} from '../components/FormComponents.jsx'

/* ══════════════════════════════════════════
   INLINE SVG ICONS
══════════════════════════════════════════ */
function IcoSignedDoc() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <rect x="6" y="2" width="16" height="21" rx="2" stroke="#1a6e42" strokeWidth="1.7"/>
      <line x1="10" y1="8"  x2="18" y2="8"  stroke="#1a6e42" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="10" y1="12" x2="18" y2="12" stroke="#1a6e42" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="10" y1="16" x2="15" y2="16" stroke="#1a6e42" strokeWidth="1.4" strokeLinecap="round"/>
      <path d="M18 18 L22 14 L26 18 L22 22 Z" stroke="#1a6e42" strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
      <line x1="22" y1="22" x2="20" y2="26" stroke="#1a6e42" strokeWidth="1.4" strokeLinecap="round"/>
      <line x1="20" y1="26" x2="18" y2="24" stroke="#1a6e42" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  )
}
function IcoHouseDoc() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <path d="M17 3 L3 14 H6 V30 H28 V14 H31 Z" stroke="#1a6e42" strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <rect x="12" y="17" width="10" height="9" rx="1" stroke="#1a6e42" strokeWidth="1.4" fill="none"/>
      <line x1="14" y1="20" x2="22" y2="20" stroke="#1a6e42" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="14" y1="23" x2="22" y2="23" stroke="#1a6e42" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}
function IcoHouseOpen() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <path d="M17 3 L3 14 H6 V30 H28 V14 H31 Z" stroke="#1a6e42" strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <rect x="7"  y="18" width="5" height="5" rx="0.5" stroke="#1a6e42" strokeWidth="1.3" fill="none"/>
      <rect x="14" y="20" width="6" height="10" rx="1"   stroke="#1a6e42" strokeWidth="1.3" fill="none"/>
      <rect x="22" y="18" width="5" height="5" rx="0.5" stroke="#1a6e42" strokeWidth="1.3" fill="none"/>
    </svg>
  )
}
function IcoHouseSearch() {
  return (
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none">
      <path d="M17 3 L3 14 H6 V30 H28 V14 H31 Z" stroke="#1a6e42" strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <circle cx="16" cy="20" r="5" stroke="#1a6e42" strokeWidth="1.5" fill="none"/>
      <line x1="20" y1="24" x2="24" y2="28" stroke="#1a6e42" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  )
}
/* Primary residence — house with mailbox */
function IcoHomeMailbox({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={c} strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <rect x="14" y="21" width="8" height="10" rx="1" stroke={c} strokeWidth="1.4" fill="none"/>
      {/* mailbox post */}
      <line x1="28" y1="20" x2="28" y2="31" stroke={c} strokeWidth="1.4" strokeLinecap="round"/>
      <rect x="24" y="16" width="8" height="6" rx="1.5" stroke={c} strokeWidth="1.3" fill="none"/>
      <line x1="28" y1="16" x2="28" y2="19" stroke={c} strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}
/* Second home — palm tree + house */
function IcoPalmHouse({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      {/* small house right */}
      <path d="M22 14 L14 20 H16 V29 H30 V20 H32 Z" stroke={c} strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <rect x="20" y="23" width="4" height="6" rx="0.5" stroke={c} strokeWidth="1.2" fill="none"/>
      {/* palm tree left */}
      <line x1="9" y1="30" x2="9" y2="18" stroke={c} strokeWidth="1.7" strokeLinecap="round"/>
      <path d="M9 20 C7 15 2 14 2 17 C4 16 7 17 9 20Z" stroke={c} strokeWidth="1.2" fill="none"/>
      <path d="M9 20 C11 15 16 14 16 17 C14 16 11 17 9 20Z" stroke={c} strokeWidth="1.2" fill="none"/>
      <path d="M9 24 C6 20 1 20 2 23 C4 21 7 22 9 24Z" stroke={c} strokeWidth="1.2" fill="none"/>
    </svg>
  )
}
/* Investment — house with chart arrow */
function IcoHouseChart({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={c} strokeWidth="1.7" strokeLinejoin="round" fill="none"/>
      <polyline points="10,26 15,20 19,23 26,16" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <polyline points="22,16 26,16 26,20" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}
/* Single family home */
function IcoSingleFamily({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <path d="M18 4 L5 15 H8 V31 H28 V15 H31 Z" stroke={c} strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
      <rect x="14" y="21" width="8" height="10" rx="1" stroke={c} strokeWidth="1.4" fill="none"/>
      <path d="M12 15 L18 9 L24 15" stroke={c} strokeWidth="1.4" strokeLinejoin="round" fill="none"/>
    </svg>
  )
}
/* Condo / apartment building */
function IcoCondo({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="8" y="8" width="20" height="24" rx="1" stroke={c} strokeWidth="1.7" fill="none"/>
      <line x1="8" y1="14" x2="28" y2="14" stroke={c} strokeWidth="1.2"/>
      <line x1="8" y1="20" x2="28" y2="20" stroke={c} strokeWidth="1.2"/>
      <line x1="8" y1="26" x2="28" y2="26" stroke={c} strokeWidth="1.2"/>
      <line x1="18" y1="8" x2="18" y2="32" stroke={c} strokeWidth="1.2"/>
      <rect x="12" y="10" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="21" y="10" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="12" y="16" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="21" y="16" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="12" y="22" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="21" y="22" width="3" height="3" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
    </svg>
  )
}
/* Co-op — similar to condo with slight diff */
function IcoCoOp({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="6" y="10" width="24" height="22" rx="1" stroke={c} strokeWidth="1.7" fill="none"/>
      <path d="M6 10 L18 4 L30 10" stroke={c} strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <line x1="6" y1="17" x2="30" y2="17" stroke={c} strokeWidth="1.2"/>
      <line x1="6" y1="24" x2="30" y2="24" stroke={c} strokeWidth="1.2"/>
      <line x1="18" y1="10" x2="18" y2="32" stroke={c} strokeWidth="1.2"/>
      <rect x="10" y="12" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="22" y="12" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="10" y="19" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="22" y="19" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
    </svg>
  )
}
/* Multi-unit building */
function IcoMultiUnit({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="5" y="8" width="26" height="24" rx="1" stroke={c} strokeWidth="1.7" fill="none"/>
      <line x1="5" y1="15" x2="31" y2="15" stroke={c} strokeWidth="1.2"/>
      <line x1="5" y1="22" x2="31" y2="22" stroke={c} strokeWidth="1.2"/>
      <line x1="14" y1="8" x2="14" y2="32" stroke={c} strokeWidth="1.2"/>
      <line x1="23" y1="8" x2="23" y2="32" stroke={c} strokeWidth="1.2"/>
      <rect x="7"  y="10" width="5" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="16" y="10" width="5" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="25" y="10" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="7"  y="17" width="5" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="16" y="17" width="5" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
      <rect x="25" y="17" width="4" height="4" rx="0.3" stroke={c} strokeWidth="1" fill="none"/>
    </svg>
  )
}
/* Mobile home */
function IcoMobileHome({ white }) {
  const c = white ? '#fff' : '#1a6e42'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect x="4" y="14" width="28" height="14" rx="2" stroke={c} strokeWidth="1.7" fill="none"/>
      <path d="M4 14 L10 8 H30 L32 14" stroke={c} strokeWidth="1.5" strokeLinejoin="round" fill="none"/>
      <rect x="8"  y="18" width="5" height="5" rx="0.5" stroke={c} strokeWidth="1.3" fill="none"/>
      <rect x="16" y="18" width="5" height="5" rx="0.5" stroke={c} strokeWidth="1.3" fill="none"/>
      <circle cx="11" cy="30" r="2" stroke={c} strokeWidth="1.4" fill="none"/>
      <circle cx="25" cy="30" r="2" stroke={c} strokeWidth="1.4" fill="none"/>
    </svg>
  )
}

/* ══════════════════════════════════════════
   SOLID OPTION CARD
   Used when a card should have a SOLID
   green background when selected (like s4)
   and outlined/hover border otherwise
══════════════════════════════════════════ */
function SolidOptionCard({ icon, label, selected, onClick }) {
  const [hovered, setHovered] = useState(false)
  const bg = selected ? '#1a6e42' : '#ffffff'
  const border = selected ? '2px solid #1a6e42' : hovered ? '1.5px solid #1a6e42' : '1.5px solid #c9c9c1'
  const color = selected ? '#ffffff' : '#1c1c1c'
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 20,
        padding: '20px 26px', borderRadius: 10, border, background: bg,
        cursor: 'pointer', marginBottom: 14, textAlign: 'left', outline: 'none',
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        boxSizing: 'border-box', transition: 'all 0.15s',
      }}
    >
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36 }}>
        {/* clone icon with white color when selected */}
        {icon(selected)}
      </span>
      <span style={{ fontSize: 16, fontWeight: selected ? 700 : 600, color, letterSpacing: '-0.01em', lineHeight: 1.4, transition: 'color 0.15s' }}>
        {label}
      </span>
    </button>
  )
}

/* ══════════════════════════════════════════
   PLAIN YES/NO CARD (no icon, centred text)
══════════════════════════════════════════ */
function SimpleCard({ label, selected, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '22px 26px', borderRadius: 10,
        border: selected ? '2.5px solid #1a6e42' : hovered ? '2.5px solid #1a6e42' : '1.5px solid #c9c9c1',
        boxShadow: (selected || hovered) ? '0 0 0 1.5px #1a6e42' : 'none',
        background: '#ffffff', cursor: 'pointer', marginBottom: 14,
        outline: 'none', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        boxSizing: 'border-box', transition: 'border-color 0.15s',
      }}
    >
      <span style={{ fontSize: 17, fontWeight: 700, color: selected ? '#1a6e42' : '#1c1c1c' }}>{label}</span>
    </button>
  )
}

/* ══════════════════════════════════════════
   REVIEW BLOCK (shown below address step)
══════════════════════════════════════════ */
function ReviewBlock() {
  return (
    <div style={{ marginTop: 48, padding: '0 4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
        {/* Avatar placeholder */}
        <div style={{
          width: 56, height: 56, borderRadius: '50%', background: '#d1fae5',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, flexShrink: 0,
        }}>
          👤
        </div>
        <div>
          {/* Stars */}
          <div style={{ display: 'flex', gap: 3, marginBottom: 4 }}>
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="#f59e0b">
                <polygon points="9,1 11.5,6.5 18,7.2 13.5,11.5 14.9,18 9,14.8 3.1,18 4.5,11.5 0,7.2 6.5,6.5"/>
              </svg>
            ))}
          </div>
          <div style={{ fontSize: 13, color: '#6b7280', fontWeight: 500 }}>James, PrimeLend customer</div>
        </div>
      </div>
      <p style={{ fontSize: 14, color: '#4b5563', lineHeight: 1.7, fontStyle: 'italic' }}>
        "Everyone told us that buying a home would be the most stressful thing we'd do.
        PrimeLend made it 10x easier than we expected."
      </p>
    </div>
  )
}

/* ══════════════════════════════════════════
   SOCIAL PROOF BLURB (shown below some steps)
══════════════════════════════════════════ */
function SocialProof({ text }) {
  return (
    <p style={{ textAlign: 'center', fontSize: 13, color: '#6b7280', marginTop: 36, lineHeight: 1.6 }}>
      {text}
    </p>
  )
}

/* ══════════════════════════════════════════
   MAIN FORM
══════════════════════════════════════════ */
const INITIAL = {
  stage: null, address: '', use: null, homeType: null,
  ownedBefore: null, price: '', down: '',
  credit: null, fname: '', lname: '', email: '', phone: '',
}

export default function BuyFormPage({ onNavigate }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const TOTAL = 9

  const set = (key, val) => setData(d => ({ ...d, [key]: val }))
  const next = () => setStep(s => s + 1)
  const back = () => setStep(s => s - 1)

  const loanAmt = () => {
    const p = parseFloat(data.price.replace(/,/g, ''))
    const d = parseFloat(data.down.replace(/,/g, ''))
    return !isNaN(p) && !isNaN(d) && p - d > 0 ? p - d : null
  }

  if (submitted) {
    return (
      <FormPageWrapper>
        <SuccessScreen
          title="You're on your way!"
          message="A PrimeLend advisor will contact you within 24 hours to discuss your home purchase options."
          onHome={() => onNavigate('home')}
        />
      </FormPageWrapper>
    )
  }

  return (
    <FormPageWrapper>
      {step > 1 && <BackBtn onClick={back} />}
      <ProgressBar step={step} total={TOTAL} />

      {/* ── STEP 1: Home buying stage ── */}
      {step === 1 && (
        <>
          <FormHeading>Where are you in the home buying process?</FormHeading>
          <OptionCard icon={<IcoSignedDoc />} label="Signed a purchase agreement" sub="Ready to close on a property"    selected={data.stage === 'signed'}      onClick={() => { set('stage','signed');      next() }} />
          <OptionCard icon={<IcoHouseDoc />} label="Making offers"               sub="Actively searching for a home"   selected={data.stage === 'offers'}      onClick={() => { set('stage','offers');      next() }} />
          <OptionCard icon={<IcoHouseOpen />} label="Going to open houses"        sub="Early-stage property search"     selected={data.stage === 'openhouses'}  onClick={() => { set('stage','openhouses'); next() }} />
          <OptionCard icon={<IcoHouseSearch />} label="Just researching"          sub="Exploring your options"          selected={data.stage === 'researching'} onClick={() => { set('stage','researching');next() }} />
        </>
      )}

      {/* ── STEP 2: Address — with review block ── */}
      {step === 2 && (
        <>
          <FormHeading>Great! What is the address{'\n'}of the new property?</FormHeading>
          <div style={{ position: 'relative', marginBottom: 12 }}>
            <label style={{ position: 'absolute', top: 10, left: 16, fontSize: 11, color: '#9ca3af', fontWeight: 500, pointerEvents: 'none', letterSpacing: '0.02em' }}>
              Address
            </label>
            <input
              placeholder="Westlands, Nairobi"
              value={data.address}
              onChange={e => set('address', e.target.value)}
              onFocus={e => { e.target.style.borderColor = '#1a6e42'; e.target.style.boxShadow = '0 0 0 3px rgba(26,110,66,0.1)' }}
              onBlur={e => { e.target.style.borderColor = '#c9c9c1'; e.target.style.boxShadow = 'none' }}
              style={{
                width: '100%', border: '1.5px solid #1a6e42', borderRadius: 10,
                padding: '28px 16px 12px', fontSize: 15, outline: 'none',
                color: '#1c1c1c', background: '#ffffff',
                fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
                transition: 'border-color 0.2s, box-shadow 0.2s', boxSizing: 'border-box',
              }}
            />
          </div>
          <NextBtn onClick={next} disabled={data.address.trim().length < 3}>Next</NextBtn>
          <ReviewBlock />
        </>
      )}

      {/* ── STEP 3: Property use ── */}
      {step === 3 && (
        <>
          <FormHeading>How will you use this home?</FormHeading>
          <OptionCard icon={<IcoHomeMailbox />}  label="Primary residence"   selected={data.use === 'primary'}    onClick={() => { set('use','primary');    next() }} />
          <OptionCard icon={<IcoPalmHouse />}    label="Second home"         selected={data.use === 'second'}     onClick={() => { set('use','second');     next() }} />
          <OptionCard icon={<IcoHouseChart />}   label="Investment property" selected={data.use === 'investment'} onClick={() => { set('use','investment'); next() }} />
          <SocialProof text={<>Our fast, digital process has helped <strong>2,400+</strong> customers save time and money in <strong>Kenya</strong>. You're next!</>} />
        </>
      )}

      {/* ── STEP 4: Home type — SOLID selected card ── */}
      {step === 4 && (
        <>
          <FormHeading>What type of home?</FormHeading>
          <SolidOptionCard icon={w => <IcoSingleFamily  white={w} />} label="Single Family"  selected={data.homeType === 'single'}    onClick={() => { set('homeType','single');    next() }} />
          <SolidOptionCard icon={w => <IcoCondo         white={w} />} label="Condo"          selected={data.homeType === 'condo'}     onClick={() => { set('homeType','condo');     next() }} />
          <SolidOptionCard icon={w => <IcoCoOp          white={w} />} label="Co-op"          selected={data.homeType === 'coop'}      onClick={() => { set('homeType','coop');      next() }} />
          <SolidOptionCard icon={w => <IcoMultiUnit     white={w} />} label="2 to 4 units"   selected={data.homeType === 'multi'}     onClick={() => { set('homeType','multi');     next() }} />
          <SolidOptionCard icon={w => <IcoMobileHome    white={w} />} label="Mobile home"    selected={data.homeType === 'mobile'}    onClick={() => { set('homeType','mobile');    next() }} />
        </>
      )}

      {/* ── STEP 5: Owned property before ── */}
      {step === 5 && (
        <>
          <FormHeading>Have you owned any property{'\n'}in the last three years?</FormHeading>
          <FormSub>
            <a href="#" style={{ color: '#1a6e42', textDecoration: 'underline', fontSize: 14 }}>
              What is a first-time home buyer?
            </a>
          </FormSub>
          <SimpleCard label="Yes" selected={data.ownedBefore === 'yes'} onClick={() => { set('ownedBefore','yes'); next() }} />
          <SimpleCard label="No"  selected={data.ownedBefore === 'no'}  onClick={() => { set('ownedBefore','no');  next() }} />
          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#1c1c1c', letterSpacing: '-0.03em', marginBottom: 4 }}>Money</div>
            <div style={{ fontSize: 13, color: '#6b7280' }}>Best Mortgage Lender for Fast Closing Time</div>
          </div>
        </>
      )}

      {/* ── STEP 6: Purchase price (KES) ── */}
      {step === 6 && (
        <>
          <FormHeading>What is the estimated purchase price?</FormHeading>
          <FormSub>Enter your best estimate</FormSub>
          <FormInput prefix="KSh" placeholder="0" value={data.price} onChange={e => set('price', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.price}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 7: Down payment (KES) ── */}
      {step === 7 && (
        <>
          <FormHeading>How much is your down payment?</FormHeading>
          <FormSub>Typical down payments range from 10%–20%</FormSub>
          <FormInput prefix="KSh" placeholder="0" value={data.down} onChange={e => set('down', e.target.value.replace(/[^0-9,]/g, ''))} />
          {loanAmt() && (
            <div style={{ background: '#f0fdf4', border: '1px solid #a7f3d0', borderRadius: 10, padding: '13px 18px', fontSize: 14, color: '#065f46', marginBottom: 10, fontWeight: 500 }}>
              Estimated loan amount: <strong>KSh {Number(loanAmt()).toLocaleString()}</strong>
            </div>
          )}
          <NextBtn onClick={next} disabled={!data.down}>Next</NextBtn>
        </>
      )}

      {/* ── STEP 8: Credit score ── */}
      {step === 8 && (
        <>
          <FormHeading>What's your estimated credit score?</FormHeading>
          <FormSub>This won't affect your credit score</FormSub>
          {CREDIT_OPTIONS.map(o => (
            <CreditRow key={o.value} label={o.label} sub={o.sub} selected={data.credit === o.value}
              onClick={() => { set('credit', o.value); next() }} />
          ))}
        </>
      )}

      {/* ── STEP 9: Contact details ── */}
      {step === 9 && (
        <>
          <FormHeading>Almost done! Tell us how to reach you.</FormHeading>
          <FormSub>A PrimeLend advisor will be in touch within 24 hours</FormSub>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            <FormInput placeholder="First name" value={data.fname} onChange={e => set('fname', e.target.value)} />
            <FormInput placeholder="Last name"  value={data.lname} onChange={e => set('lname', e.target.value)} />
          </div>
          <FormInput type="email" placeholder="Email address" value={data.email} onChange={e => set('email', e.target.value)} />
          <FormInput type="tel"   placeholder="Phone number"  value={data.phone} onChange={e => set('phone', e.target.value)} />
          <NextBtn
            onClick={() => setSubmitted(true)}
            disabled={!data.fname || !data.lname || !data.email || !data.phone}
          >
            Get my pre-approval
          </NextBtn>
          <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
            By clicking, you agree to our{' '}
            <a href="#" style={{ color: '#1a6e42' }}>Privacy Policy</a>.
          </p>
        </>
      )}
    </FormPageWrapper>
  )
}
