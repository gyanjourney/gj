import "./globals.css";

const siteUrl = "https://gyanjourney.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gyan Journey",  
    template: "%s | Gyan Journey",
  },
  description:
    "Discover Gyanjourney, a leading Marathi spiritual podcast dedicated to Sanatan Dharma, Ayurveda, Astrology, Numerology, Vastu, Bhagavad Gita, temple history, and timeless Vedic wisdom through authentic conversations with renowned experts, scholars, and spiritual guides.",
  keywords: [
  "Gyanjourney",
  "Marathi Spiritual Podcast",
  "Spiritual Podcast India",
  "Marathi Podcast",
  "Sanatan Dharma Podcast",
  "Vedic Knowledge",
  "Hindu Spirituality",
  "Ayurveda Podcast",
  "Numerology Podcast",
  "Astrology Podcast",
  "Vastu Podcast",
  "Bhagavad Gita Podcast",
  "Swami Samarth Podcast",
  "Dattatreya Podcast",
  "Vitthal Wari Podcast",
  "Secondary Keywords",
  "Marathi Motivation",
  "Spiritual Talks",
  "Indian Culture",
  "Ancient Wisdom",
  "Hindu Traditions",
  "Vedic Science",
  "Dharma",
  "Meditation",
  "Self Growth",
  "Temple History",
  "Spiritual Education",
  "Marathi YouTube Channel",
  "Podcast Studio Pune",
  "Spiritual Reels",
  ],
  authors: [{ name: "Gyan Journey" }],
  creator: "Gyan Journey",
  icons: {
    icon: "/images/favicon.jpg",
  },
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Gyan Journey",
    description:
      "Discover Gyanjourney, a leading Marathi spiritual podcast dedicated to Sanatan Dharma, Ayurveda, Astrology, Numerology, Vastu, Bhagavad Gita, temple history, and timeless Vedic wisdom through authentic conversations with renowned experts, scholars, and spiritual guides..",
    siteName: "Gyan Journey",
    // images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gyan Journey",
    description: "Discover Gyanjourney, a leading Marathi spiritual podcast dedicated to Sanatan Dharma, Ayurveda, Astrology, Numerology, Vastu, Bhagavad Gita, temple history, and timeless Vedic wisdom through authentic conversations with renowned experts, scholars, and spiritual guides..",
    // images: ["/images/og-cover.jpg"],
  },
};

export const viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
