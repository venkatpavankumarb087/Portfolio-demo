// Edit this file to update your portfolio.
const portfolio = {
  resume: '', // Example: './resume.pdf'
  skills: [],
  achievements: [],
  contacts: [
    { label: 'Email', url: 'mailto:venkatpavankumarb087@gmail.com' },
    { label: 'GitHub', url: 'https://github.com/venkatpavankumarb087' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/venkatpavankumarb087/' },
    { label: 'Call', url: 'tel:+917416238158' }
  ],
  projects: [
    {
      name: 'Website Organizer',
      context: 'Personal project',
      description: 'I built a basic website from scratch with AI during my summer break before B.Tech. I wanted to understand the structure of a website, and I still use it to practice what I learn.',
      tags: ['Web development', 'AI-assisted learning'],
      label: 'Open website',
      url: 'https://venkatpavankumarb087.github.io/Website-Organizer/',
      art: 'organizer',
      image: './images/website-organizer-home.png',
      imageAlt: 'Website Organizer homepage screenshot'
    },
    {
      name: 'CropVision',
      context: 'Two-day team project · Design Thinking',
      description: 'Our team built this AI-assisted farming platform for a workshop. It brings together crop recommendations, disease detection, smart irrigation, weather, crop lifecycle tracking, and farm finances. It supports Telugu, Hindi, and English.',
      tags: ['Agriculture', 'Gemini API', 'Multilingual'],
      label: 'Open website',
      url: 'https://cropvision-ai.ai.studio/',
      art: 'crop',
      image: './images/cropvision-home.png',
      imageAlt: 'CropVision homepage screenshot'
    }
  ]
};
