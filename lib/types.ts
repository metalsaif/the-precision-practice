import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import type { PortableTextBlock } from '@portabletext/types';

export interface Project {
  _id: string;
  title: string;
  description: string;
  slug?: string;
  coverImage: SanityImageSource;
  projectTimeline?: string;
  categories?: string;
  mainContent?: PortableTextBlock[];
  gallery?: SanityImageSource[];
}

export interface Person {
  _id: string;
  name: string;
  title: string;
  discipline: string;
  location: string;
  email: string;
  phone: string;
  image: SanityImageSource;
}