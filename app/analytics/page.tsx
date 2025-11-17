'use client'
import WeeklyAnalytics from '@/components/WeeklyAnalytics'
import MonthlyStressChart from '@/components/MonthlyStressChart'
import MoodRing from '@/components/MoodRing'
import StressGauge from '@/components/StressGauge'

export default function AnalyticsPage() {
  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold mb-6">Analytics Dashboard</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 glass-card p-6 rounded-xl">
          <WeeklyAnalytics />
        </div>

        <div className="glass-card p-6 rounded-xl">
          <StressGauge />
        </div>
      </div>

      <div className="glass-card p-6 rounded-xl">
        <MonthlyStressChart />
      </div>

      <div className="mt-6">
        <MoodRing />
      </div>
    </div>
  )
}
