"use client";

import Image from 'next/image';
import { PortableText } from '@portabletext/react';
import { urlFor } from '@/lib/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import type { PortableTextBlock } from '@portabletext/types'; 

interface EditorialGridProps {
  contentPart1: PortableTextBlock[];
  contentPart2: PortableTextBlock[];
  contentPart3: PortableTextBlock[];
  image1?: SanityImageSource;
  image2?: SanityImageSource;
  image3?: SanityImageSource;
  projectTitle: string;
}

const EditorialGrid = ({
  contentPart1,
  contentPart2,
  contentPart3,
  image1,
  image2,
  image3,
  projectTitle
}: EditorialGridProps) => {
  return (
    <div className="space-y-16 md:space-y-24">
      {contentPart1.length > 0 && image1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif">
            <PortableText value={contentPart1} />
          </article>
          <div className="relative w-full h-[60vh]">
            <Image src={urlFor(image1).url()} alt={`${projectTitle} gallery image 1`} fill className="object-cover rounded-md" />
          </div>
        </div>
      )}
      {contentPart2.length > 0 && image2 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="relative w-full h-[60vh] md:order-last">
            <Image src={urlFor(image2).url()} alt={`${projectTitle} gallery image 2`} fill className="object-cover rounded-md" />
          </div>
          <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif">
            <PortableText value={contentPart2} />
          </article>
        </div>
      )}
      {contentPart3.length > 0 && image3 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif">
            <PortableText value={contentPart3} />
          </article>
          <div className="relative w-full h-[60vh]">
            <Image src={urlFor(image3).url()} alt={`${projectTitle} gallery image 3`} fill className="object-cover rounded-md" />
          </div>
        </div>
      )}
    </div>
  );
};

export default EditorialGrid;