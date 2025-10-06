import React from 'react';
import { highlightedProjects } from '@/lib/data';

const HighlightedProjects = () => {
  return (
    <section className="bg-background py-16 px-4 md:py-24">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-x-8">
        
        {/* Column 1: The Sticky Title */}
        <div>
          <p className="text-muted-foreground sticky top-24">Highlighted Projects</p>
        </div>

        {/* Column 2: The List of Projects */}
        <div>
          {highlightedProjects.map((project) => (
            <a 
              href="#"
              key={project.id}
              className="group block border-b border-gray-200"
            >
              {/* THIS IS THE FINAL, CORRECT FIX: A simple nested grid */}
              <div className="py-8 grid grid-cols-1 md:grid-cols-2 gap-x-8 items-baseline">
                {/* Title is in the first column of the nested grid */}
                <h3 className="font-sans text-3xl md:text-4xl text-foreground">
                  {project.title}
                </h3>
                {/* Description is in the second column of the nested grid */}
                <p className="font-sans text-xl md:text-2xl text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                  {project.description}
                </p>
              </div>
            </a>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default HighlightedProjects;