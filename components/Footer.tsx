export default function Footer() {
  return (
    <footer className="mt-10 border-t border-slate-800 py-6">
      <div className="container text-slate-400">
        © {new Date().getFullYear()} EmoCare — Demo project.
      </div>
    </footer>
  )
}
