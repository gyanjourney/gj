'use client'
import Reveal from './Reveal'
import Image from 'next/image'

const col1 = [
  { src: '/images/comments/c1.jpeg',  w: 1080, h: 509 },
  { src: '/images/comments/c5.jpeg',  w: 1080, h: 372 },
  { src: '/images/comments/c9.jpeg',  w: 1079, h: 377 },
  { src: '/images/comments/c3.jpeg',  w: 1080, h: 609 },
]

const col2 = [
  { src: '/images/comments/c2.jpeg',  w: 1080, h: 770 },
  { src: '/images/comments/c10.jpeg', w: 1080, h: 289 },
  { src: '/images/comments/c6.jpeg',  w: 1080, h: 585 },
  { src: '/images/comments/c4.jpeg',  w: 1080, h: 590 },
]

function Col({ imgs, cls }) {
  const doubled = [...imgs, ...imgs]
  return (
    <div className="gj-tcol-wrap">
      <div className={`gj-tcol-track ${cls}`}>
        {doubled.map((img, i) => (
          <div key={i} className="gj-tcard">
            <Image
              src={img.src}
              alt={`comment ${i + 1}`}
              width={img.w}
              height={img.h}
              className="gj-tcard-img"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="gj-section gj-tsection">
      <div className="container">
        <Reveal as="p" className="gj-eyebrow text-center">Community Love</Reveal>
        <Reveal as="h2" className="gj-section-title text-center">
          What our viewers say
        </Reveal>
        <Reveal as="p" className="gj-section-sub text-center gj-mx-auto">
          Real feedback from viewers who enjoy Gyan Journey’s thoughtful blend of spirituality and modern science.
        </Reveal>
      </div>

      <div className="gj-tgrid">
        <Col imgs={col1} cls="gj-tcol-up" />
        <Col imgs={col2} cls="gj-tcol-down" />
      </div>
    </section>
  )
}
