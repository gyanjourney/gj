import Reveal from './Reveal'
import Icon from './Icon'

export default function About({ about, channel }) {
  return (
    <section id="about" className="gj-section">
      <div className="container">
        <Reveal as="p" className="gj-eyebrow">{"About us"}</Reveal>
        <Reveal as="h2" className="gj-section-title">About {channel.name}</Reveal>

        <div className="gj-about-grid">
          <Reveal className="gj-about-col">
            <p className="gj-lead">{about.intro}</p>

            <div className="gj-mission-card">
              <Icon name="target" size={22} />
              <div>
                <h3 className="gj-card-heading">Mission</h3>
                <p className="mb-0">{about.mission}</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="gj-about-col">
            <div className="gj-glass-card gj-learn-card">
              <h3 className="gj-card-heading mb-3">What you&apos;ll Discover</h3>
              <ul className="gj-learn-list">
                {about.learn.map((item) => (
                  <li key={item.text}>
                    <Icon name={item.icon} size={18} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
