import { NextResponse } from 'next/server'
export async function GET() {
  const monthly = {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    avgStress: [10,11,12,13,12,14,15,13,14,16,15,14]
  }
  return NextResponse.json({ ok:true, data: monthly })
}
