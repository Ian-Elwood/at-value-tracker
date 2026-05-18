import { useState } from 'react'

const INITIAL_DATA = {
  // Coverage & Availability
  coverageHoursPerWeek: '',
  onCallHoursPerWeek: '',

  // Protocols, Safety & Compliance
  protocolsCreated: '',
  eapsCreatedOrMaintained: '',
  concussionBaselineTests: '',
  policyComplianceActivities: '',
  policyComplianceNotes: '',

  // Equipment & Facilities
  equipmentInventoryValue: '',
  equipmentItemsManaged: '',

  // Education & Mentorship
  educationProgramsDelivered: '',
  educationAttendeesTotal: '',
  athletesMentored: '',

  // Coordination & Administration
  physicianMeetings: '',
  insuranceClaimsProcessed: '',
  medicalRecordsMaintained: '',
  adminNotes: '',
}

function Field({ label, hint, helper, children }) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-gray-700">
        {label}
        {hint && <span className="text-gray-400 font-normal ml-1">{hint}</span>}
      </label>
      {helper && (
        <p className="text-xs text-gray-500 leading-relaxed">{helper}</p>
      )}
      {children}
    </div>
  )
}

function NumberInput({ value, onChange, placeholder, prefix }) {
  return (
    <div className="relative mt-1">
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

function TextArea({ value, onChange, placeholder }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      rows={3}
      className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
    />
  )
}

export default function OperationalValueForm() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('at_operational_value')
    return saved ? { ...INITIAL_DATA, ...JSON.parse(saved) } : INITIAL_DATA
  })
  const [saved, setSaved] = useState(false)

  function handleChange(field, value) {
    setData(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('at_operational_value', JSON.stringify(data))
    setSaved(true)
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto py-8 px-4 space-y-8">

      <div>
        <p className="text-sm text-gray-500">
          Most of what athletic trainers do never appears in a treatment log. This section captures the
          operational work — programs built, compliance maintained, coordination done — that makes the
          whole system run. Document it here so it stops being invisible.
        </p>
      </div>

      {/* Coverage & Availability */}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Coverage &amp; Availability
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="Coverage hours per week"
            helper="Total hours on-site for practices, games, and open clinic — not just time actively treating someone. Administrators routinely underestimate this number, which directly affects workload and liability arguments."
          >
            <NumberInput
              value={data.coverageHoursPerWeek}
              onChange={v => handleChange('coverageHoursPerWeek', v)}
              placeholder="e.g. 50"
            />
          </Field>

          <Field
            label="On-call hours per week"
            hint="(outside scheduled hours)"
            helper="Hours you're reachable for athlete questions, injury follow-ups, or emergencies outside your official schedule. Common but rarely counted in compensation discussions."
          >
            <NumberInput
              value={data.onCallHoursPerWeek}
              onChange={v => handleChange('onCallHoursPerWeek', v)}
              placeholder="e.g. 10"
            />
          </Field>
        </div>
      </section>

      {/* Protocols, Safety & Compliance */}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Protocols, Safety &amp; Compliance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="Clinical protocols created or updated"
            hint="(per year)"
            helper="Written protocols for concussion management, heat illness, emergency response, return-to-play, etc. Each one represents hours of work and protects the institution legally — this is specialized knowledge most employers couldn't recreate without you."
          >
            <NumberInput
              value={data.protocolsCreated}
              onChange={v => handleChange('protocolsCreated', v)}
              placeholder="e.g. 4"
            />
          </Field>

          <Field
            label="Emergency Action Plans created or maintained"
            helper="Written EAPs for venues and sport-specific scenarios. Required by many state laws and accreditation bodies. Your authorship and maintenance of these is a direct liability-reduction service to your employer — often worth tens of thousands in legal exposure avoided."
          >
            <NumberInput
              value={data.eapsCreatedOrMaintained}
              onChange={v => handleChange('eapsCreatedOrMaintained', v)}
              placeholder="e.g. 8"
            />
          </Field>

          <Field
            label="Concussion baseline tests administered"
            hint="(per year)"
            helper="ImPACT, SCAT, or similar neurocognitive assessments. Each test takes 20–30 minutes to administer and interpret. Baseline testing programs are an institutional asset — they reduce liability, satisfy state mandates, and enable evidence-based return-to-play decisions."
          >
            <NumberInput
              value={data.concussionBaselineTests}
              onChange={v => handleChange('concussionBaselineTests', v)}
              placeholder="e.g. 150"
            />
          </Field>

          <Field
            label="Policy compliance activities"
            hint="(number of projects or initiatives)"
            helper="Work tied to regulatory or institutional compliance: Title IX documentation, HIPAA practices, state licensure reporting, BOC CEU requirements, or accreditation preparation. Hard to quantify but high-value to risk management."
          >
            <NumberInput
              value={data.policyComplianceActivities}
              onChange={v => handleChange('policyComplianceActivities', v)}
              placeholder="e.g. 3"
            />
          </Field>
        </div>

        <Field
          label="Notes on compliance work"
          hint="(optional)"
          helper="Any specific compliance projects worth naming — e.g., 'Led NATA Safe Sport training for all coaching staff' or 'Updated heat illness protocols to meet new state guidelines.'"
        >
          <TextArea
            value={data.policyComplianceNotes}
            onChange={v => handleChange('policyComplianceNotes', v)}
            placeholder="e.g. Rewrote the department's heat illness emergency protocol to align with updated NATA guidelines. Led CPR/AED recertification for 22 coaches."
          />
        </Field>
      </section>

      {/* Equipment & Facilities */}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Equipment &amp; Facilities
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="Athletic training equipment inventory value"
            helper="Estimated replacement value of equipment you manage: modalities, bracing supplies, emergency kit, diagnostic tools, etc. Framing yourself as a steward of significant institutional assets shifts how administration thinks about your role."
          >
            <NumberInput
              value={data.equipmentInventoryValue}
              onChange={v => handleChange('equipmentInventoryValue', v)}
              placeholder="e.g. 35000"
              prefix="$"
            />
          </Field>

          <Field
            label="Distinct equipment items managed"
            hint="(approximate)"
            helper="Number of individual pieces of equipment or supply categories you're responsible for ordering, maintaining, and tracking. Useful alongside inventory value to show management complexity."
          >
            <NumberInput
              value={data.equipmentItemsManaged}
              onChange={v => handleChange('equipmentItemsManaged', v)}
              placeholder="e.g. 120"
            />
          </Field>
        </div>
      </section>

      {/* Education & Mentorship */}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Education &amp; Mentorship
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="Education programs or trainings delivered"
            hint="(per year)"
            helper="Presentations, workshops, and trainings you led for coaches, athletes, parents, or staff — CPR/AED certification, injury prevention seminars, nutrition talks, mental health first aid, etc. Each one is a service your employer would otherwise pay an outside vendor to deliver."
          >
            <NumberInput
              value={data.educationProgramsDelivered}
              onChange={v => handleChange('educationProgramsDelivered', v)}
              placeholder="e.g. 6"
            />
          </Field>

          <Field
            label="Total attendees across education programs"
            helper="Combined headcount across all trainings and programs. A larger number here amplifies the impact of the program count above."
          >
            <NumberInput
              value={data.educationAttendeesTotal}
              onChange={v => handleChange('educationAttendeesTotal', v)}
              placeholder="e.g. 180"
            />
          </Field>

          <Field
            label="Athletes or students formally mentored"
            helper="Student athletic trainers, athletic training students on clinical rotation, or athletes you've guided through career-altering injury and recovery. Mentorship signals professional leadership and retention of institutional knowledge — often considered in academic and collegiate settings."
          >
            <NumberInput
              value={data.athletesMentored}
              onChange={v => handleChange('athletesMentored', v)}
              placeholder="e.g. 4"
            />
          </Field>
        </div>
      </section>

      {/* Coordination & Administration */}
      <section className="space-y-5">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Coordination &amp; Administration
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field
            label="Physician coordination meetings"
            hint="(per year)"
            helper="Scheduled case reviews, pre-season meetings, or ongoing consultations with team physicians, orthopedists, or other providers. This is healthcare team coordination that most employers don't track — but it directly affects care quality and physician satisfaction."
          >
            <NumberInput
              value={data.physicianMeetings}
              onChange={v => handleChange('physicianMeetings', v)}
              placeholder="e.g. 24"
            />
          </Field>

          <Field
            label="Insurance claims processed"
            hint="(per year)"
            helper="Claims filed or facilitated on behalf of athletes — secondary insurance, workers comp, school/district insurance policies. This is skilled administrative work that saves athletes and families significant time and money, and protects the institution from billing errors."
          >
            <NumberInput
              value={data.insuranceClaimsProcessed}
              onChange={v => handleChange('insuranceClaimsProcessed', v)}
              placeholder="e.g. 30"
            />
          </Field>

          <Field
            label="Active medical records maintained"
            helper="Athlete files, SOAP notes, injury logs, and treatment records you're responsible for creating and maintaining. Medical records are both a legal requirement and a continuity-of-care asset — the number signals documentation workload and institutional compliance."
          >
            <NumberInput
              value={data.medicalRecordsMaintained}
              onChange={v => handleChange('medicalRecordsMaintained', v)}
              placeholder="e.g. 250"
            />
          </Field>
        </div>

        <Field label="Additional administrative notes" hint="(optional)">
          <TextArea
            value={data.adminNotes}
            onChange={v => handleChange('adminNotes', v)}
            placeholder="e.g. Serve as department liaison to school nurse and district risk manager. Built and maintain the team's injury tracking spreadsheet used by coaching staff."
          />
        </Field>
      </section>

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 pb-8">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Save Operational Value
        </button>
        {saved && (
          <span className="text-sm text-green-600 font-medium">Operational value saved.</span>
        )}
      </div>

    </form>
  )
}
