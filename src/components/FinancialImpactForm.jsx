import { useState } from 'react'

const CLINIC_SETTINGS = new Set(['Clinic / Outpatient', 'Industrial / Occupational'])

const INITIAL_DATA = {
  // clinic sub-track
  rvuGenerated: '',
  billableEncounters: '',
  avgRevenuePerEncounter: '',
  incidentToBillingEncounters: '',
  throughputIncrease: '',

  // school/college sub-track
  careValueIfBilled: '',
  erVisitsAvoided: '',
  erCostEstimate: '1800',
  daysOfCompetitionMaintained: '',
  workerCompClaimsPrevented: '',
  workerCompSavingsEstimate: '45000',

  // cross-setting
  injuriesPrevented: '',
  avgCostPerInjury: '',
  surgeriesAvoided: '',
  avgCostPerSurgery: '',
  physicianVisitsAvoided: '',
  avgCostPerPhysicianVisit: '',
  additionalProgramsCovered: '',
  coverageHoursAddedPerWeek: '',
  adminHoursSavedPerWeek: '',
}

function loadProfile() {
  try { return JSON.parse(localStorage.getItem('at_profile') || '{}') } catch { return {} }
}

function loadClinical() {
  try { return JSON.parse(localStorage.getItem('at_clinical_outcomes') || '{}') } catch { return {} }
}

function formatDollars(n) {
  if (!n || isNaN(n)) return null
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

function calcSavings(count, cost) {
  const n = parseFloat(count)
  const c = parseFloat(cost)
  if (!n || !c || isNaN(n) || isNaN(c)) return null
  return n * c
}

function SavingsCallout({ label, amount }) {
  if (!amount) return null
  return (
    <div className="flex items-center gap-2 mt-2 bg-green-50 border border-green-200 rounded-lg px-3 py-2">
      <span className="text-green-600 text-sm">Estimated savings:</span>
      <span className="text-green-700 font-semibold text-sm">{formatDollars(amount)} / year</span>
      <span className="text-green-500 text-xs ml-auto">{label}</span>
    </div>
  )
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

function NumberInput({ value, onChange, placeholder, prefix }) {
  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">{prefix}</span>
      )}
      <input
        type="number"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        min="0"
        className={`w-full border border-gray-300 rounded-lg py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${prefix ? 'pl-7 pr-3' : 'px-3'}`}
      />
    </div>
  )
}

export default function FinancialImpactForm() {
  const profile = loadProfile()
  const clinical = loadClinical()

  const detectedTrack = CLINIC_SETTINGS.has(profile.setting) ? 'clinic' : 'school'
  const detectedLabel = CLINIC_SETTINGS.has(profile.setting)
    ? profile.setting
    : profile.setting || null

  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('at_financial_impact')
    if (saved) return { ...INITIAL_DATA, ...JSON.parse(saved) }
    return {
      ...INITIAL_DATA,
      injuriesPrevented: clinical.injuriesPrevented || '',
      surgeriesAvoided: clinical.surgeriesAvoided || '',
    }
  })

  const [track, setTrack] = useState(() => {
    const saved = localStorage.getItem('at_financial_impact_track')
    return saved || detectedTrack
  })

  const [manualOverride, setManualOverride] = useState(() => {
    const saved = localStorage.getItem('at_financial_impact_track')
    return !!saved && saved !== detectedTrack
  })

  const [saved, setSaved] = useState(false)

  function handleChange(field, value) {
    setData(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  function handleTrackChange(newTrack) {
    setTrack(newTrack)
    setManualOverride(newTrack !== detectedTrack)
    localStorage.setItem('at_financial_impact_track', newTrack)
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('at_financial_impact', JSON.stringify(data))
    localStorage.setItem('at_financial_impact_track', track)
    setSaved(true)
  }

  const erSavings = calcSavings(data.erVisitsAvoided, data.erCostEstimate)
  const wcSavings = calcSavings(data.workerCompClaimsPrevented, data.workerCompSavingsEstimate)
  const injurySavings = calcSavings(data.injuriesPrevented, data.avgCostPerInjury)
  const surgerySavings = calcSavings(data.surgeriesAvoided, data.avgCostPerSurgery)
  const physicianSavings = calcSavings(data.physicianVisitsAvoided, data.avgCostPerPhysicianVisit)

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto py-8 px-4 space-y-8">

      <div>
        <p className="text-sm text-gray-500">
          This section translates your clinical work into financial terms — the language that moves budget conversations.
          Enter estimates where you don't have exact figures; a reasonable estimate is far more persuasive than a blank field.
        </p>
      </div>

      {/* Track selector */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Your Metrics Track
        </h2>

        {detectedLabel && !manualOverride && (
          <p className="text-sm text-blue-600 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2">
            Auto-detected from your profile: <strong>{detectedLabel}</strong>
          </p>
        )}
        {manualOverride && (
          <p className="text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            Manually overridden —{' '}
            <button
              type="button"
              onClick={() => handleTrackChange(detectedTrack)}
              className="underline font-medium"
            >
              reset to detected setting
            </button>
          </p>
        )}

        <div className="flex gap-2">
          {[
            { id: 'clinic', label: 'Clinic / Outpatient' },
            { id: 'school', label: 'School & College' },
          ].map(t => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleTrackChange(t.id)}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
                track === t.id
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      {/* Clinic sub-track */}
      {track === 'clinic' && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Clinic & Billing Metrics
          </h2>
          <p className="text-sm text-gray-500">
            Revenue and throughput data that speaks directly to clinic administration and ownership.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="RVUs generated" hint="(per year)">
              <NumberInput
                value={data.rvuGenerated}
                onChange={v => handleChange('rvuGenerated', v)}
                placeholder="e.g. 1200"
              />
            </Field>

            <Field label="Billable encounters" hint="(per year)">
              <NumberInput
                value={data.billableEncounters}
                onChange={v => handleChange('billableEncounters', v)}
                placeholder="e.g. 800"
              />
            </Field>

            <Field label="Avg. revenue per encounter" hint="(your billing rate)">
              <NumberInput
                value={data.avgRevenuePerEncounter}
                onChange={v => handleChange('avgRevenuePerEncounter', v)}
                placeholder="e.g. 95"
                prefix="$"
              />
            </Field>

            <Field label="Incident-to billing encounters" hint="(per year)">
              <NumberInput
                value={data.incidentToBillingEncounters}
                onChange={v => handleChange('incidentToBillingEncounters', v)}
                placeholder="e.g. 300"
              />
            </Field>

            <Field label="Throughput increase" hint="(additional patients/day vs. baseline)">
              <NumberInput
                value={data.throughputIncrease}
                onChange={v => handleChange('throughputIncrease', v)}
                placeholder="e.g. 4"
              />
            </Field>
          </div>

          {data.billableEncounters && data.avgRevenuePerEncounter && (
            <SavingsCallout
              label="billable encounters"
              amount={calcSavings(data.billableEncounters, data.avgRevenuePerEncounter)}
            />
          )}
        </section>
      )}

      {/* School/College sub-track */}
      {track === 'school' && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Cost Displacement & Program Value
          </h2>
          <p className="text-sm text-gray-500">
            In non-billing settings, your value shows up as cost avoided — care delivered that would otherwise be expensive, outsourced, or simply missing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field
              label="Value of care if billed to insurance"
              hint="(annual estimate)"
            >
              <NumberInput
                value={data.careValueIfBilled}
                onChange={v => handleChange('careValueIfBilled', v)}
                placeholder="e.g. 180000"
                prefix="$"
              />
            </Field>

            <Field label="ER visits avoided">
              <NumberInput
                value={data.erVisitsAvoided}
                onChange={v => handleChange('erVisitsAvoided', v)}
                placeholder="e.g. 12"
              />
            </Field>

            <Field label="Avg. ER visit cost" hint="(used to calculate savings)">
              <NumberInput
                value={data.erCostEstimate}
                onChange={v => handleChange('erCostEstimate', v)}
                placeholder="1800"
                prefix="$"
              />
            </Field>

            <Field label="Days of competition maintained">
              <NumberInput
                value={data.daysOfCompetitionMaintained}
                onChange={v => handleChange('daysOfCompetitionMaintained', v)}
                placeholder="e.g. 420"
              />
            </Field>

            <Field label="Workers comp claims prevented">
              <NumberInput
                value={data.workerCompClaimsPrevented}
                onChange={v => handleChange('workerCompClaimsPrevented', v)}
                placeholder="e.g. 3"
              />
            </Field>

            <Field label="Avg. workers comp claim cost" hint="(used to calculate savings)">
              <NumberInput
                value={data.workerCompSavingsEstimate}
                onChange={v => handleChange('workerCompSavingsEstimate', v)}
                placeholder="45000"
                prefix="$"
              />
            </Field>
          </div>

          <SavingsCallout label="ER visit avoidance" amount={erSavings} />
          <SavingsCallout label="workers comp avoidance" amount={wcSavings} />
        </section>
      )}

      {/* Cross-setting: Cost Avoidance */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Cost Avoidance
        </h2>
        <p className="text-sm text-gray-500">
          Care you provided that prevented more expensive downstream treatment. Use your best estimates — these numbers anchor your negotiation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Injuries prevented">
            {clinical.injuriesPrevented && (
              <p className="text-xs text-blue-500 mb-1">Pre-filled from Section 2</p>
            )}
            <NumberInput
              value={data.injuriesPrevented}
              onChange={v => handleChange('injuriesPrevented', v)}
              placeholder="e.g. 40"
            />
          </Field>

          <Field label="Avg. cost per injury" hint="(treatment + lost time)">
            <NumberInput
              value={data.avgCostPerInjury}
              onChange={v => handleChange('avgCostPerInjury', v)}
              placeholder="e.g. 2500"
              prefix="$"
            />
          </Field>

          <Field label="Surgeries potentially avoided">
            {clinical.surgeriesAvoided && (
              <p className="text-xs text-blue-500 mb-1">Pre-filled from Section 2</p>
            )}
            <NumberInput
              value={data.surgeriesAvoided}
              onChange={v => handleChange('surgeriesAvoided', v)}
              placeholder="e.g. 4"
            />
          </Field>

          <Field label="Avg. surgery cost">
            <NumberInput
              value={data.avgCostPerSurgery}
              onChange={v => handleChange('avgCostPerSurgery', v)}
              placeholder="e.g. 30000"
              prefix="$"
            />
          </Field>

          <Field label="Physician visits avoided">
            <NumberInput
              value={data.physicianVisitsAvoided}
              onChange={v => handleChange('physicianVisitsAvoided', v)}
              placeholder="e.g. 60"
            />
          </Field>

          <Field label="Avg. physician visit cost">
            <NumberInput
              value={data.avgCostPerPhysicianVisit}
              onChange={v => handleChange('avgCostPerPhysicianVisit', v)}
              placeholder="e.g. 250"
              prefix="$"
            />
          </Field>
        </div>

        <SavingsCallout label="injury prevention" amount={injurySavings} />
        <SavingsCallout label="surgery avoidance" amount={surgerySavings} />
        <SavingsCallout label="physician visit avoidance" amount={physicianSavings} />
      </section>

      {/* Cross-setting: Coverage & Efficiency */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Coverage &amp; Administrative Efficiency
        </h2>
        <p className="text-sm text-gray-500">
          Scope expansion and time saved — often invisible to administration until you put a number to it.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Additional programs covered" hint="(vs. prior year)">
            <NumberInput
              value={data.additionalProgramsCovered}
              onChange={v => handleChange('additionalProgramsCovered', v)}
              placeholder="e.g. 2"
            />
          </Field>

          <Field label="Coverage hours added per week">
            <NumberInput
              value={data.coverageHoursAddedPerWeek}
              onChange={v => handleChange('coverageHoursAddedPerWeek', v)}
              placeholder="e.g. 6"
            />
          </Field>

          <Field label="Admin hours saved per week" hint="(documentation, scheduling, etc.)">
            <NumberInput
              value={data.adminHoursSavedPerWeek}
              onChange={v => handleChange('adminHoursSavedPerWeek', v)}
              placeholder="e.g. 3"
            />
          </Field>
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 pb-8">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Save Financial Impact
        </button>
        {saved && (
          <span className="text-sm text-green-600 font-medium">Financial impact saved.</span>
        )}
      </div>

    </form>
  )
}
