import { useState } from 'react'

const SETTINGS = [
  'High School',
  'Collegiate',
  'Professional Sports',
  'Clinic / Outpatient',
  'Industrial / Occupational',
  'Military',
  'Performing Arts',
]

const DEGREE_LEVELS = ["Bachelor's", "Master's", "Doctorate"]

const EXPERIENCE_RANGES = [
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  '5–10 years',
  '10+ years',
]

const EMPLOYMENT_TYPES = ['Full-Time', 'Part-Time', 'Contract / Per Diem']

const SPECIALIZATIONS = [
  'Orthopedic Injury Management',
  'Concussion Management',
  'Strength & Conditioning',
  'Emergency Care / First Response',
  'Rehabilitation',
  'Manual Therapy',
  'Sports Nutrition',
  'Mental Health & Wellness',
  'Physician Extender Duties',
  'Taping & Bracing',
]

const INITIAL_PROFILE = {
  name: '',
  bocCertified: true,
  certificationNumber: '',
  yearsExperience: '',
  degreeLevel: '',
  setting: '',
  employmentType: '',
  state: '',
  salary: '',
  specializations: [],
}

export default function ProfileForm() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('at_profile')
    return saved ? JSON.parse(saved) : INITIAL_PROFILE
  })
  const [saved, setSaved] = useState(false)

  function handleChange(field, value) {
    setProfile(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  function toggleSpecialization(spec) {
    setProfile(prev => {
      const has = prev.specializations.includes(spec)
      return {
        ...prev,
        specializations: has
          ? prev.specializations.filter(s => s !== spec)
          : [...prev.specializations, spec],
      }
    })
    setSaved(false)
  }

  function handleSave(e) {
    e.preventDefault()
    localStorage.setItem('at_profile', JSON.stringify(profile))
    setSaved(true)
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto py-8 px-4 space-y-8">

      {/* About You */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          About You
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={e => handleChange('name', e.target.value)}
              placeholder="Jane Smith, ATC"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Degree Level</label>
            <select
              value={profile.degreeLevel}
              onChange={e => handleChange('degreeLevel', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select degree</option>
              {DEGREE_LEVELS.map(d => <option key={d}>{d}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Years of Experience</label>
            <select
              value={profile.yearsExperience}
              onChange={e => handleChange('yearsExperience', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select range</option>
              {EXPERIENCE_RANGES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
        </div>
      </section>

      {/* BOC Credentials */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          BOC Credentials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">BOC Certified?</label>
            <div className="flex gap-6">
              {['Yes', 'No'].map(opt => (
                <label key={opt} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="bocCertified"
                    checked={profile.bocCertified === (opt === 'Yes')}
                    onChange={() => handleChange('bocCertified', opt === 'Yes')}
                    className="accent-blue-600"
                  />
                  {opt}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              BOC Certification Number{' '}
              <span className="text-gray-400 font-normal">(optional)</span>
            </label>
            <input
              type="text"
              value={profile.certificationNumber}
              onChange={e => handleChange('certificationNumber', e.target.value)}
              placeholder="e.g. 1234567"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Work Setting */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Your Work Setting
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Primary Setting</label>
            <select
              value={profile.setting}
              onChange={e => handleChange('setting', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select setting</option>
              {SETTINGS.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Employment Type</label>
            <select
              value={profile.employmentType}
              onChange={e => handleChange('employmentType', e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select type</option>
              {EMPLOYMENT_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <input
              type="text"
              value={profile.state}
              onChange={e => handleChange('state', e.target.value)}
              placeholder="e.g. California"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Current Annual Salary
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
              <input
                type="number"
                value={profile.salary}
                onChange={e => handleChange('salary', e.target.value)}
                placeholder="48000"
                min="0"
                className="w-full border border-gray-300 rounded-lg pl-7 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2">
          Specializations
        </h2>
        <p className="text-sm text-gray-500">Select all areas that apply to your practice.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {SPECIALIZATIONS.map(spec => (
            <label
              key={spec}
              className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <input
                type="checkbox"
                checked={profile.specializations.includes(spec)}
                onChange={() => toggleSpecialization(spec)}
                className="rounded accent-blue-600"
              />
              <span className="text-sm text-gray-700">{spec}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Save */}
      <div className="flex items-center gap-4 pt-2 pb-8">
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors"
        >
          Save Profile
        </button>
        {saved && (
          <span className="text-sm text-green-600 font-medium">Profile saved.</span>
        )}
      </div>

    </form>
  )
}
