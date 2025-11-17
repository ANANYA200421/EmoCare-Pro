'use client'
import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

export default function MonthlyStressChart(){
  const ref = useRef(null)
  useEffect(()=>{
    let chart=null
    async function load(){
      const res=await fetch('/api/analytics/monthly')
      const json=await res.json()
      const d=json.data
      const ctx=ref.current.getContext('2d')
      if(chart) chart.destroy()
      chart=new Chart(ctx,{
        type:'bar',
        data:{ labels:d.labels, datasets:[{ label:'Avg Stress', data:d.avgStress, backgroundColor:'#ff6fa3' }] },
        options:{ responsive:true }
      })
    }
    load()
    return ()=>{ if(chart) chart.destroy() }
  },[])
  return <canvas ref={ref} height={200}></canvas>
}
