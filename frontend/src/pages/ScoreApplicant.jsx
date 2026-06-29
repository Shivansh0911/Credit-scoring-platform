import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import StepIndicator from '../components/ui/StepIndicator'
import FormField, { Input, Select } from '../components/ui/FormField'
import ScoreRing from '../components/score/ScoreRing'
import { scoreApplicant } from '../api/client'
import useStore from '../store/useStore'

const INITIAL = {
  name: '',
  repayment_score: '',
  emi_on_time_percent: '',
  defaults_count: '',
  credit_utilization: '',
  mobile_bill_payments: '',
  utility_payments: '',
  rent_payments: '',
  employment_type: '',
  years_employed: '',
  loan_amount: '',
  loan_purpose: '',
  monthly_income: '',
  existing_loans_count: '',
}

function Step1({ data, onChange, errors }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <FormField label="Applicant Name" error={errors.name}>
        <Input
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="Full name"
        />
      </FormField>

      <FormField label="Repayment History" error={errors.repayment_score}>
        <Select value={data.repayment_score} onChange={(e) => onChange('repayment_score', e.target.value)}>
          <option value="">Select…</option>
          <option value="1">Always on time</option>
          <option value="2">Mostly on time</option>
          <option value="3">Sometimes late</option>
          <option value="4">Often late</option>
          <option value="5">Defaulted previously</option>
        </Select>
      </FormField>

      <FormField label="EMI On-Time %" error={errors.emi_on_time_percent} hint="0–100">
        <Input
          type="number"
          min="0" max="100"
          value={data.emi_on_time_percent}
          onChange={(e) => onChange('emi_on_time_percent', e.target.value)}
          placeholder="85"
        />
      </FormField>

      <FormField label="Number of Defaults" error={errors.defaults_count}>
        <Input
          type="number"
          min="0" max="20"
          value={data.defaults_count}
          onChange={(e) => onChange('defaults_count', e.target.value)}
          placeholder="0"
        />
      </FormField>

      <FormField label="Credit Utilization %" error={errors.credit_utilization} hint="0–100">
        <Input
          type="number"
          min="0" max="100"
          value={data.credit_utilization}
          onChange={(e) => onChange('credit_utilization', e.target.value)}
          placeholder="40"
        />
      </FormField>
    </div>
  )
}

function Step2({ data, onChange, errors }) {
  const ratingOptions = (
    <>
      <option value="">Select…</option>
      <option value="1">Excellent — Always paid</option>
      <option value="2">Good — Rarely missed</option>
      <option value="3">Fair — Sometimes missed</option>
      <option value="4">Poor — Frequently missed</option>
    </>
  )

  return (
    <div className="grid grid-cols-2 gap-4">
      <FormField label="Mobile Bill Payments" error={errors.mobile_bill_payments}>
        <Select value={data.mobile_bill_payments} onChange={(e) => onChange('mobile_bill_payments', e.target.value)}>
          {ratingOptions}
        </Select>
      </FormField>

      <FormField label="Utility Payments" error={errors.utility_payments}>
        <Select value={data.utility_payments} onChange={(e) => onChange('utility_payments', e.target.value)}>
          {ratingOptions}
        </Select>
      </FormField>

      <FormField label="Rent Payments" error={errors.rent_payments}>
        <Select value={data.rent_payments} onChange={(e) => onChange('rent_payments', e.target.value)}>
          {ratingOptions}
        </Select>
      </FormField>

      <FormField label="Employment Type" error={errors.employment_type}>
        <Select value={data.employment_type} onChange={(e) => onChange('employment_type', e.target.value)}>
          <option value="">Select…</option>
          <option value="salaried">Salaried</option>
          <option value="self_employed">Self-employed</option>
          <option value="daily_wage">Daily Wage</option>
          <option value="unemployed">Unemployed</option>
        </Select>
      </FormField>

      <FormField label="Years Employed" error={errors.years_employed} hint="0–50">
        <Input
          type="number"
          min="0" max="50"
          value={data.years_employed}
          onChange={(e) => onChange('years_employed', e.target.value)}
          placeholder="3"
        />
      </FormField>
    </div>
  )
}

function Step3({ data, onChange, errors }) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <FormField label="Monthly Income (₹)" error={errors.monthly_income}>
        <Input
          type="number"
          min="0"
          value={data.monthly_income}
          onChange={(e) => onChange('monthly_income', e.target.value)}
          placeholder="25000"
        />
      </FormField>

      <FormField label="Loan Amount (₹)" error={errors.loan_amount}>
        <Input
          type="number"
          min="1"
          value={data.loan_amount}
          onChange={(e) => onChange('loan_amount', e.target.value)}
          placeholder="150000"
        />
      </FormField>

      <FormField label="Loan Purpose" error={errors.loan_purpose}>
        <Select value={data.loan_purpose} onChange={(e) => onChange('loan_purpose', e.target.value)}>
          <option value="">Select…</option>
          <option value="agriculture">Agriculture</option>
          <option value="business">Business</option>
          <option value="education">Education</option>
          <option value="medical">Medical</option>
          <option value="housing">Housing</option>
          <option value="personal">Personal</option>
        </Select>
      </FormField>

      <FormField label="Existing Active Loans" error={errors.existing_loans_count}>
        <Input
          type="number"
          min="0" max="20"
          value={data.existing_loans_count}
          onChange={(e) => onChange('existing_loans_count', e.target.value)}
          placeholder="1"
        />
      </FormField>
    </div>
  )
}

const STEP_REQUIRED = [
  ['name', 'repayment_score', 'emi_on_time_percent', 'defaults_count', 'credit_utilization'],
  ['mobile_bill_payments', 'utility_payments', 'rent_payments', 'employment_type', 'years_employed'],
  ['monthly_income', 'loan_amount', 'loan_purpose', 'existing_loans_count'],
]

export default function ScoreApplicant() {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState(INITIAL)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const setScoreResult = useStore((s) => s.setScoreResult)
  const navigate = useNavigate()

  const onChange = (key, val) => {
    setForm((f) => ({ ...f, [key]: val }))
    setErrors((e) => ({ ...e, [key]: '' }))
  }

  const validate = (stepNum) => {
    const required = STEP_REQUIRED[stepNum - 1]
    const errs = {}
    required.forEach((k) => {
      if (form[k] === '' || form[k] === null || form[k] === undefined) {
        errs[k] = 'Required'
      }
    })
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const next = () => {
    if (!validate(step)) return
    setStep((s) => s + 1)
  }

  const submit = async () => {
    if (!validate(3)) return
    setLoading(true)
    setApiError('')
    try {
      const payload = {
        name: form.name,
        repayment_score: parseInt(form.repayment_score),
        emi_on_time_percent: parseFloat(form.emi_on_time_percent),
        defaults_count: parseInt(form.defaults_count),
        credit_utilization: parseFloat(form.credit_utilization),
        mobile_bill_payments: parseInt(form.mobile_bill_payments),
        utility_payments: parseInt(form.utility_payments),
        rent_payments: parseInt(form.rent_payments),
        employment_type: form.employment_type,
        years_employed: parseFloat(form.years_employed),
        loan_amount: parseFloat(form.loan_amount),
        loan_purpose: form.loan_purpose,
        monthly_income: parseFloat(form.monthly_income),
        existing_loans_count: parseInt(form.existing_loans_count),
      }
      const res = await scoreApplicant(payload)
      setScoreResult(res.data)
      navigate('/score/result')
    } catch (err) {
      const detail = err.response?.data?.detail
      setApiError(detail || 'Scoring failed. Is the backend running?')
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <ScoreRing score={0} loading={true} />
        <p className="text-sm font-sans text-paper/60 tracking-widest">CALCULATING VERDICT…</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl">
      <div className="mb-8">
        <h1 className="font-serif text-3xl text-paper tracking-tight">Score Applicant</h1>
        <p className="mt-1 text-sm font-sans text-paper/50">
          Complete all three sections to generate a credit verdict.
        </p>
      </div>

      <StepIndicator current={step} />

      <div className="card p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
          >
            {step === 1 && <Step1 data={form} onChange={onChange} errors={errors} />}
            {step === 2 && <Step2 data={form} onChange={onChange} errors={errors} />}
            {step === 3 && <Step3 data={form} onChange={onChange} errors={errors} />}
          </motion.div>
        </AnimatePresence>

        {apiError && (
          <p className="mt-4 text-sm text-vermillion font-sans">{apiError}</p>
        )}

        <div className="flex items-center justify-between mt-6 pt-5 border-t border-ruling">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 1}
            className="btn-ghost disabled:opacity-30"
          >
            Back
          </button>

          {step < 3 ? (
            <button onClick={next} className="btn-primary">
              Next Step
            </button>
          ) : (
            <button onClick={submit} className="btn-primary">
              Submit & Score
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
