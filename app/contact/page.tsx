export default function ContactPage() {
  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="text-slate-300 mb-6">For demo or evaluation contact: <strong>youremail@example.com</strong></p>

      <form className="space-y-4 max-w-lg">
        <div>
          <label className="block text-sm">Name</label>
          <input className="mt-1 block w-full p-2 rounded bg-slate-900 border border-slate-700" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea className="mt-1 block w-full p-2 rounded bg-slate-900 border border-slate-700" rows={4}></textarea>
        </div>
        <button className="px-4 py-2 bg-cyan-500 rounded">Send</button>
      </form>
    </div>
  )
}
