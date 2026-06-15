import TerminalWindow from './TerminalWindow'
import Reveal from './Reveal'

const focus = [
  'Writing test plans & test cases',
  'Manual & automated UI testing',
  'Building responsive interfaces',
  'Debugging with the browser DevTools',
]

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 max-w-6xl mx-auto px-6 md:px-10">
      <Reveal>
        <p className="eyebrow mb-3">About</p>
        <h2 className="font-body font-bold text-3xl md:text-4xl mb-12">
          About me
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <Reveal>
          <TerminalWindow title="about-me.json">
            <pre className="whitespace-pre-wrap">
{`{
  "name": "Ridmi Liyanage",
  "role": "Software Engineering Undergraduate",
  "focus": ["Quality Assurance", "Frontend Development"],
  "based_in": "Sri Lanka",
  "status": "open_to_internships",
  "currently_learning": [
    "Test automation (Selenium / Playwright)",
    "React & Next.js"
  ]
}`}
            </pre>
          </TerminalWindow>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <p className="text-muted leading-relaxed">
            I&apos;m an undergraduate Software Engineering student with a particular interest
            in <span className="text-ink">quality assurance</span> — I like understanding how
            software is supposed to behave, then methodically checking where it doesn&apos;t.
            That same attention to detail carries into my{' '}
            <span className="text-ink">frontend work</span>, where I focus on building
            interfaces that are not just functional, but consistent, accessible, and pleasant
            to use across devices.
          </p>

          <p className="text-muted leading-relaxed">
            I&apos;m currently looking for an{' '}
            <span className="text-cyan">internship</span> where I can apply what I&apos;ve
            learned, work alongside experienced engineers, and grow as both a tester and a
            developer.
          </p>

          <div>
            <p className="font-mono text-sm text-cyan mb-3">// what I spend most time on</p>
            <ul className="space-y-2">
              {focus.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted">
                  <span className="text-pass font-mono mt-0.5">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
