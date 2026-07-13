import { NavLink } from './types';
import img1 from "./public/assets/images/1.svg";
import img2 from "./public/assets/images/2.svg";
import img3 from "./public/assets/images/3.svg";
import img4 from "./public/assets/images/4.webp";
import img5 from "./public/assets/images/5.png";
import img6 from "./public/assets/images/6.png";
import img8 from "./public/assets/images/7.png";
import img9 from "./public/assets/images/8.png";
import img10 from "./public/assets/images/9.webp";
import img11 from "./public/assets/images/10.webp";
import img12 from "./public/assets/images/11.webp";
import img13 from "./public/assets/images/12.png";
import img14 from "./public/assets/images/13.webp";
import img15 from "./public/assets/images/14.webp";

export const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
}

export const PROJECTS: Project[] = [
  {
    id: "01",
    title: "Hipster Inc AI",
    category: "AI / Business Consulting",
    description: "An AI-powered business transformation platform helping organizations adopt automation and intelligent digital solutions.",
    image: img1,
    url: "https://hipster-inc.ai/",
  },

  {
    id: "02",
    title: "Bettr Coffee",
    category: "E-commerce / Coffee Brand",
    description: "A modern coffee marketplace delivering specialty coffee experiences.",
    image: img2,
    url: "https://bettr.coffee/",
  },
  {
    id: "03",
    title: "Swiss Event Rentals",
    category: "Events / Rental Services",
    description: "Premium furniture and event equipment rental platform.",
    image: img3,
    url: "https://www.swisseventrentals.com",
  },
  {
    id: "04",
    title: "Renonation",
    category: "Interior Design / Home Renovation",
    description: "A renovation marketplace connecting homeowners with designers.",
    image: img4,
    url: "https://www.renonation.sg",
  },
  {
    id: "05",
    title: "Park Connector Network",
    category: "Government / Smart Mobility",
    description: "Digital platform connecting parks, trails, and cycling routes.",
    image: img5,
    url: "https://pcn.nparks.gov.sg/",
  },
  {
    id: "06",
    title: "Common Suits",
    category: "Fashion / Tailoring",
    description: "Premium custom tailoring and menswear experience.",
    image: img6,
    url: "https://www.commonsuits.com/",
  },
  {
    id: "07",
    title: "Bike Coin",
    category: "Cryptocurrency / Blockchain Platform",
    description: "A blockchain-based cryptocurrency platform designed for secure digital transactions, token management, and decentralized financial services.",
    image: img8,
    url: "https://newbikecoin.xtiss.in/",
  },
  {
    id: "08",
    title: "Motor Auction",
    category: "Automobile / Vehicle Auction Platform",
    description: "A digital vehicle auction platform for buying and selling pre-owned cars, bikes, and commercial vehicles through secure online bidding.",
    image: img9,
    url: "https://motor.auction.phpxti.in/",
  },
  {
    id: "09",
    title: "Walk Me Healthy",
    category: "Healthcare / Wellness",
    description: "A health and wellness platform that encourages healthier lifestyles through fitness tracking, wellness programs, and personalized health insights.",
    image: img10,
    url: "https://xtirs.in/walkmehealthy/",
  },
  {
    id: "10",
    title: "We Are All Elemental",
    category: "Education / E-Learning",
    description: "An interactive chemistry learning platform offering study guides, video lessons, quizzes, and exam preparation to help students build confidence and improve results.",
    image: img11,
    url: "https://weareallelemental.com/sign-up",
  },
  {
    id: "11",
    title: "WeTeach",
    category: "Education / E-learning",
    description: "Interactive online learning and virtual classroom platform.",
    image: img12,
    url: "https://weteach.phpxti.in/",
  },
  {
    id: "12",
    title: "Amazio",
    category: "Digital Marketing / Business Solutions",
    description: "A full-service digital marketing platform offering branding, website development, SEO, social media management, paid advertising, and business growth solutions for modern brands.",
    image: img13,
    url: "https://amazio.com/",
  },
  {
    id: "13",
    title: "Bharat HIMS",
    category: "Healthcare / Hospital Management System",
    description: "A comprehensive hospital information management system for clinics, laboratories, pharmacies, and hospitals. It streamlines patient registration, appointments, EMR, billing, pharmacy, diagnostics, inventory, and healthcare operations with AI-powered workflows and ABDM-compliant features.",
    image: img14,
    url: "https://bharathims.com/",
  },
  {
    id: "14",
    title: "AusDream Built",
    category: "Construction / Residential Building",
    description: "A Sydney-based residential construction company specializing in custom homes, duplexes, knockdown rebuilds, house & land packages, multi-dwelling developments, and subdivision projects. Delivering end-to-end building solutions with quality craftsmanship, transparent communication, and modern construction practices.",
    image: img15,
    url: "https://www.ausdreambuilt.com.au/",
  },
];

