import React from 'react';
import { Wifi, Utensils, ShieldCheck, Clock, Waves, Car, Coffee, ConciergeBell } from 'lucide-react';
import { ServiceType, GalleryItem } from './types';

export const HOTEL_DETAILS = {
  name: "Hotel Pahunchar",
  tagline: "Experience the Essence of Grand Hospitality",
  phone: "09075957594",
  whatsapp: "919075957594",
  address: "@post, Dongaon, Solapur, Maharashtra 413001",
  plusCode: "MV7G+MF Dongaon, Maharashtra",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15220.35471442116!2d75.8368823!3d17.5034607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc6698668d2b9ef%3A0x6b7796d8e0e7a46!2sDongaon%2C%20Maharashtra%20413001!5e0!3m2!1sen!2sin!4v1715850000000!5m2!1sen!2sin"
};

export const SERVICES: ServiceType[] = [
  {
    title: 'Pure Veg Dining',
    icon: <Utensils className="w-8 h-8 text-[#D4AF37]" />,
    description: 'Exquisite multi-cuisine vegetarian restaurant serving local specialties.'
  },
  {
    title: 'Ultra Fast Wi-Fi',
    icon: <Wifi className="w-8 h-8 text-[#D4AF37]" />,
    description: 'High-speed internet access available throughout the premises.'
  },
  {
    title: 'Safe & Secure',
    icon: <ShieldCheck className="w-8 h-8 text-[#D4AF37]" />,
    description: 'Round-the-clock security and CCTV monitoring for your peace of mind.'
  },
  {
    title: '24h Room Service',
    icon: <ConciergeBell className="w-8 h-8 text-[#D4AF37]" />,
    description: 'Our attentive staff is ready to serve you at any hour of the day.'
  },
  {
    title: 'Ample Parking',
    icon: <Car className="w-8 h-8 text-[#D4AF37]" />,
    description: 'Secure and spacious parking facilities for all our guests.'
  },
  {
    title: 'Elite Housekeeping',
    icon: <Clock className="w-8 h-8 text-[#D4AF37]" />,
    description: 'Impeccable cleanliness standards with daily deep sanitization.'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: 1, url: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800', category: 'Cuisine' },
  { id: 2, url: 'https://images.unsplash.com/photo-1551882547-ff43c63efe81?auto=format&fit=crop&q=80&w=800', category: 'Suite' },
  { id: 3, url: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=800', category: 'Fine Dining' },
  { id: 4, url: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=800', category: 'Pool' },
  { id: 5, url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800', category: 'Restaurant' },
  { id: 6, url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', category: 'Modern Spaces' },
];