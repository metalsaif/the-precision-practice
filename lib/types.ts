// lib/types.ts

import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export interface Project {
  _id: string;
  title: string;
  description: string;
  coverImage: SanityImageSource;
  slug?: string; // Adding slug as optional for the carousel
}