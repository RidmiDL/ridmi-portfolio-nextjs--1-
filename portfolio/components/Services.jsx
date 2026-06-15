import { Bug, Code2, LayoutTemplate, ClipboardCheck } from 'lucide-react'
import Reveal from './Reveal'

const services = [
  {
    icon: Bug,
    title: 'Manual QA Testing',
    description:
      'Writing test cases, running functional and regression tests, and tracking issues clearly so nothing slips through.',
  },
  {
    icon: Code2,
    title: 'Frontend Development',
    description:
      'Building responsive, accessible interfaces with HTML, CSS, JavaScript, and React — from layout to interaction.',
  },
  {
    icon: LayoutTemplate,
    title: 'UI Implementation',
    description:
      'Turning designs (Figma or otherwise) into pixel-aware, responsive layouts that hold up across screen sizes.',
  },
  {
    icon: ClipboardCheck,
    title: 'Bug Documentation',
    description:
      'Writing clear, reproducible bug reports with steps, expected vs. actual results, and supporting evidence.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 max-w-6xl mx-auto px-6 md:px-10">
      <Reveal>
        <p className="eyebrow mb-3">Services</p>
        <h2 className="font-body font-bold text-3xl md:text-4xl mb-3">What I can help with</h2>
        <p className="text-muted max-w-xl mb-12">
          Areas where I can contribute from day one of an internship.
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, idx) => {
          const Icon = s.icon
          return (
            <Reveal key={s.title} delay={idx * 0.08}>
              <div className="group bg-panel border border-line rounded-xl p-6 h-full hover:border-cyan/60 hover:-translate-y-1 transition-all duration-300">
                <div className="w-11 h-11 rounded-lg bg-deep border border-line flex items-center justify-center mb-5 text-cyan group-hover:shadow-glow transition-shadow">
                  <Icon size={20} />
                </div>
                <h3 className="font-body font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.description}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
