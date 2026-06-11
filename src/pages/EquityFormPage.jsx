import { useState } from 'react'
import {
  ProgressBar, BackBtn, FormHeading, FormSub,
  OptionCard, CreditRow, FormInput, NextBtn,
  EquityPill, SuccessScreen, FormPageWrapper, CREDIT_OPTIONS,
} from '../components/FormComponents.jsx'

const INITIAL = {
  goal: null, address: '', price: '', balance: '',
  cash: '', credit: null, fname: '', lname: '', email: '', phone: '',
}

export default function EquityFormPage({ onNavigate }) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(INITIAL)
  const [submitted, setSubmitted] = useState(false)
  const TOTAL = 7

  const set = (key, val) => setData(d => ({ ...d, [key]: val }))
  const next = () => setStep(s => s + 1)
  const back = () => setStep(s => s - 1)

  const equity = () => {
    const p = parseFloat(data.price.replace(/,/g, ''))
    const b = parseFloat(data.balance.replace(/,/g, ''))
    return !isNaN(p) && !isNaN(b) && p - b > 0 ? p - b : null
  }

  if (submitted) {
    const eq = equity()
    return (
      <FormPageWrapper>
        <SuccessScreen
          title="Application received!"
          message="A PrimeLend home equity specialist will contact you within 24 hours."
          extra={eq ? (
            <div style={{ background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12, padding: 14, margin: '0 auto 20px', maxWidth: 300 }}>
              <p style={{ fontSize: 12, color: '#065f46', fontWeight: 600, marginBottom: 4 }}>Estimated available equity</p>
              <p style={{ fontSize: 26, fontWeight: 700, color: '#064e3b', fontFamily: "'DM Serif Display', serif" }}>
                ${eq.toLocaleString()}
              </p>
            </div>
          ) : null}
          onHome={() => onNavigate('home')}
        />
      </FormPageWrapper>
    )
  }

  return (
    <FormPageWrapper>
      {step > 1 && <BackBtn onClick={back} />}
      <ProgressBar step={step} total={TOTAL} />

      {step === 1 && (
        <>
          <FormHeading>What will you use{'\n'}your home equity for?</FormHeading>
          <OptionCard icon="ti-hammer"      label="Home renovation"      sub="Improve and increase your home's value"  selected={data.goal === 'renovation'} onClick={() => { set('goal','renovation'); next() }} />
          <OptionCard icon="ti-school"      label="Education expenses"   sub="Invest in your or your family's future"  selected={data.goal === 'education'}  onClick={() => { set('goal','education');  next() }} />
          <OptionCard icon="ti-credit-card" label="Debt consolidation"   sub="Simplify payments with a lower rate"     selected={data.goal === 'debt'}       onClick={() => { set('goal','debt');       next() }} />
          <OptionCard icon="ti-briefcase"   label="Business investment"  sub="Grow or start your own business"         selected={data.goal === 'business'}   onClick={() => { set('goal','business');   next() }} />
        </>
      )}

      {step === 2 && (
        <>
          <FormHeading>What is the address{'\n'}of your property?</FormHeading>
          <FormSub>The property you'd like to borrow against</FormSub>
          <FormInput placeholder="123 Main St, City, State" value={data.address} onChange={e => set('address', e.target.value)} />
          <NextBtn onClick={next} disabled={data.address.trim().length < 4}>Next</NextBtn>
        </>
      )}

      {step === 3 && (
        <>
          <FormHeading>What is your home's{'\n'}current value?</FormHeading>
          <FormSub>Enter your best estimate</FormSub>
          <FormInput prefix="$" placeholder="0" value={data.price} onChange={e => set('price', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.price}>Next</NextBtn>
        </>
      )}

      {step === 4 && (
        <>
          <FormHeading>What is your remaining{'\n'}mortgage balance?</FormHeading>
          <FormSub>Check your most recent mortgage statement</FormSub>
          <FormInput prefix="$" placeholder="0" value={data.balance} onChange={e => set('balance', e.target.value.replace(/[^0-9,]/g, ''))} />
          {equity() && <EquityPill label="Your available equity" value={equity()} />}
          <NextBtn onClick={next} disabled={!data.balance}>Next</NextBtn>
        </>
      )}

      {step === 5 && (
        <>
          <FormHeading>How much cash{'\n'}do you need?</FormHeading>
          <FormSub>
            {equity()
              ? `You have up to $${equity().toLocaleString()} available`
              : "Enter the amount you'd like to access"}
          </FormSub>
          <FormInput prefix="$" placeholder="0" value={data.cash} onChange={e => set('cash', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.cash}>Next</NextBtn>
        </>
      )}

      {step === 6 && (
        <>
          <FormHeading>What's your estimated{'\n'}credit score?</FormHeading>
          <FormSub>This won't affect your credit score</FormSub>
          {CREDIT_OPTIONS.map(o => (
            <CreditRow key={o.value} label={o.label} sub={o.sub} selected={data.credit === o.value}
              onClick={() => { set('credit', o.value); next() }} />
          ))}
        </>
      )}

      {step === 7 && (
        <>
          <FormHeading>Almost done! Tell us{'\n'}how to reach you.</FormHeading>
          <FormSub>A PrimeLend specialist will be in touch within 24 hours</FormSub>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
            <FormInput placeholder="First name" value={data.fname} onChange={e => set('fname', e.target.value)} />
            <FormInput placeholder="Last name"  value={data.lname} onChange={e => set('lname', e.target.value)} />
          </div>
          <FormInput type="email" placeholder="Email address" value={data.email} onChange={e => set('email', e.target.value)} />
          <FormInput type="tel"   placeholder="Phone number"  value={data.phone} onChange={e => set('phone', e.target.value)} />
          <NextBtn onClick={() => setSubmitted(true)} disabled={!data.fname || !data.lname || !data.email || !data.phone}>
            Get my equity options
          </NextBtn>
          <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
            By clicking, you agree to our <a href="#" style={{ color: '#059669' }}>Privacy Policy</a>.
          </p>
        </>
      )}
    </FormPageWrapper>
  )
}
