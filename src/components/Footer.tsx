export function Footer() {
  return (
    <footer className="border-t border-white/06 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-white/30 font-mono">
          © {new Date().getFullYear()} Samba Siva Koki
        </p>
        <p className="text-xs text-white/20 font-mono">
          Built with Next.js + Tailwind + Spline
        </p>
      </div>
    </footer>
  )
}
