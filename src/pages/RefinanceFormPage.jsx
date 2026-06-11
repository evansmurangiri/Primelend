import { useState } from 'react'
import {
  ProgressBar, BackBtn, FormHeading, FormSub,
  OptionCard, CreditRow, FormInput, NextBtn,
  EquityPill, SuccessScreen, FormPageWrapper, CREDIT_OPTIONS,
} from '../components/FormComponents.jsx'

const INITIAL = {
  goal: null, address: '', price: '', balance: '',
  credit: null, income: '', fname: '', lname: '', email: '', phone: '',
}

export default function RefinanceFormPage({ onNavigate }) {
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
    return (
      <FormPageWrapper>
        <SuccessScreen
          title="Application received!"
          message="A PrimeLend refinance specialist will contact you within 24 hours with your personalized rate options."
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
          <FormHeading>What is your{'\n'}refinancing goal?</FormHeading>
          <OptionCard icon="ti-trending-down"   label="Lower my interest rate"     sub="Get a better rate on your current mortgage" selected={data.goal === 'lower_rate'}    onClick={() => { set('goal','lower_rate');    next() }} />
          <OptionCard icon="ti-currency-dollar" label="Lower my monthly payment"   sub="Reduce what you pay each month"             selected={data.goal === 'lower_payment'} onClick={() => { set('goal','lower_payment'); next() }} />
          <OptionCard icon="ti-home"            label="Cash-out refinance"         sub="Access your home's equity"                  selected={data.goal === 'cash_out'}     onClick={() => { set('goal','cash_out');     next() }} />
          <OptionCard icon="ti-tool"            label="Home renovation"            sub="Fund improvements to your property"         selected={data.goal === 'renovation'}    onClick={() => { set('goal','renovation');    next() }} />
        </>
      )}

      {step === 2 && (
        <>
          <FormHeading>What is the address{'\n'}of your property?</FormHeading>
          <FormSub>The property you'd like to refinance</FormSub>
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
          <FormHeading>What is your current{'\n'}mortgage balance?</FormHeading>
          <FormSub>Check your most recent mortgage statement</FormSub>
          <FormInput prefix="$" placeholder="0" value={data.balance} onChange={e => set('balance', e.target.value.replace(/[^0-9,]/g, ''))} />
          {equity() && <EquityPill label="Estimated equity" value={equity()} />}
          <NextBtn onClick={next} disabled={!data.balance}>Next</NextBtn>
        </>
      )}

      {step === 5 && (
        <>
          <FormHeading>What's your estimated{'\n'}credit score?</FormHeading>
          <FormSub>This won't affect your credit score</FormSub>
          {CREDIT_OPTIONS.map(o => (
            <CreditRow key={o.value} label={o.label} sub={o.sub} selected={data.credit === o.value}
              onClick={() => { set('credit', o.value); next() }} />
          ))}
        </>
      )}

      {step === 6 && (
        <>
          <FormHeading>What is your annual{'\n'}household income?</FormHeading>
          <FormSub>Include all sources before taxes</FormSub>
          <FormInput prefix="$" placeholder="0" value={data.income} onChange={e => set('income', e.target.value.replace(/[^0-9,]/g, ''))} />
          <NextBtn onClick={next} disabled={!data.income}>Next</NextBtn>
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
            Get my refinance rates
          </NextBtn>
          <p style={{ textAlign: 'center', fontSize: 11, color: '#9ca3af', marginTop: 4 }}>
            By clicking, you agree to our <a href="#" style={{ color: '#059669' }}>Privacy Policy</a>.
          </p>
        </>
      )}
    </FormPageWrapper>
  )
}
