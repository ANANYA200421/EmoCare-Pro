import { NextResponse } from 'next/server'

export async function GET() {
  const sample = {
    id: 1,
    device_id: 'esp32-1',
    heart_rate: 88,
    gsr: 0.55,
    temperature: 36.8,
    spo2: 98,
    ts: new Date().toISOString(),
  }
  // simple stress formula
  const heartScore = Math.max(0, (sample.heart_rate - 60)/100)*50
  const gsrScore = (sample.gsr||0)*1.2
  const spo2Penalty = Math.max(0, 95 - (sample.spo2||100))*2
  const stress = Math.min(100, Math.round(heartScore + gsrScore + spo2Penalty))
  const label = stress < 20 ? 'Calm' : stress < 40 ? 'Normal' : stress < 65 ? 'Stressed' : stress < 85 ? 'Highly Stressed' : 'Crisis'
  return NextResponse.json({ ok:true, data: { ...sample, stress, label } })
}
