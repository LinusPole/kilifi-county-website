
import React from 'react';
import { Sector, InvestmentStep } from './types';

export const SECTORS: Sector[] = [
  {
    id: 'tourism',
    title: 'Tourism & Hospitality',
    description: 'Pristine coastline and cultural heritage sites offering high potential for eco-lodges and luxury resorts.',
    icon: '🌴',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1920',
    opportunities: ['Luxury Beach Resorts', 'Eco-tourism Lodges', 'Cultural Heritage Sites', 'Adventure Tourism']
  },
  {
    id: 'blue-economy',
    title: 'Blue Economy',
    description: 'Strategic coastal resources for tilapia farming, crustacean farming, and seaweed production.',
    icon: '🌊',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800',
    opportunities: ['Tilapia Hatcheries', 'Cold Chain Logistics', 'Seaweed Processing', 'Marine Park Upgrades']
  },
  {
    id: 'agriculture',
    title: 'Agriculture',
    description: 'Vast tracts of underutilized arable land suitable for cash crops like coconut, cashew nuts, and mangoes.',
    icon: '🥥',
    image: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800',
    opportunities: ['Coconut Processing', 'Cassava Flour Production', 'Irrigation Systems', 'Value Addition']
  },
  {
    id: 'mining',
    title: 'Mining & Industry',
    description: 'Rich mineral deposits including titanium, limestone, salt, and gypsum ready for large-scale extraction.',
    icon: '⛏️',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&q=80&w=1200',
    opportunities: ['Titanium Processing', 'Cement Production', 'Mineral Exporting', 'Local Beneficiation']
  }
];

export const INVESTMENT_PROCESS: InvestmentStep[] = [
  { number: 1, title: 'Engage with KIDC', description: 'Primary contact for introductions and navigating local regulations.' },
  { number: 2, title: 'Business Structure', description: 'Select legal structure (LLC, Partnership, or Sole Proprietorship).' },
  { number: 3, title: 'Register with KRA', description: 'Obtain KRA PIN and Tax Compliance Certificate.' },
  { number: 4, title: 'Investment Certificate', description: 'Apply for benefits including VAT exemptions and duty waivers.' }
];

export const DEPARTMENTS_DATA = [
  {
    id: 'gov-office',
    icon: '🏛️',
    title: "GOVERNOR'S OFFICE",
    desc: "The Governor's Office oversees economic development, and community engagement.",
    page: 'department-detail'
  },
  {
    id: 'econ-dev',
    icon: '📈',
    title: "ECONOMIC DEVELOPMENT",
    desc: "This department fosters business growth, job creation, and investment opportunities.",
    page: 'departments'
  },
  {
    id: 'parks-rec',
    icon: '🌳',
    title: "PARKS AND RECREATION",
    desc: "The Parks and Recreation Department enhances community life and nature conservation.",
    page: 'departments'
  },
  {
    id: 'safety',
    icon: '🛡️',
    title: "PUBLIC SAFETY",
    desc: "Manages emergency services, health safety, and community policing.",
    page: 'departments'
  }
];

export const SERVICES_DATA = [
  {
    id: 'permits',
    title: "PERMITS & LICENSES",
    desc: "Apply for building permits, business licenses, and more through our streamlined online portal.",
    page: 'service-detail'
  },
  {
    id: 'waste',
    title: "WASTE MANAGEMENT",
    desc: "Learn about trash collection schedules, recycling programs, and how to dispose of hazardous materials properly.",
    page: 'services'
  },
  {
    id: 'safety-svc',
    title: "PUBLIC SAFETY",
    desc: "Stay informed about policing, fire, and emergency services ensuring a safe community for all residents.",
    page: 'services'
  }
];

export const EVENTS_DATA = [
  {
    id: 'arts-fest',
    title: "KILIFI CULTURAL FESTIVAL",
    desc: "Celebrate local artists, musicians, and performers at this annual event.",
    page: 'event-detail'
  },
  {
    id: 'concerts',
    title: "COASTAL CONCERT SERIES",
    desc: "Enjoy free live music every Friday evening throughout the summer.",
    page: 'events'
  }
];
