import type React from 'react';

export interface NavLink {
  href: string;
  label: string;
}

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface GalleryImage {
  seed: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  company: string;
}