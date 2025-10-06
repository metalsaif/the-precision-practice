// "use client";

// import React from 'react';
// import Image from 'next/image';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay, EffectCoverflow } from 'swiper/modules';
// import { projects } from '@/lib/data';


// import 'swiper/css';
// import 'swiper/css/effect-coverflow';

// // The component now accepts a prop to report the slide change
// interface CoverflowCarouselProps {
//   onSlideChange: (index: number) => void;
// }

// const CoverflowCarousel = ({ onSlideChange }: CoverflowCarouselProps) => {
//   return (
//     <Swiper
//       modules={[Autoplay, EffectCoverflow]}
//       effect={'coverflow'}
//       autoplay={{
//         delay: 3000,
//         disableOnInteraction: false,
//       }}
//       loop={true}
//       grabCursor={true}
//       centeredSlides={true}
//       slidesPerView={'auto'}
//       // This event listener is the key to reporting changes up to the parent
//       onSlideChange={(swiper) => onSlideChange(swiper.realIndex)}
//       coverflowEffect={{
//         rotate: 0,
//         stretch: 0,
//         depth: 150,
//         modifier: 1,
//         scale: 0.85,
//         slideShadows: false,
//       }}
//       className="w-full h-full"
//     >
//       {projects.map((project, index) => ( 
//         // We use the index to make the key unique across all clones
//         <SwiperSlide key={`${project.id}-${index}`} className="!w-[50vw] md:!w-[25vw]">
//           <div className="group relative w-full h-full rounded-md">
//             <Image
//               src={project.imageSrc}
//               alt={project.title}
//               fill
//               className="object-cover"
//               sizes="(max-width: 768px) 50vw, 25vw"
//             />
//           </div>
//         </SwiperSlide>
//       ))}
//     </Swiper>
//   );
// };

// export default CoverflowCarousel;


"use client";

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow } from 'swiper/modules';
import { urlFor } from '@/lib/image';

import 'swiper/css';
import 'swiper/css/effect-coverflow';

interface Project { _id: string; title: string; coverImage: any; }

interface CoverflowCarouselProps {
  projects: Project[];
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
          <div className="relative w-full h-full rounded-md">
            <Image
              src={urlFor(project.coverImage).url()}
              alt={project.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default CoverflowCarousel;