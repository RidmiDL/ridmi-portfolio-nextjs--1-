import Reveal from './Reveal'

const suites = [
  {
    name: 'frontend-development.test.js',
    coverage: 85,
    items: [
      'HTML5 & semantic markup',
      'CSS3 / Tailwind CSS',
      'JavaScript (ES6+)',
      'React & Next.js',
      'Responsive & accessible UI',
    ],
  },
  {
    name: 'quality-assurance.test.js',
    coverage: 80,
    items: [
      'Manual testing & test case design',
      'Bug reporting (Jira)',
      'API testing (Postman)',
      'Regression & exploratory testing',
      'Selenium WebDriver basics',
    ],
  },
  {
    name: 'tools-and-languages.test.js',
    coverage: 75,
    items: ['Java', 'Python', 'SQL', 'Git & GitHub', 'VS Code'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 max-w-6xl mx-auto px-6 md:px-10">
      <Reveal>
        <p className="eyebrow mb-3">Skills</p>
        <h2 className="font-body font-bold text-3xl md:text-4xl mb-3">Test coverage report</h2>
        <p className="text-muted max-w-xl mb-12">
          A snapshot of where my skills currently stand — and what I&apos;m actively working to
          cover next.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {suites.map((suite, idx) => (
          <Reveal key={suite.name} delay={idx * 0.1}>
            <div className="bg-panel border border-line rounded-xl p-6 h-full flex flex-col">
              <p className="font-mono text-xs text-muted mb-1">PASS</p>
              <p className="font-mono text-sm text-cyan mb-4 break-all">{suite.name}</p>

              <ul className="space-y-2 mb-6 flex-1">
                {suite.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-ink">
                    <span className="text-pass font-mono mt-0.5">✓</span>
                    {item}
                  </li>
                ))}
              </ul>

              <div>
                <div className="flex justify-between text-xs font-mono text-muted mb-2">
                  <span>coverage</span>
                  <span className="text-pass">{suite.coverage}%</span>
                </div>
                <div className="coverage-track">
                  <div
                    className="coverage-fill"
                    style={{ width: `${suite.coverage}%` }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
