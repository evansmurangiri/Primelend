import { useState, useRef, useEffect } from 'react'
import styles from './Navbar.module.css'

const NAV_ITEMS = [
  {
    label: 'Buy',
    items: [
      { label: 'Apply now',                action: 'form-buy' },
      { label: 'Purchase rates',           action: 'rates' },
      { label: 'Affordability calculator', action: 'form-buy' },
      { label: 'Mortgage calculator',      action: 'form-buy' },
      { label: 'Rent vs buy calculator',   action: 'form-buy' },
      { label: 'Find an agent',            action: 'form-buy' },
      { label: 'VA loans',                 action: 'form-buy' },
    ],
  },
  {
    label: 'Refinance',
    items: [
      { label: 'Apply now',                     action: 'form-refinance' },
      { label: 'Refinance rates',               action: 'rates' },
      { label: 'Cash-out refinance calculator', action: 'form-refinance' },
      { label: 'Learning Center',               action: 'form-refinance' },
    ],
  },
  {
    label: 'Home Equity',
    items: [
      { label: 'Apply now',                    action: 'form-equity' },
      { label: 'Calculate your Cash',          action: 'form-equity' },
      { label: 'HELOC vs. Cash-out Refinance', action: 'form-equity' },
      { label: 'Learning Center',              action: 'form-equity' },
    ],
  },
  {
    label: 'Rates',
    items: [
      { label: 'Purchase mortgage rates',  action: 'rates' },
      { label: 'Refinance rates',          action: 'rates' },
      { label: 'Refinance cash-out rates', action: 'rates' },
      { label: 'HELOC rates',              action: 'rates' },
      { label: 'Purchase VA rates',        action: 'rates' },
    ],
  },
  {
    label: 'PrimeLend+',
    items: [
      { label: 'Get Insurance',         action: 'home' },
      { label: 'Title and Closing',     action: 'home' },
      { label: 'Better Attorney Match', action: 'home' },
      { label: 'Learning Center',       action: 'home' },
      { label: 'Better Agent Match',    action: 'home' },
    ],
  },
]

function ArrowSVG() {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
      <path d="M0 6H14M14 6L9 1M14 6L9 11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function PhoneSVG({ size = 16, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3-8.59A2 2 0 0 1 3.68 1.5h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.71 2.81a2 2 0 0 1-.45 2.11L7.91 9.06a16 16 0 0 0 6.03 6.03l1.92-1.92a2 2 0 0 1 2.1-.45c.9.35 1.85.58 2.81.71A2 2 0 0 1 22 16.92z"/>
    </svg>
  )
}

function UserSVG({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  )
}

/* ── Chevron SVG for mobile drawer items ── */
function ChevronDown({ open }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
      <polyline points="2,4 7,10 12,4" stroke="#1c1c1c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

/* ── Desktop dropdown ── */
function NavDropdown({ nav, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const ref = useRef(null)
  const closeTimer = useRef(null)

  const handleMouseEnter = () => { clearTimeout(closeTimer.current); setIsOpen(true) }
  const handleMouseLeave = () => { closeTimer.current = setTimeout(() => setIsOpen(false), 150) }

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleOutside)
    return () => { document.removeEventListener('mousedown', handleOutside); clearTimeout(closeTimer.current) }
  }, [])

  return (
    <div ref={ref} className={styles.navItem} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <button className={`${styles.navBtn} ${isOpen ? styles.open : ''}`} onClick={() => setIsOpen(o => !o)}>
        {nav.label}
      </button>
      {isOpen && (
        <div className={styles.dropdown}>
          {nav.items.map(item => (
            <button key={item.label} className={styles.ddItem}
              onMouseDown={e => { e.preventDefault(); e.stopPropagation(); setIsOpen(false); onNavigate(item.action) }}>
              <span>{item.label}</span>
              <span className={styles.ddArrow}><ArrowSVG /></span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Mobile drawer accordion item ── */
function MobileAccordion({ nav, onNavigate, onClose }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className={styles.drawerSection}>
      <button className={styles.drawerSectionBtn} onClick={() => setIsOpen(!isOpen)}>
        <span>{nav.label}</span>
        <ChevronDown open={isOpen} />
      </button>
      {isOpen && (
        <div className={styles.drawerSectionItems}>
          {nav.items.map(item => (
            <button key={item.label} className={styles.drawerItem}
              onClick={() => { setIsOpen(false); onNavigate(item.action); onClose() }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const isFormPage = ['form-buy', 'form-refinance', 'form-equity'].includes(currentPage)
  if (isFormPage) {
    return (
      <nav className={styles.navForm}>
        <div className={styles.navFormInner}>
          <button className={styles.navFormLogo} onClick={() => onNavigate('home')}>PrimeLend</button>
          <a href="tel:+18005551234" className={styles.navFormPhone}>
            <PhoneSVG size={18} />
          </a>
        </div>
      </nav>
    )
  }

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.navInner}>

          {/* Logo — left */}
          <button className={styles.navLogo} onClick={() => onNavigate('home')}>
            PrimeLend
          </button>

          {/* Desktop nav links — center, hidden on mobile */}
          <div className={styles.navLinks}>
            {NAV_ITEMS.map(nav => (
              <NavDropdown key={nav.label} nav={nav} onNavigate={onNavigate} />
            ))}
          </div>

          {/* Desktop right — hidden on mobile */}
          <div className={styles.navRight}>
            <a href="tel:+18005551234" className={styles.navPhone}>
              <PhoneSVG size={15} />
            </a>
            <button className={styles.navSignin}>Sign in</button>
            <button className={styles.navCta} onClick={() => onNavigate('form-buy')}>Get started</button>
          </div>

          {/* Mobile right — phone circle + CTA + hamburger, hidden on desktop */}
          <div className={styles.mobileRight}>
            <a href="tel:+18005551234" className={styles.mobilePhone}>
              <PhoneSVG size={17} color="white" />
            </a>
            <button className={styles.mobileCta} onClick={() => onNavigate('form-buy')}>
              Get started
            </button>
            <button className={styles.mobileHamburger} onClick={() => setMobileOpen(o => !o)} aria-label="Menu">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <line x1="3" y1="7"  x2="23" y2="7"  stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                <line x1="3" y1="13" x2="23" y2="13" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
                <line x1="3" y1="19" x2="23" y2="19" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

        </div>
      </nav>

      {/* ── Mobile full-screen drawer — white overlay ── */}
      {mobileOpen && (
        <div className={styles.drawer}>
          {/* Drawer top bar */}
          <div className={styles.drawerTop}>
            <button className={styles.drawerLogo} onClick={() => { onNavigate('home'); setMobileOpen(false) }}>
              PrimeLend
            </button>
            <button className={styles.drawerClose} onClick={() => setMobileOpen(false)} aria-label="Close">
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <line x1="5" y1="5" x2="21" y2="21" stroke="#1c1c1c" strokeWidth="2.2" strokeLinecap="round"/>
                <line x1="21" y1="5" x2="5" y2="21" stroke="#1c1c1c" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Nav sections */}
          <div className={styles.drawerBody}>
            {NAV_ITEMS.map(nav => (
              <MobileAccordion key={nav.label} nav={nav} onNavigate={onNavigate} onClose={() => setMobileOpen(false)} />
            ))}
          </div>

          {/* Bottom actions */}
          <div className={styles.drawerFooter}>
            {/* Phone pill */}
            <a href="tel:+18005551234" className={styles.drawerPhonePill}>
              <PhoneSVG size={18} color="#1c1c1c" />
              <span>Call us anytime at <strong>1-800-555-1234</strong></span>
            </a>

            {/* Get started pill */}
            <button className={styles.drawerCta} onClick={() => { onNavigate('form-buy'); setMobileOpen(false) }}>
              <span className={styles.drawerCtaMain}>Get started</span>
              <span className={styles.drawerCtaSub}>3 min | No credit impact</span>
            </button>

            {/* Sign in pill */}
            <button className={styles.drawerSignin} onClick={() => setMobileOpen(false)}>
              Sign in <UserSVG size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
