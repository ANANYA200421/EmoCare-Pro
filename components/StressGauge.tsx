'use client'
export default function StressGauge({ data }: any){
  const score = data?.stress ?? 40
  const label = data?.label ?? 'Normal'
  const len = Math.min(160, Math.round(score*1.6))
  return (
    <div className="text-center">
      <div className="text-slate-400">Current Stress</div>
      <svg width="180" height="90" viewBox="0 0 180 90" className="mx-auto my-4">
        <path d="M 10 80 A 80 80 0 0 1 170 80" stroke="#0b1220" strokeWidth="18" fill="none" />
        <path d={`M 10 80 A 80 80 0 0 1 ${10 + len} 80`} stroke="#ffb86b" strokeWidth="12" fill="none" strokeLinecap="round"/>
      </svg>
      <div className="font-semibold text-lg">{label}</div>
      <div className="text-slate-400">{score} score</div>
    </div>
  )
}
