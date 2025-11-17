'use client'
import useSWR from 'swr'
const fetcher=url=>fetch(url).then(r=>r.json())
export default function MoodRing(){
  const { data } = useSWR('/api/analytics/mood', fetcher, { refreshInterval: 8000 })
  const d=data?.data
  const label=d?.label||'Unknown'
  const score=d?.stress||0
  return (
    <div className="flex items-center gap-6">
      <div className="w-40 h-40 rounded-full bg-gradient-to-r from-[#ffb86b] to-[#ff6bcb] flex items-center justify-center">
        <div className="w-32 h-32 rounded-full bg-[#0b1220] flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm text-slate-300">Stress</div>
            <div className="text-2xl font-bold">{label}</div>
            <div className="text-slate-400">{score} score</div>
          </div>
        </div>
      </div>

      <div>
        <div className="text-sm text-slate-300">Latest</div>
        <div className="text-xl font-semibold">HR: {d?.heart_rate ?? '--'} bpm</div>
        <div className="text-slate-400">GSR: {d?.gsr ?? '--'}</div>
        <div className="text-slate-400">SpO₂: {d?.spo2 ?? '--'}%</div>
      </div>
    </div>
  )
}
