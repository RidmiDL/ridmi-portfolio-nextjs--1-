export default function Footer() {
  return (
    <footer className="border-t border-line py-8 px-6 md:px-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted">
        <p className="font-mono">
          © {new Date().getFullYear()} Ridmi Liyanage. All rights reserved.
        </p>
        <p className="font-mono text-xs">
          built with <span className="text-cyan">Next.js</span> &amp;{' '}
          <span className="text-pass">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  )
}
