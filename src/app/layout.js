import "./globals.css";

const siteUrl = "https://gyanjourney.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Gyan Journey",  
    template: "%s | Gyan Journey",
  },
  description:
    "GyanJourney is a Marathi spiritual podcast sharing authentic knowledge on Sanatan Dharma, Bhagavad Gita, Ramayana, Mahabharata, Ayurveda, Astrology, Numerology, Vastu, Swami Samarth, Dattatreya, Vitthal Bhakti, temple history, Vedic philosophy, Indian culture, meditation, self-growth, and spiritual education through easy-to-understand podcasts and articles.",
  keywords: [
  "Gyan Journey",
  "Marathi Spiritual Podcast",
  "Marathi Podcast",
  "Spiritual Podcast Marathi",
  "Spiritual Podcast India",
  "Sanatan Dharma",
  "Sanatan Dharma Marathi",
  "Hindu Dharma",
  "GyanJourney",
  "Hindu Spirituality",
  "Vedic Knowledge",
  "Vedic Wisdom",
  "Vedic Culture",
  "Vedic Science",
  "Indian Spirituality",
  "Indian Culture",
  "Ancient Indian Wisdom",
  "Bhagavad Gita",
  "Bhagavad Gita Marathi",
  "Bhagavad Gita Podcast",
  "Bhagavad Gita Explained",
  "Gita Lessons",
  "Krishna Teachings",
  "Lord Krishna",
  "Ramayana",
  "Ramayana Marathi",
  "Mahabharata",
  "Mahabharata Stories",
  "Puranas",
  "Hindu Mythology",
  "Upanishads",
  "Vedas",
  "Vedic Philosophy",
  "Ayurveda",
  "Ayurveda Marathi",
  "Ayurveda Podcast",
  "Natural Healing",
  "Ayurvedic Lifestyle",
  "Yoga Philosophy",
  "Meditation Marathi",
  "Meditation Podcast",
  "Mindfulness Marathi",
  "Spiritual Growth",
  "Self Realization",
  "Inner Peace",
  "Positive Thinking Marathi",
  "Life Lessons Marathi",
  "Motivational Podcast Marathi",
  "Marathi Motivation",
  "Marathi Inspirational Talks",
  "Marathi Knowledge",
  "Marathi Educational Podcast",
  "Marathi Learning",
  "Marathi Culture",
  "Marathi Heritage",
  "Marathi History",
  "Temple History",
  "Temple History Maharashtra",
  "Ancient Temples India",
  "Hindu Temples",
  "Jyotirlinga",
  "Ashtavinayak",
  "Pandharpur Wari",
  "Vitthal Wari",
  "Vitthal Bhakti",
  "Swami Samarth",
  "Swami Samarth Podcast",
  "Dattatreya",
  "Dattatreya Podcast",
  "Sai Baba Teachings",
  "Shiv Mahapuran",
  "Shiva Stories",
  "Ganpati Stories",
  "Hanuman Stories",
  "Devi Mahatmya",
  "Navratri Special",
  "Festivals of India",
  "Hindu Festivals",
  "Astrology",
  "Astrology Marathi",
  "Astrology Podcast",
  "Vedic Astrology",
  "Kundli",
  "Horoscope Marathi",
  "Numerology",
  "Numerology Marathi",
  "Numerology Podcast",
  "Vastu",
  "Vastu Marathi",
  "Vastu Tips",
  "Spiritual Education",
  "Spiritual Talks",
  "Daily Spiritual Quotes",
  "Marathi Devotional",
  "Bhakti Podcast",
  "Religious Podcast Marathi",
  "Sanatan Knowledge",
  "Indian Philosophy",
  "Maharashtra Spiritual Places",
  "Marathi Devotional Stories",
  "Authentic Spiritual Knowledge",
  "Marathi Dharma Podcast",
  "Marathi Religious Knowledge"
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
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap"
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
