// All "content" for the site lives here as plain JS — edit this one file
// to update copy, videos, categories, stats, or social links.

export const channel = {
  name: 'Gyan Journey',
  tagline: 'Authentic Spiritual Knowledge in Marathi',
  desc:"Discover authentic Marathi conversations with renowned experts on Sanatan Dharma, Bhagavad Gita, Ayurveda, Astrology, Numerology, Vastu, temple history, and India's rich spiritual heritage.",
  // tagline: 'Ancient wisdom, modern insight.',
  // desc: 'A YouTube channel exploring spirituality and modern science through thoughtful conversations, clear explanations, and practical inspiration.',
  logo: '/images/gj_logo.png',
  youtubeUrl: 'https://youtube.com/@Gyanjourney',
  email: 'gyanjourneywithus@gmail.com',
}

export const about = {
  intro:
  'Gyanjourney is a Marathi spiritual media platform focused on preserving and sharing India\'s timeless wisdom through meaningful conversations. We invite scholars, spiritual teachers, astrologers, Ayurveda experts, and experienced practitioners to share authentic knowledge that inspires and educates people of all ages.',
    // 'Gyan Journey is a digital platform dedicated to knowledge, curiosity, and lifelong learning. We simplify complex topics across history, science, technology, culture, psychology, and more, making them engaging, reliable, and easy to understand.',
  mission:
  'To preserve, promote, and simplify India\'s spiritual heritage through authentic podcasts, educational content, and meaningful storytelling.',
    // 'To  inspire people to explore, learn, and grow by sharing meaningful knowledge that sparks curiosity and broadens perspectives.',
  learn: [
    { icon: 'Shell', text: 'Spirituality & Philosophy' },
    { icon: 'briefcase-business', text: 'Business & Entrepreneurship' },
    { icon: 'heart', text: 'Ayurveda & Holistic Wellness' },
    { icon: 'landmark', text: 'Temple History & Spiritual Heritage' },
    { icon: 'lightbulb', text: 'Psychology & Human Behavior' },
    { icon: 'bot', text: 'Artificial Intelligence & Innovation' },
    {icon: 'mic', text: 'Podcasts, Articles & Documentaries' },
    
  ],
}

// Replace `id` with real YouTube video IDs.
export const videos = [
  {
    id: 'HRhu-x4alWs',
    title: 'गुळवणी महाराजांची परंपरा आजही जिवंत आहे, कशी? जाणून घ्या! गुरू गेल्यानंतर गुरुतत्त्व टिकते तरी कसे?',
    duration: '38:40',
    // description: 'एक परिचय: गूळवणी परंपरेचे इतिहास आणि आधुनिक जीवनातील महत्त्व.'
  },
  {
    id: 'RLr9die0b0Y',
    title: 'तुम्हाला हि साधना करून सिद्धी हवी आहे का? Reality of साधना & साधक',
    duration: '33:51',
    // description: 'साधनेचा व्यावहारिक अर्थ, अपेक्षा आणि खऱ्या परिणामांविषयी स्पष्ट चर्चा.'
  },
  {
    id: 'eF8AkgknEOY',
    title: 'मृत्यु नंतर मोक्ष कसा मिळतो? | Hindu Death Rituals EXPOSED ',
    duration: '37:30',
    // description: 'हिंदू मृत्यू संस्कारांचा भावनिक व अध्यात्मिक अर्थ व त्यांचे पारंपरिक तत्त्व.'
  },
  {
    id: 'wsC3hwoD9oA',
    title: "श्रीगुरुचरित्राचे उगमस्थान: श्री क्षेत्र कडगंचीचा गूढ इतिहास",
    duration: '54:47',
    // description: 'श्रीगुरुचरित्राशी संबंधित ऐतिहासिक आणि सांस्कृतिक संदर्भांचा अन्वेषण.'
  },
  {
    id: 'T-iTqJEb_8E',
    title: "श्री शंकर महाराजांची अगाध लीला: पप्पाजी पुराणिक यांचा साक्षात्कार आणि अनुभव",
    duration: '01:08:27',
    // description: 'शंकर महाराजांच्या अनुभव व त्यांच्या शिक्षेचा सखोल आढावा.'
  },
  {
    id: 'bKlV8HsWCw0',
    title: '5 मंत्र जो आपको शाबरी मंत्र विद्या में मास्टर बना सकते हैं ',
    duration: '25:58',
    // description: 'सोप्या पद्धतीने मंत्रसाधनेचे परिचय व त्वरित सरावासाठी टिप्स.'
  },
]

// Categories removed — this site version does not display categories

export const stats = [
  { target: 55700, suffix: '', label: 'Subscribers', icon: 'Users' },
  { target: 470, suffix: '', label: 'Total Videos', icon: 'Play' },
  { target: 13694664, suffix: '', label: 'Total Views', icon: 'Eye' },
]

export const testimonials = [
  {
    quote:
      'Every episode feels carefully researched and deeply human. Gyan Journey helped me connect scientific ideas with everyday spirituality.',
    name: 'Deepa M.',
    // role: 'Long-term viewer',
  },
  {
    quote:
      'The channel strikes the perfect balance between modern science and spiritual wisdom. Clear, calm, and incredibly relevant.',
    name: 'Rohit S.',
    // role: 'Curious learner',
  },
  {
    quote:
      'I love the thoughtful pacing and practical insights. These videos are excellent for anyone seeking grounded, meaningful content.',
    name: 'Aarti P.',
    // role: 'Community member',
  },
]

export const socials = [
  { icon: 'youtube', name: 'YouTube', url: channel.youtubeUrl },
  { icon: 'instagram', name: 'Instagram', url: 'https://instagram.com/gyanjourney' },
  { icon: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/Gyanjourny' },
  // { icon: 'linkedin', name: 'LinkedIn', url: 'https://linkedin.com/company/gyanjourney' },
  // { icon: 'github', name: 'GitHub', url: 'https://github.com/gyanjourney' },
]

export const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#videos', label: 'Videos' },
  { href: '#stats', label: 'Stats' },
  { href: '#contact', label: 'Contact' },
]
