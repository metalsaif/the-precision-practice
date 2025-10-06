"use client";

import React, { useState, useEffect } from 'react';
import CoverflowCarousel from './CoverflowCarousel';
import ProjectInfo from './ProjectInfo';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

interface Project {
  _id: string;
  title: string;
  description: string;
  coverImage: SanityImageSource;
}

const Hero = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        const data = await response.json();
        setProjects(data.projects);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleSlideChange = (index: number) => {
    setActiveIndex(index);
  };

  const activeProject = projects[activeIndex];

  return (
    <section id="projects" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-8 my-16 mb-10">
        <h1 className="font-sans text-2xl md:text-4xl text-foreground max-w-4xl">
          A visionary architectural practice, working on projects of all scales.
        </h1>
      </div>

      <div className="w-full h-[45vh]">
        {isLoading ? (
          <div className="w-full h-full px-8 flex items-center justify-center">
            <p className="font-serif text-xl text-muted-foreground">Loading Projects...</p>
          </div>
        ) : (
          <CoverflowCarousel projects={projects} onSlideChange={handleSlideChange} />
        )}
      </div>

      <div className="mt-8">
        {activeProject && (
          <ProjectInfo 
            title={activeProject.title}
            description={activeProject.description}
          />
        )}
      </div>
    </section>
  );
};

export default Hero;