import { useState } from 'react'

// --- Reference data ---

const NATIONAL_AT_AVG = 68907

const SETTING_AT_BENCHMARKS = {
  'High School':              { avg: 47500, range: '$42,000 – $56,000' },
  'Collegiate':               { avg: 54000, range: '$46,000 – $65,000' },
  'Professional Sports':      { avg: 82000, range: '$60,000 – $115,000' },
  'Clinic / Outpatient':      { avg: 58500, range: '$50,000 – $70,000' },
  'Industrial / Occupational':{ avg: 65000, range: '$55,000 – $78,000' },
  'Military':                 { avg: 68000, range: '$58,000 – $80,000' },
  'Performing Arts':          { avg: 56000, range: '$45,000 – $70,000' },
}

const COMPARABLE_PROFESSIONS = [
  {
    title: 'Physical Therapist (PT)',
    salary: 93310,
    education: 'Doctor of Physical Therapy (DPT)',
    note: 'PTs treat many of the same orthopedic and sports conditions ATs manage daily, often with lower patient volume.',
  },
  {
    title: 'Occupational Therapist (OT)',
    salary: 85180,
    education: "Master's or Doctoral degree required",
    note: 'OTs and ATs share comparable clinical education depth, credentialing rigor, and scope of autonomous practice.',
  },
  {
    title: 'Speech-Language Pathologist (SLP)',
    salary: 83720,
    education: "Master's degree required",
    note: "SLPs require the same graduate-level education now mandated for AT entry-level practice by CAATE.",
  },
]

const REPLACEMENT_DEFAULTS = {
  hoursPerWeek: '',
  weeksPerYear: '48',
  ptRate: '95',
  extenderRate: '115',
  emsRate: '50',
}

// --- Helpers ---

function loadProfile() {
  try { return JSON.parse(localStorage.getItem('at_profile') || '{}') } catch { return {} }
}

function loadOperational() {
  try { return JSON.parse(localStorage.getItem('at_operational_value') || '{}') } catch { return {} }
}

function fmt(n) {
  if (n == null || isNaN(n)) return '—'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
}

// --- Sub-components ---

function TrackToggle({ label, enabled, onToggle, note }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
        enabled
          ? 'bg-blue-600 border-blue-600 text-white'
          : 'bg-white border-gray-300 text-gray-500 hover:border-gray-400'
      }`}
    >
      <span className={`w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${enabled ? 'border-white' : 'border-gray-400'}`}>
        {enabled && <span className="w-1.5 h-1.5 rounded-full bg-white block" />}
      </span>
      {label}
      {note && <span className="text-xs opacity-60 font-normal">{note}</span>}
    </button>
  )
}

function SalaryRow({ label, salary, userSalary, maxSalary, isUser = false, sub }) {
  const pct = Math.max(Math.round((salary / maxSalary) * 100), 3)
  const diff = (!isUser && userSalary) ? salary - userSalary : null

  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-baseline gap-2 flex-wrap">
        <div>
          <span className={`text-sm ${isUser ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>{label}</span>
          {sub && <span className="text-xs text-gray-400 ml-1.5">{sub}</span>}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {diff !== null && (
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${
              diff > 0 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
            }`}>
              {diff > 0 ? `${fmt(diff)} above you` : `${fmt(Math.abs(diff))} below you`}
            </span>
          )}
          <span className={`text-sm tabular-nums ${isUser ? 'font-bold text-gray-900' : 'text-gray-600'}`}>
            {fmt(salary)}
          </span>
        </div>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${isUser ? 'bg-blue-500' : 'bg-gray-300'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

function ReplacementCard({ label, annualCost, userSalary }) {
  if (!annualCost) return null
  const diff = userSalary ? annualCost - userSalary : null
  const mult = userSalary ? (annualCost / userSalary).toFixed(1) : null

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-1">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{fmt(annualCost)}</p>
      <p className="text-xs text-gray-400">estimated annual cost</p>
      {diff != null && diff > 0 && (
        <p className="text-sm text-amber-700 font-medium pt-1">
          {fmt(diff)} more than your salary {mult ? `(${mult}×)` : ''}
        </p>
      )}
    </div>
  )
}

function NumberInput({ value, onChange, placeholder, prefix, suffix }) {
  return (
    <div className="relative">
      {prefix && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none">{prefix}</span>}
      <input
        type="number"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        min="0"
        className={`w-full border border-gray-300 rounded-lg py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${prefix ? 'pl-7' : 'pl-3'} ${suffix ? 'pr-10' : 'pr-3'}`}
      />
      {suffix && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs pointer-events-none">{suffix}</span>}
    </div>
  )
}

// --- Main component ---

export default function MarketBenchmarks() {
  const profile = loadProfile()
  const operational = loadOperational()

  const userSalary = parseFloat(profile.salary) || null
  const userSetting = profile.setting || null
  const settingBenchmark = SETTING_AT_BENCHMARKS[userSetting] || null

  const [tracks, setTracks] = useState(() => {
    try {
      const saved = localStorage.getItem('at_benchmarks_tracks')
      return saved ? JSON.parse(saved) : { peer: false, comparable: true, replacement: true }
    } catch { return { peer: false, comparable: true, replacement: true } }
  })

  const [replacement, setReplacement] = useState(() => {
    try {
      const saved = localStorage.getItem('at_benchmarks_replacement')
      return {
        ...REPLACEMENT_DEFAULTS,
        hoursPerWeek: operational.coverageHoursPerWeek || '',
        ...(saved ? JSON.parse(saved) : {}),
      }
    } catch { return { ...REPLACEMENT_DEFAULTS, hoursPerWeek: operational.coverageHoursPerWeek || '' } }
  })

  const [saved, setSaved] = useState(false)

  function toggleTrack(key) {
    const next = { ...tracks, [key]: !tracks[key] }
    setTracks(next)
    localStorage.setItem('at_benchmarks_tracks', JSON.stringify(next))
  }

  function handleReplacementChange(field, value) {
    setReplacement(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('at_benchmarks_replacement', JSON.stringify(replacement))
    setSaved(true)
  }

  // Replacement cost calculations
  const totalHours = parseFloat(replacement.hoursPerWeek) * parseFloat(replacement.weeksPerYear)
  const ptCost       = totalHours ? Math.round(totalHours * parseFloat(replacement.ptRate)) : null
  const extenderCost = totalHours ? Math.round(totalHours * parseFloat(replacement.extenderRate)) : null
  const emsCost      = totalHours ? Math.round(totalHours * parseFloat(replacement.emsRate)) : null

  // Scales for bar charts
  const peerMax = Math.max(userSalary || 0, NATIONAL_AT_AVG, settingBenchmark?.avg || 0)
  const compMax = Math.max(...COMPARABLE_PROFESSIONS.map(p => p.salary), userSalary || 0)

  const ptGap = userSalary ? 93310 - userSalary : null

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto py-8 px-4 space-y-8">

      <p className="text-sm text-gray-500">
        The most effective negotiating position combines what comparable professionals earn with what
        it would cost to replace you — not what other ATs are paid. Use the toggles below to control
        which benchmarks appear in your view.
      </p>

      {/* Track toggles */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Active Benchmarks
        </h2>
        <div className="flex flex-wrap gap-2">
          <TrackToggle
            label="Peer AT Salaries"
            enabled={tracks.peer}
            onToggle={() => toggleTrack('peer')}
            note="(off by default)"
          />
          <TrackToggle
            label="Comparable Professions"
            enabled={tracks.comparable}
            onToggle={() => toggleTrack('comparable')}
          />
          <TrackToggle
            label="Replacement Cost"
            enabled={tracks.replacement}
            onToggle={() => toggleTrack('replacement')}
          />
        </div>
      </section>

      {/* Track 1 — Peer AT Salaries */}
      {tracks.peer && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Peer AT Salaries
          </h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-800">
            <strong>Use with caution.</strong> AT salaries are historically suppressed due to
            single-employer markets and limited collective bargaining. Use this data for context, not
            as your primary ask — it tends to anchor negotiations too low.
          </div>

          {!userSalary && (
            <p className="text-sm text-gray-400 italic">
              Enter your current salary in Section 1 to see a personalized comparison.
            </p>
          )}

          {userSalary && (
            <div className="space-y-3">
              <SalaryRow label="Your current salary" salary={userSalary} maxSalary={peerMax} isUser />
              <SalaryRow
                label="National AT average"
                salary={NATIONAL_AT_AVG}
                userSalary={userSalary}
                maxSalary={peerMax}
                sub="(all settings)"
              />
              {settingBenchmark && (
                <SalaryRow
                  label={`${userSetting} AT average`}
                  salary={settingBenchmark.avg}
                  userSalary={userSalary}
                  maxSalary={peerMax}
                  sub={settingBenchmark.range}
                />
              )}
            </div>
          )}

          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-600">
            ATs earn <strong>$25,000–$32,000 less per year than physical therapists</strong> despite
            managing many of the same conditions with equivalent or greater patient volume and
            autonomous decision-making authority.
            <p className="text-xs text-gray-400 mt-2">Source: NATA Salary Survey estimates</p>
          </div>
        </section>
      )}

      {/* Track 2 — Comparable Professions */}
      {tracks.comparable && (
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Comparable Professions
          </h2>
          <p className="text-sm text-gray-500">
            Healthcare professionals with comparable graduate education, clinical scope, and
            credentialing requirements. The argument isn't that ATs and PTs are the same — it's that
            the market consistently pays more for equivalent training and responsibility in every
            adjacent profession.
          </p>

          <div className="space-y-5">
            {userSalary && (
              <SalaryRow label="Your current salary" salary={userSalary} maxSalary={compMax} isUser />
            )}
            {COMPARABLE_PROFESSIONS.map(prof => (
              <div key={prof.title} className="space-y-0.5">
                <SalaryRow
                  label={prof.title}
                  salary={prof.salary}
                  userSalary={userSalary}
                  maxSalary={compMax}
                  sub={prof.education}
                />
                <p className="text-xs text-gray-400 leading-relaxed pl-0.5">{prof.note}</p>
              </div>
            ))}
          </div>

          <div className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-600 space-y-2">
            <p>
              <span className="font-medium text-gray-800">Source: </span>
              U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics (OEWS),
              national median annual wages.
            </p>
            {ptGap != null && ptGap > 0 && (
              <p>
                <span className="font-medium text-gray-800">Your gap vs. PT: </span>
                <span className="text-amber-700 font-semibold">{fmt(ptGap)} / year</span>.{' '}
                Over a 10-year career, that's{' '}
                <span className="text-amber-700 font-semibold">{fmt(ptGap * 10)}</span> in foregone earnings.
              </p>
            )}
          </div>
        </section>
      )}

      {/* Track 3 — Replacement Cost */}
      {tracks.replacement && (
        <section className="space-y-5">
          <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
            Replacement Cost Analysis
          </h2>
          <p className="text-sm text-gray-500">
            The most direct negotiation lever: what would it actually cost your employer to cover your
            responsibilities if you left? Contracted staff bill hourly with no benefits, no
            institutional knowledge, and no continuity of care — enter your hours to see the math.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Coverage hours per week
                {operational.coverageHoursPerWeek && (
                  <span className="text-blue-500 font-normal text-xs ml-1">(pre-filled from Section 4)</span>
                )}
              </label>
              <NumberInput
                value={replacement.hoursPerWeek}
                onChange={v => handleReplacementChange('hoursPerWeek', v)}
                placeholder="e.g. 50"
                suffix="hrs / wk"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Weeks per year
              </label>
              <NumberInput
                value={replacement.weeksPerYear}
                onChange={v => handleReplacementChange('weeksPerYear', v)}
                placeholder="48"
                suffix="weeks"
              />
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-1">
              Contracted staffing rates
              <span className="text-gray-400 font-normal ml-1">(adjust to your market)</span>
            </p>
            <p className="text-xs text-gray-400 mb-3">
              These are typical contracted rates — not employee salaries. Contracted staff cost more
              per hour precisely because there are no benefits, no loyalty, and no coverage continuity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Contracted PT / hr</label>
                <NumberInput
                  value={replacement.ptRate}
                  onChange={v => handleReplacementChange('ptRate', v)}
                  placeholder="95"
                  prefix="$"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Physician extender / hr</label>
                <NumberInput
                  value={replacement.extenderRate}
                  onChange={v => handleReplacementChange('extenderRate', v)}
                  placeholder="115"
                  prefix="$"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">EMS / paramedic / hr</label>
                <NumberInput
                  value={replacement.emsRate}
                  onChange={v => handleReplacementChange('emsRate', v)}
                  placeholder="50"
                  prefix="$"
                />
              </div>
            </div>
          </div>

          {(ptCost || extenderCost || emsCost) ? (
            <div className="space-y-3">
              <p className="text-sm font-medium text-gray-700">
                Annual cost to replace your coverage
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <ReplacementCard label="Contracted PT" annualCost={ptCost} userSalary={userSalary} />
                <ReplacementCard label="Physician extender" annualCost={extenderCost} userSalary={userSalary} />
                <ReplacementCard label="EMS / paramedic" annualCost={emsCost} userSalary={userSalary} />
              </div>
              <p className="text-xs text-gray-400">
                These figures cover staffing cost only — they exclude benefits, onboarding time,
                credentialing gaps, and the loss of institutional knowledge your employer cannot
                easily transfer to a contractor.
              </p>
            </div>
          ) : (
            <p className="text-sm text-gray-400 italic">
              Enter your coverage hours above to calculate replacement costs.
            </p>
          )}
        </section>
      )}

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 pb-8">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Save Benchmarks
        </button>
        {saved && (
          <span className="text-sm text-green-600 font-medium">Benchmarks saved.</span>
        )}
      </div>

    </form>
  )
}
