import Icon from './Icon'
import Image from 'next/image'
import SmoothLink from './SmoothLink'

export default function Footer({ channel, socials }) {
  return (
    <footer className="gj-footer">
      <div className="container">
        <div className="gj-footer-grid">
          <div className="gj-footer-col">
            <SmoothLink href="#hero" className="gj-brand gj-footer-brand">
              <Image src={channel.logo} alt={`${channel.name} logo`} width={72} height={72} priority />
              {channel.name}
            </SmoothLink>
            <p className="gj-footer-copy">{channel.tagline}</p>
          </div>

          <div className="gj-footer-col gj-footer-col-center">
            <ul className="gj-footer-links">
              <li><SmoothLink href="#about">About</SmoothLink></li>
              <li><SmoothLink href="#videos">Videos</SmoothLink></li>
              <li><SmoothLink href="#stats">Stats</SmoothLink></li>
              <li><SmoothLink href="#contact">Contact</SmoothLink></li>
            </ul>
          </div>

          <div className="gj-footer-col gj-footer-col-end">
            <div className="gj-social-row gj-social-row-sm">
              {socials.map((social) => (
                <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="gj-social-icon" aria-label={social.name}>
                  <Icon name={social.icon} size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <hr className="gj-footer-rule" />

        <p className="gj-footer-bottom">
          &copy; {new Date().getFullYear()} {channel.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
