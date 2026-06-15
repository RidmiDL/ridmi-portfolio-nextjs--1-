export default function TerminalWindow({ title = 'zsh', children, className = '' }) {
  return (
    <div className={`term ${className}`}>
      <div className="term-bar">
        <span className="term-dot bg-[#FF5F57]" />
        <span className="term-dot bg-[#FEBC2E]" />
        <span className="term-dot bg-[#28C840]" />
        <span className="ml-2 text-xs text-muted">{title}</span>
      </div>
      <div className="p-4 text-sm leading-relaxed">{children}</div>
    </div>
  )
}
