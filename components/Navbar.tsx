'use client'
import Link from 'next/link'
export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-700">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-3">
          <span className="text-xl">🌈</span>
          <Link href="/" className="text-2xl font-bold">EmoCare</Link>
        </div>

        <div className="space-x-4">
          <Link href="/" className="text-slate-300 hover:text-white">Home</Link>
          <Link href="/analytics" className="text-slate-300 hover:text-white">Analytics</Link>
          <Link href="/devices" className="text-slate-300 hover:text-white">Devices</Link>
          <Link href="/contact" className="text-slate-300 hover:text-white">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
