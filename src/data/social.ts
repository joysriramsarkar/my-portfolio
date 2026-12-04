import { Facebook, Github, Linkedin, Twitter } from 'lucide-react';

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
    href: 'https://www.linkedin.com/in/joyshriramsarkar/',
    label: 'LinkedIn',
    handle: 'in/joyshriramsarkar',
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
