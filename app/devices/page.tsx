'use client'
import DeviceList from '@/components/DeviceList'

export default function DevicesPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-4">Devices</h1>
      <p className="text-slate-300 mb-6">Manage your devices (simulated).</p>

      <div className="glass-card p-6 rounded-xl">
        <DeviceList />
      </div>
    </div>
  )
}
