import { NextResponse } from 'next/server'
export async function GET() {
  const weekly = {
    labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
    heartRates: [72,78,82,88,85,90,101],
    stressScores: [8,11,13,15,13,17,20]
  }
  return NextResponse.json({ ok:true, data: weekly })
}
