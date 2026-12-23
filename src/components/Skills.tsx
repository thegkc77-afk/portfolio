import { Reveal } from './Reveal'

const ROWS = [
  { g: 'Front-end', items: ['React', 'TypeScript', 'Tailwind', 'Vite', 'React Router'], p: 'Scravix, BlogNest, TripNivesh, VIP Furniture' },
  { g: 'Back-end', items: ['Node', 'Express', 'MongoDB', 'Mongoose', 'JWT', 'Zod', 'Socket.IO'], p: 'Scravix, BlogNest, VibeMatch' },
  { g: 'Mobile', items: ['React Native', 'Expo'], p: 'VibeMatch' },
  { g: 'Tools', items: ['Git', 'GitHub Actions', 'Vercel', 'Cloudinary'], p: 'Every project' },
]

export function Skills() {
  return (
    <section className="skills" id="stack">
      <div className="wrap">
        <div className="skills-head">
          <div className="sec-label">
            <span className="n">01</span> Stack
          </div>
        </div>
        <dl className="skill-rows">
          {ROWS.map((r, i) => (
            <Reveal key={r.g} delay={i * 0.06} y={16} margin="0px 0px -8% 0px">
              <div className="skill-row">
                <dt>{r.g}</dt>
                <div className="items">
                  {r.items.map((it) => (
                    <span key={it}>{it}</span>
                  ))}
                </div>
                <div className="proof">Proven in {r.p}</div>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
