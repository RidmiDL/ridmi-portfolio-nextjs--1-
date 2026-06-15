import { Github, Linkedin, Facebook, Instagram, ArrowDown } from 'lucide-react'
import Image from 'next/image'
import TerminalWindow from './TerminalWindow'

const socials = [
  { icon: Github, href: 'https://github.com/', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://facebook.com/', label: 'Facebook' },
  { icon: Instagram, href: 'https://instagram.com/', label: 'Instagram' },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 grid-texture overflow-hidden"
    >
      {/* ambient glow */}
      <div className="absolute top-1/3 right-0 w-[420px] h-[420px] bg-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left: intro */}
        <div>
          <p className="eyebrow mb-4"></p>

          <h2 className="text-cyan font-display font-semibold text-2xl md:text-3xl mb-2">
            Hello, I&apos;m
          </h2>
          <h1 className="font-display font-bold text-5xl md:text-6xl leading-tight mb-4">
            Ridmi Liyanage
          </h1>

          <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full border border-line bg-panel font-mono text-xs text-pass">
            <span className="w-2 h-2 rounded-full bg-pass" />
            open to internships
          </div>

          <p className="text-muted text-base md:text-lg leading-relaxed max-w-xl mb-8">
            Software Engineering undergraduate specializing in{' '}
            <span className="text-ink">Quality Assurance</span> and{' '}
            <span className="text-ink">Frontend Development</span>. I enjoy breaking
            applications before users do, and building interfaces that hold up under
            real-world use.
          </p>

          <div className="flex items-center gap-4 mb-10">
            {socials.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full border border-cyan/50 text-cyan flex items-center justify-center hover:bg-cyan hover:text-deep hover:shadow-glow transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href="/Ridmi_Liyanage_CV.pdf"
              className="px-6 py-3 rounded-full bg-cyan text-deep font-medium shadow-glow border border-cyan transition-colors hover:bg-transparent hover:text-ink hover:border-line"
            >
              Download CV
            </a>
            <a
              href="#projects"
              className="px-6 py-3 rounded-full border border-cyan text-cyan font-medium shadow-glowPass transition-colors hover:bg-transparent hover:text-ink hover:border-line hover:shadow-none flex items-center gap-2"
            >
              View Work <ArrowDown size={16} />
            </a>
          </div>
        </div>

        {/* Right: photo + terminal signature */}
        <div className="relative flex justify-center md:justify-end">
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* gradient ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pass via-cyan to-cyan/30 animate-floatY" />
            {/* photo */}
            <div className="absolute inset-[10px] rounded-full overflow-hidden border-4 border-deep">
              <Image
                src="/profile.png"
                alt="Portrait of Ridmi Liyanage"
                fill
                sizes="(max-width: 768px) 288px, 384px"
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* floating terminal */}
          <TerminalWindow
            title="build — zsh"
            className="absolute -bottom-6 -left-2 md:-left-10 w-64 shadow-glowPass animate-floatY"
          >
            <p className="text-muted">$ npm run build</p>
            <p className="text-pass mt-1">✓ Compiled successfully</p>
            <p className="text-pass">✓ 0 bugs found</p>
            <p className="text-cyan mt-1">
              status: <span className="text-pass">ready for hire</span>
              <span className="inline-block w-2 h-4 bg-cyan ml-1 align-middle animate-blink" />
            </p>
          </TerminalWindow>
        </div>
      </div>
    </section>
  )
}
