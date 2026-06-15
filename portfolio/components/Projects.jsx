import { Github, ExternalLink } from 'lucide-react'
import Reveal from './Reveal'

// Replace these with your real projects — title, description, tech tags and links.
const projects = [
  {
    title: 'Project Title One',
    description:
      'Short description of the project — what it does, your role, and what you focused on (e.g. UI, testing, both).',
    tags: ['React', 'Tailwind CSS', 'Jest'],
    repo: '#',
    demo: '#',
    gradient: 'from-cyan/30 to-pass/20',
  },
  {
    title: 'Project Title Two',
    description:
      'Short description of the project — highlight any QA work, test cases written, or bugs found and fixed.',
    tags: ['JavaScript', 'Selenium', 'HTML/CSS'],
    repo: '#',
    demo: '#',
    gradient: 'from-pass/25 to-cyan/10',
  },
  {
    title: 'Project Title Three',
    description:
      'Short description of the project — mention the problem it solves and any interesting technical decisions.',
    tags: ['Next.js', 'API Testing', 'Figma'],
    repo: '#',
    demo: '#',
    gradient: 'from-cyan/20 to-panel2',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 max-w-6xl mx-auto px-6 md:px-10">
      <Reveal>
        <p className="eyebrow mb-3">Projects</p>
        <h2 className="font-body font-bold text-3xl md:text-4xl mb-3">Selected work</h2>
        <p className="text-muted max-w-xl mb-12">
          A few projects that show how I think about both building and testing software.
          Replace these with your own.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, idx) => (
          <Reveal key={p.title} delay={idx * 0.1}>
            <div className="bg-panel border border-line rounded-xl overflow-hidden h-full flex flex-col hover:border-cyan/60 transition-colors duration-300">
              <div className={`h-36 bg-gradient-to-br ${p.gradient} relative`}>
                <span className="absolute top-3 left-3 font-mono text-xs px-2 py-1 rounded bg-deep/70 border border-line text-pass">
                  status: passed
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-body font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs px-2 py-1 rounded border border-line text-cyan"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <a
                    href={p.repo}
                    className="flex items-center gap-1.5 text-muted hover:text-cyan transition-colors"
                  >
                    <Github size={16} /> Code
                  </a>
                  <a
                    href={p.demo}
                    className="flex items-center gap-1.5 text-muted hover:text-cyan transition-colors"
                  >
                    <ExternalLink size={16} /> Live
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
