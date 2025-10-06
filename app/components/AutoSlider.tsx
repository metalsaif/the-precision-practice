"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

// Our mapping from semantic size to Tailwind classes.
// This is exactly as you defined it and is perfect.
const sizeMap = {
  small: 'w-[40vw] md:w-[15vw]',
  medium: 'w-[80vw] md:w-[20vw]',
  large: 'w-[95vw] md:w-[30vw]',
};

export const AutoSlider = () => {
  // 1. Set up Embla Carousel with the Autoplay plugin
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 3000, stopOnInteraction: false }),
  ]);

  // 2. State to track the 'center' or 'selected' slide
  const [selectedIndex, setSelectedIndex] = useState(0);

  // 3. This effect listens for when the slide changes and updates our state
  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on('select', onSelect);
    // Return a cleanup function
    return () => { emblaApi.off('select', onSelect); };
  }, [emblaApi]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex items-center space-x-4">
        {projects.map((project, index) => {
          
          // 4. THE CORE LOGIC: Calculate size based on distance from the center
          const distance = Math.abs(selectedIndex - index);
          let size: keyof typeof sizeMap;

          if (distance === 0) {
            size = 'large';
          } else if (distance === 1) {
            size = 'medium';
          } else {
            size = 'small';
          }

          return (
            <div 
              key={project.id}
              // flex-shrink-0 and flex-grow-0 are CRITICAL for Embla
              className={`group relative ${sizeMap[size]} h-5/6 flex-shrink-0 flex-grow-0 rounded-md transition-all duration-500 ease-in-out`}
            >
              <Image
                src={project.imageSrc}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 80vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <motion.div 
                  className="absolute bottom-0 left-0 p-6"
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: 0.1 }}
                >
                  <h3 className="font-serif text-3xl text-white">{project.title}</h3>
                  <p className="font-sans text-sm text-white/80 mt-1">{project.description}</p>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};