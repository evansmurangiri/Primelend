import React from 'react'

/* ════════════════════════════════════
   ICONS — all functions, not stored JSX
   This is what makes them render correctly
════════════════════════════════════ */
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

function IcoPhone() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1c1c1c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.68 1.5h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L7.91 9.06a16 16 0 0 0 6.03 6.03l1.92-1.92a2 2 0 0 1 2.1-.45c.9.35 1.85.58 2.81.71A2 2 0 0 1 22 16.92z"/>
      <polyline points="15 2 20 2 20 7"/>
      <line x1="14" y1="8" x2="20" y2="2"/>
    </svg>
  )
}

function IcoArrowLeft() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <polyline points="9,2 4,7 9,12" stroke="#6b7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IcoCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <polyline points="3,9 7,13 15,5" stroke="#1a6e42" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IcoChevronRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <polyline points="5,2 10,7 5,12" stroke="#d1d5db" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IcoCircleCheck() {
  return (
    <svg width="38" height="38" viewBox="0 0 38 38" fill="none">
      <circle cx="19" cy="19" r="17" stroke="#1a6e42" strokeWidth="1.8" fill="none"/>
      <polyline points="11,19 16,24 27,13" stroke="#1a6e42" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ════════════════════════════════════
   PROGRESS BAR
════════════════════════════════════ */
export function ProgressBar({ step, total }) {
  const pct = Math.round((step / total) * 100)
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ height: 3, background: '#e5e7eb', borderRadius: 99, overflow: 'hidden', marginBottom: 6 }}>
        <div style={{ height: '100%', background: '#1a6e42', width: pct + '%', borderRadius: 99, transition: 'width 0.4s ease' }} />
      </div>
      <div style={{ fontSize: 11, color: '#9ca3af', fontWeight: 500 }}>{pct}% complete</div>
    </div>
  )
}

/* ════════════════════════════════════
   BACK BUTTON
════════════════════════════════════ */
export function BackBtn({ onClick }) {
  return (
    <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#6b7280', fontSize: 13, fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer', marginBottom: 20, padding: 0, fontFamily: 'inherit' }}>
      <IcoArrowLeft /> Back
    </button>
  )
}

/* ════════════════════════════════════
   FORM HEADING
════════════════════════════════════ */
export function FormHeading({ children }) {
  return (
    <h2 style={{ fontSize: 28, fontWeight: 700, color: '#1c1c1c', textAlign: 'center', margin: '0 0 10px', lineHeight: 1.25, letterSpacing: '-0.025em', fontFamily: 'inherit' }}>
      {children}
    </h2>
  )
}

/* ════════════════════════════════════
   FORM SUB TEXT
════════════════════════════════════ */
export function FormSub({ children }) {
  return (
    <p style={{ fontSize: 14, color: '#6b7280', textAlign: 'center', margin: '0 0 28px', lineHeight: 1.6, fontFamily: 'inherit' }}>
      {children}
    </p>
  )
}

/* ════════════════════════════════════
   OPTION CARD
════════════════════════════════════ */
export function OptionCard({ icon, label, sub, selected, onClick }) {
  const [hovered, setHovered] = React.useState(false)
  const active = selected || hovered
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        padding: '20px 26px',
        borderRadius: 10,
        border: active ? '2.5px solid #1a6e42' : '1.5px solid #c9c9c1',
        boxShadow: active ? '0 0 0 1.5px #1a6e42' : 'none',
        background: '#ffffff',
        cursor: 'pointer',
        marginBottom: 14,
        textAlign: 'left',
        outline: 'none',
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        boxSizing: 'border-box',
        transition: 'border 0.15s, box-shadow 0.15s',
      }}
    >
      <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: 36, height: 36 }}>
        <span style={{ display: 'flex', filter: active ? 'drop-shadow(0 0 1.5px #1a6e42) brightness(0.85)' : 'none', transition: 'filter 0.15s' }}>
          {icon}
        </span>
      </span>
      <span>
        <span style={{ display: 'block', fontSize: 16, fontWeight: active ? 700 : 500, color: active ? '#1a6e42' : '#1c1c1c', letterSpacing: '-0.01em', lineHeight: 1.4, transition: 'color 0.15s' }}>
          {label}
        </span>
        {sub && (
          <span style={{ display: 'block', fontSize: 12, color: active ? '#4a9e6e' : '#9ca3af', marginTop: 3 }}>
            {sub}
          </span>
        )}
      </span>
    </button>
  )
}

/* ════════════════════════════════════
   CREDIT ROW
════════════════════════════════════ */
export function CreditRow({ label, sub, selected, onClick }) {
  const [hovered, setHovered] = React.useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '18px 22px',
        borderRadius: 10,
        border: selected ? '2.5px solid #1a6e42' : hovered ? '2.5px solid #1a6e42' : '1.5px solid #c9c9c1',
        boxShadow: (selected || hovered) ? '0 0 0 1.5px #1a6e42' : 'none',
        background: '#ffffff',
        cursor: 'pointer',
        marginBottom: 12,
        textAlign: 'left',
        outline: 'none',
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        boxSizing: 'border-box',
        transition: 'border-color 0.15s',
      }}
    >
      <div>
        <div style={{ fontSize: 15, fontWeight: 700, color: selected ? '#1a6e42' : '#1c1c1c' }}>{label}</div>
        <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{sub}</div>
      </div>
      {selected ? <IcoCheck /> : <IcoChevronRight />}
    </button>
  )
}

/* ════════════════════════════════════
   TEXT INPUT
════════════════════════════════════ */
export function FormInput({ placeholder, value, onChange, type = 'text', prefix }) {
  return (
    <div style={{ position: 'relative', marginBottom: 12 }}>
      {prefix && (
        <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', fontWeight: 500, fontSize: 15, pointerEvents: 'none' }}>
          {prefix}
        </span>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        onFocus={e => { e.target.style.borderColor = '#1a6e42'; e.target.style.boxShadow = '0 0 0 3px rgba(26,110,66,0.1)' }}
        onBlur={e => { e.target.style.borderColor = '#c9c9c1'; e.target.style.boxShadow = 'none' }}
        style={{
          width: '100%',
          border: '1.5px solid #c9c9c1',
          borderRadius: 10,
          padding: prefix ? '15px 16px 15px 52px' : '15px 16px',
          fontSize: 15,
          outline: 'none',
          color: '#1c1c1c',
          background: '#ffffff',
          fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
          transition: 'border-color 0.2s, box-shadow 0.2s',
          boxSizing: 'border-box',
        }}
      />
    </div>
  )
}

/* ════════════════════════════════════
   PRIMARY BUTTON
════════════════════════════════════ */
export function NextBtn({ children, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        width: '100%',
        background: disabled ? '#e5e7eb' : '#1a6e42',
        color: disabled ? '#9ca3af' : '#ffffff',
        fontWeight: 600,
        fontSize: 15,
        padding: '15px 0',
        borderRadius: 10,
        cursor: disabled ? 'not-allowed' : 'pointer',
        border: 'none',
        marginTop: 8,
        marginBottom: 8,
        fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif",
        letterSpacing: '-0.01em',
        transition: 'background 0.15s',
      }}
    >
      {children}
    </button>
  )
}

/* ════════════════════════════════════
   EQUITY PILL
════════════════════════════════════ */
export function EquityPill({ label, value }) {
  return (
    <div style={{ background: '#f0fdf4', border: '1px solid #a7f3d0', borderRadius: 10, padding: '13px 18px', fontSize: 14, color: '#065f46', marginBottom: 10, fontWeight: 500, fontFamily: 'inherit' }}>
      {label}: <strong>${Number(value).toLocaleString()}</strong>
    </div>
  )
}

/* ════════════════════════════════════
   SUCCESS SCREEN
════════════════════════════════════ */
export function SuccessScreen({ title, message, extra, onHome }) {
  return (
    <div style={{ textAlign: 'center', padding: '36px 0' }}>
      <div style={{ width: 68, height: 68, background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>
        <IcoCircleCheck />
      </div>
      <h2 style={{ fontSize: 26, fontWeight: 700, color: '#1c1c1c', marginBottom: 10, fontFamily: 'inherit', letterSpacing: '-0.02em' }}>
        {title}
      </h2>
      <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24, lineHeight: 1.7, fontFamily: 'inherit' }}>{message}</p>
      {extra}
      <NextBtn onClick={onHome}>Return to home</NextBtn>
    </div>
  )
}

/* ════════════════════════════════════
   FORM PAGE WRAPPER
════════════════════════════════════ */
export function FormPageWrapper({ children }) {
  return (
    <div style={{ background: '#f0efea', minHeight: '100vh', fontFamily: "'Inter','Helvetica Neue',Arial,sans-serif" }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '22px 40px 0', marginBottom: 48 }}>
        <IcoPhone />
      </div>
      <div style={{ maxWidth: 660, margin: '0 auto', padding: '0 20px' }}>
        {children}
      </div>
    </div>
  )
}

/* ════════════════════════════════════
   DATA CONSTANTS
════════════════════════════════════ */
export const CREDIT_OPTIONS = [
  { value: 'excellent', label: 'Excellent (720+)', sub: 'Best rates available' },
  { value: 'good',      label: 'Good (680–719)',   sub: 'Competitive rates' },
  { value: 'fair',      label: 'Fair (620–679)',   sub: 'Options available' },
  { value: 'poor',      label: 'Below 620',        sub: "Let's explore your options" },
]

/* Icons exposed as components for HOME_STAGE_OPTIONS */
export const HOME_STAGE_OPTIONS = [
  { value: 'signed',      Icon: IcoSignedDoc,   label: 'Signed a purchase agreement' },
  { value: 'offers',      Icon: IcoHouseDoc,    label: 'Making offers' },
  { value: 'openHouse',   Icon: IcoHouseOpen,   label: 'Going to open houses' },
  { value: 'researching', Icon: IcoHouseSearch, label: 'Just researching' },
]
