import { useState } from 'react'

const REPORTING_PERIODS = [
  'Current academic/sport season',
  'Last 12 months',
  'Last calendar year',
]

const INITIAL_OUTCOMES = {
  reportingPeriod: '',
  athletesCovered: '',
  teamsCovered: '',
  eventsCovered: '',
  dailyEncounters: '',
  preParticipationScreenings: '',
  preventionPrograms: '',
  injuriesPrevented: '',
  athletesReturnedToPlay: '',
  avgDaysToRTP: '',
  sameDayRTP: '',
  emergenciesManaged: '',
  concussionsManaged: '',
  physicianReferrals: '',
  surgeriesAvoided: '',
  rehabProgramsCompleted: '',
  notes: '',
}

function Field({ label, hint, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
        {hint && <span className="text-gray-400 font-normal ml-1">{hint}</span>}
      </label>
      {children}
    </div>
  )
}

function NumberInput({ value, onChange, placeholder }) {
  return (
    <input
      type="number"
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      min="0"
      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
    />
  )
}

export default function ClinicalOutcomesForm() {
  const [outcomes, setOutcomes] = useState(() => {
    const saved = localStorage.getItem('at_clinical_outcomes')
    return saved ? JSON.parse(saved) : INITIAL_OUTCOMES
  })
  const [saved, setSaved] = useState(false)

  function handleChange(field, value) {
    setOutcomes(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('at_clinical_outcomes', JSON.stringify(outcomes))
    setSaved(true)
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto py-8 px-4 space-y-8">

      <div>
        <p className="text-sm text-gray-500">
          Document the clinical work you do every day — this becomes the foundation of your value argument.
          Estimates are fine; approximate numbers are better than blank fields.
        </p>
      </div>

      {/* Reporting Period */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Reporting Period
        </h2>
        <Field label="What time frame does this data cover?">
          <select
            value={outcomes.reportingPeriod}
            onChange={e => handleChange('reportingPeriod', e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select period</option>
            {REPORTING_PERIODS.map(p => <option key={p}>{p}</option>)}
          </select>
        </Field>
      </section>

      {/* Coverage Scope */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Coverage Scope
        </h2>
        <p className="text-sm text-gray-500">
          How many athletes, teams, and events are you responsible for?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Athletes under your care">
            <NumberInput
              value={outcomes.athletesCovered}
              onChange={v => handleChange('athletesCovered', v)}
              placeholder="e.g. 250"
            />
          </Field>

          <Field label="Teams or programs covered">
            <NumberInput
              value={outcomes.teamsCovered}
              onChange={v => handleChange('teamsCovered', v)}
              placeholder="e.g. 12"
            />
          </Field>

          <Field label="Events covered">
            <NumberInput
              value={outcomes.eventsCovered}
              onChange={v => handleChange('eventsCovered', v)}
              placeholder="e.g. 80"
            />
          </Field>

          <Field label="Avg. daily patient encounters">
            <NumberInput
              value={outcomes.dailyEncounters}
              onChange={v => handleChange('dailyEncounters', v)}
              placeholder="e.g. 15"
            />
          </Field>
        </div>
      </section>

      {/* Injury Prevention */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Injury Prevention
        </h2>
        <p className="text-sm text-gray-500">
          Proactive care that never shows up in a claim — but absolutely shows up in outcomes.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Pre-participation screenings">
            <NumberInput
              value={outcomes.preParticipationScreenings}
              onChange={v => handleChange('preParticipationScreenings', v)}
              placeholder="e.g. 200"
            />
          </Field>

          <Field label="Prevention programs run">
            <NumberInput
              value={outcomes.preventionPrograms}
              onChange={v => handleChange('preventionPrograms', v)}
              placeholder="e.g. 3"
            />
          </Field>

          <Field label="Injuries prevented" hint="(your best estimate)">
            <NumberInput
              value={outcomes.injuriesPrevented}
              onChange={v => handleChange('injuriesPrevented', v)}
              placeholder="e.g. 40"
            />
          </Field>
        </div>
      </section>

      {/* Return-to-Play */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Return-to-Play
        </h2>
        <p className="text-sm text-gray-500">
          Getting athletes back safely and quickly is a direct measure of your clinical effectiveness.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Athletes returned to play">
            <NumberInput
              value={outcomes.athletesReturnedToPlay}
              onChange={v => handleChange('athletesReturnedToPlay', v)}
              placeholder="e.g. 85"
            />
          </Field>

          <Field label="Avg. days to RTP" hint="(your caseload)">
            <NumberInput
              value={outcomes.avgDaysToRTP}
              onChange={v => handleChange('avgDaysToRTP', v)}
              placeholder="e.g. 8"
            />
          </Field>

          <Field label="Same-day RTP decisions">
            <NumberInput
              value={outcomes.sameDayRTP}
              onChange={v => handleChange('sameDayRTP', v)}
              placeholder="e.g. 30"
            />
          </Field>
        </div>
      </section>

      {/* Acute & Emergency Care */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Acute &amp; Emergency Care
        </h2>
        <p className="text-sm text-gray-500">
          Every emergency you manage is one that didn't require a 911 call or an unguided bystander response.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Emergency situations managed">
            <NumberInput
              value={outcomes.emergenciesManaged}
              onChange={v => handleChange('emergenciesManaged', v)}
              placeholder="e.g. 5"
            />
          </Field>

          <Field label="Concussions evaluated &amp; managed">
            <NumberInput
              value={outcomes.concussionsManaged}
              onChange={v => handleChange('concussionsManaged', v)}
              placeholder="e.g. 18"
            />
          </Field>

          <Field label="Physician referrals made">
            <NumberInput
              value={outcomes.physicianReferrals}
              onChange={v => handleChange('physicianReferrals', v)}
              placeholder="e.g. 25"
            />
          </Field>
        </div>
      </section>

      {/* Outcomes */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Outcomes
        </h2>
        <p className="text-sm text-gray-500">
          The downstream results of your care — these translate directly to cost savings and program value.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Surgeries potentially avoided" hint="(conservative estimate)">
            <NumberInput
              value={outcomes.surgeriesAvoided}
              onChange={v => handleChange('surgeriesAvoided', v)}
              placeholder="e.g. 4"
            />
          </Field>

          <Field label="Rehab programs completed">
            <NumberInput
              value={outcomes.rehabProgramsCompleted}
              onChange={v => handleChange('rehabProgramsCompleted', v)}
              placeholder="e.g. 22"
            />
          </Field>
        </div>
      </section>

      {/* Notes */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Additional Notes
        </h2>
        <Field label="Anything else worth documenting" hint="(optional)">
          <textarea
            value={outcomes.notes}
            onChange={e => handleChange('notes', e.target.value)}
            placeholder="e.g. Managed two cardiac events this season. Implemented a new ACL prevention protocol for the volleyball program."
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </Field>
      </section>

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 pb-8">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Save Clinical Outcomes
        </button>
        {saved && (
          <span className="text-sm text-green-600 font-medium">Clinical outcomes saved.</span>
        )}
      </div>

    </form>
  )
}
