'use client'
import { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

export default function WeeklyAnalytics(){
  const ref = useRef(null)
  useEffect(()=>{
    let chart=null
    async function load(){
      const res=await fetch('/api/analytics/weekly')
      const json=await res.json()
      const d=json.data
      const ctx=ref.current.getContext('2d')
      if(chart) chart.destroy()
      chart=new Chart(ctx,{
        type:'line',
        data:{
          labels:d.labels,
          datasets:[
            { label:'Heart Rate', data:d.heartRates, borderColor:'#40E0D0', tension:0.2 },
            { label:'Stress Score', data:d.stressScores, borderColor:'#ff6fa3', tension:0.2 }
          ]
        },
        options:{ responsive:true }
      })
    }
    load()
    return ()=>{ if(chart) chart.destroy() }
  },[])
  return <canvas ref={ref} height={200}></canvas>
}
