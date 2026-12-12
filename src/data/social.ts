import { Facebook, Github, Linkedin, Twitter, Youtube } from 'lucide-react';

/**
 * Single source of truth for social profiles and contact details.
 * Used by the footer, contact section, and structured data.
 */
export const socialLinks = [
  {
    icon: Github,
    href: 'https://github.com/joysriramsarkar',
    label: 'GitHub',
    handle: '@joysriramsarkar',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/%E0%A6%9C%E0%A7%9F%E0%A6%B6%E0%A7%8D%E0%A6%B0%E0%A7%80%E0%A6%B0%E0%A6%BE%E0%A6%AE-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0-abb282110/',
    label: 'LinkedIn',
    handle: 'in/জয়শ্রীরাম-সরকার-abb282110',
  },
  {
    icon: Youtube,
    href: 'https://www.youtube.com/channel/UC8OtTSnASKRi1qWGy-aBQZA',
    label: 'YouTube',
    handle: 'UC8OtTSnASKRi1qWGy-aBQZA',
  },
  {
    icon: Twitter,
    href: 'https://x.com/SarkarJoysriram',
    label: 'X (Twitter)',
    handle: '@SarkarJoysriram',
  },
  {
    icon: Facebook,
    href: 'https://www.facebook.com/joysriramsarkar0',
    label: 'Facebook',
    handle: 'joysriramsarkar0',
  },
] as const;

export const contactDetails = {
  email: 'joysriram.sarkar.56@gmail.com',
  phone: '+91 7584864899',
  phoneHref: 'tel:+917584864899',
  locationEn: 'Siliguri, West Bengal, India',
  locationBn: 'শিলিগুড়ি, পশ্চিমবঙ্গ, ভারত',
} as const;
