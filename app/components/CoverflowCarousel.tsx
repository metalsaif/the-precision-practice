
"use client";

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { urlFor } from '@/lib/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import Link from 'next/link';
import { Project } from '@/lib/types';

import 'swiper/css';
import 'swiper/css/effect-coverflow';

interface CoverflowCarouselProps {
  projects: Project[]; // 2. USE THE SHARED TYPE
  onSlideChange: (index: number) => void;
}

const CoverflowCarousel = ({ projects, onSlideChange }: CoverflowCarouselProps) => {
  return (
    <Swiper
      modules={[Autoplay, EffectCoverflow]}
      effect={'coverflow'}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      loop={true}
      grabCursor={true}
      centeredSlides={true}
      slidesPerView={'auto'}
      onSlideChange={(swiper) => onSlideChange(swiper.realIndex)}
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 150,
        modifier: 1,
        scale: 0.85,
        slideShadows: false,
      }}
      className="w-full h-full"
    >
      {projects.map((project) => (
        <SwiperSlide key={project._id} className="!w-[50vw] md:!w-[25vw]">
          <Link href={`/projects/${project.slug}`} className="block w-full h-full">
          <div className="relative w-full h-full rounded-md">
            <Image
              src={urlFor(project.coverImage).url()}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default CoverflowCarousel;