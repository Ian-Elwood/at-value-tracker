import { useState } from 'react'
import ProfileForm from './components/ProfileForm'
import ClinicalOutcomesForm from './components/ClinicalOutcomesForm'
import FinancialImpactForm from './components/FinancialImpactForm'
import OperationalValueForm from './components/OperationalValueForm'
import MarketBenchmarks from './components/MarketBenchmarks'

const TABS = [
  { id: 'profile', label: 'Profile & Credentials' },
  { id: 'clinical', label: 'Clinical Outcomes' },
  { id: 'financial', label: 'Financial Impact' },
  { id: 'operational', label: 'Operational Value' },
  { id: 'benchmarks', label: 'Market Benchmarks' },
]

const BUILT_TABS = new Set(['profile', 'clinical', 'financial', 'operational', 'benchmarks'])

export default function App() {
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 pt-5 pb-0">
          <div className="mb-4">
            <h1 className="text-xl font-bold text-gray-900">AT Value Tracker</h1>
            <p className="text-xs text-gray-500 mt-0.5">Know your worth. Negotiate with data.</p>
          </div>
          <nav className="flex gap-1 overflow-x-auto -mx-4 px-4">
            {TABS.map(tab => {
              const isBuilt = BUILT_TABS.has(tab.id)
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => isBuilt && setActiveTab(tab.id)}
                  disabled={!isBuilt}
                  className={`whitespace-nowrap px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                    isActive
                      ? 'border-blue-600 text-blue-600'
                      : isBuilt
                        ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        : 'border-transparent text-gray-300 cursor-not-allowed'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>
      </header>

      <main>
        {activeTab === 'profile' && <ProfileForm />}
        {activeTab === 'clinical' && <ClinicalOutcomesForm />}
        {activeTab === 'financial' && <FinancialImpactForm />}
        {activeTab === 'operational' && <OperationalValueForm />}
        {activeTab === 'benchmarks' && <MarketBenchmarks />}
      </main>
    </div>
  )
}
