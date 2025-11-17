'use client'
import { useState } from 'react'
const initial=[{id:'esp32-1',name:'Wearable 1',connected:true,battery:87,last:'2 mins ago'},{id:'esp32-2',name:'Wearable 2',connected:false,battery:0,last:'10 hours ago'}]
export default function DeviceList(){
  const [devices,setDevices]=useState(initial)
  function toggle(id){ setDevices(devices.map(d=>d.id===id?{...d,connected:!d.connected,last:'now'}:d)) }
  return (
    <div>
      <ul className="space-y-3">
        {devices.map(d=>(
          <li key={d.id} className="flex items-center justify-between p-4 border rounded bg-[#071226]">
            <div>
              <div className="font-semibold">{d.name}</div>
              <div className="text-slate-400 text-sm">{d.id} • Battery: {d.battery}%</div>
              <div className="text-slate-400 text-sm">Last sync: {d.last}</div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`px-3 py-1 rounded ${d.connected ? 'bg-green-600' : 'bg-gray-600'}`}>{d.connected?'Connected':'Offline'}</div>
              <button onClick={()=>toggle(d.id)} className="px-3 py-1 bg-cyan-600 rounded">Toggle</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
