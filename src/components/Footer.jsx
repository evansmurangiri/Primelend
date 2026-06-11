export default function Footer() {
  return (
    <footer style={{ background: '#0a3828', color: 'rgba(255,255,255,0.65)', padding: '40px 24px 20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 24, maxWidth: 1100, marginLeft: 'auto', marginRight: 'auto' }}>
        <div>
          <div style={{ color: 'white', fontWeight: 700, fontSize: 18, marginBottom: 10, fontFamily: "'DM Serif Display', serif" }}>PrimeLend</div>
          <p style={{ fontSize: 12, lineHeight: 1.7 }}>Your trusted partner for home financing. Simple, fast, and fully online.</p>
        </div>
        <div>
          <div style={{ color: 'white', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Resources</div>
          <ul style={{ listStyle: 'none' }}>
            {['Home affordability calculator','Mortgage calculator','Rent vs buy calculator','HELOC payment calculator','Buy a home','Sell a home'].map(item => (
              <li key={item} style={{ fontSize: 12, marginBottom: 8, cursor: 'pointer' }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <div style={{ color: 'white', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Company</div>
          <ul style={{ listStyle: 'none' }}>
            {['About Us','Careers','Media','Partner With Us','FAQs','Contact Us'].map(item => (
              <li key={item} style={{ fontSize: 12, marginBottom: 8, cursor: 'pointer' }}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <div style={{ color: 'white', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Contact</div>
          <ul style={{ listStyle: 'none', marginBottom: 16 }}>
            {['hello@primelend.com','1-800-555-1234'].map(item => (
              <li key={item} style={{ fontSize: 12, marginBottom: 8 }}>{item}</li>
            ))}
          </ul>
          <div style={{ color: 'white', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Legal</div>
          <ul style={{ listStyle: 'none' }}>
            {['Privacy Policy','Terms of Use','Disclosures'].map(item => (
              <li key={item} style={{ fontSize: 12, marginBottom: 8, cursor: 'pointer' }}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 16, maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 12 }}>
          {['Equal Housing Opportunity','NMLS #330511','Licensed Lender'].map(badge => (
            <span key={badge} style={{ fontSize: 10, border: '1px solid rgba(255,255,255,0.2)', borderRadius: 5, padding: '3px 9px', fontWeight: 500 }}>{badge}</span>
          ))}
        </div>
        <p style={{ fontSize: 12, lineHeight: 1.7, maxWidth: 580 }}>
          PrimeLend Corporation provides home loans and is a direct lender. Not available in all states. Equal Housing Lender. Rates subject to change.
        </p>
        <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 10 }}>
          © 2026 PrimeLend Corporation. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
