import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedVideos from "@/components/FeaturedVideos";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

import { channel, about, videos, stats, testimonials, socials } from "@/data/content";

export default function Home() {
  return (
    <>
      <Preloader />

      <Navbar channel={channel} />

      <main id="main-content">
        <Hero channel={channel} />
        <About about={about} channel={channel} />
        <FeaturedVideos videos={videos} />
        <Stats stats={stats} />
        <Testimonials />
        <Contact />
      </main>

      <Footer channel={channel} socials={socials} />
      <BackToTop />
    </>
  );
}
