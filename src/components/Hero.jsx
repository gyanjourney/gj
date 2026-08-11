import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { YoutubeIcon } from "./BrandIcons";
import Reveal from "./Reveal";
import SmoothLink from "./SmoothLink";

export default function Hero({ channel }) {
  return (
    <section id="hero" className="gj-hero">
      <div className="gj-hero-grid" aria-hidden="true" />
      <div className="gj-hero-glow" aria-hidden="true" />

      <div className="container gj-hero-inner">
        {/* <Reveal className="gj-hero-logo"> */}
          {/* <div className="gj-logo-ring"> */}
            {/* <Image src={channel.logo} alt={`${channel.name} logo`} width={150} height={150} priority /> */}
          {/* </div> */}
        {/* </Reveal> */}

        <Reveal as="p" className="gj-eyebrow">
        {"Discover the Wisdom of Sanatan Dharma"}
          {/* {"A Marathi podcast exploring spirituality and modern science."} */}
        </Reveal>

        <Reveal as="h1" className="gj-hero-title">
          {channel.tagline}
        </Reveal>

        <Reveal as="p" className="gj-hero-tagline">
          {channel.desc}
        </Reveal>

        <Reveal className="gj-hero-actions">
          <a
            href={channel.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn gj-btn-primary btn-lg"
          >
            <YoutubeIcon size={18} /> Subscribe on YouTube
          </a>
          <SmoothLink href="#videos" className="btn gj-btn-ghost btn-lg">
            Watch Videos <ArrowDown size={18} />
          </SmoothLink>
        </Reveal>
      </div>

      <SmoothLink href="#about" className="gj-scroll-cue" aria-label="Scroll to About section">
        <span></span>
      </SmoothLink>
    </section>
  );
}
