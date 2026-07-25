import Reveal from './Reveal'
import StatCard from './StatCard'

export default function Stats({ stats }) {
  return (
    <section id="stats" className="gj-section gj-stats-section">
      <div className="gj-hero-glow gj-stats-glow" aria-hidden="true" />
      <div className="container">
        <Reveal as="p" className="gj-eyebrow">{"Our Impact"}</Reveal>
        <Reveal as="h2" className="gj-section-title">By The Numbers</Reveal>
        <Reveal as="p" className="gj-section-sub text-center gj-mx-auto">
          Real channel momentum and audience growth across key milestones.
        </Reveal>

        <div className="gj-stats-grid">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
