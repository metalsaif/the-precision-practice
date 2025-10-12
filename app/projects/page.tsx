"use client";

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FadeIn } from '../components/FadeIn';
import { urlFor } from '@/lib/image';
import Image from 'next/image';
import Link from 'next/link';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

// Define the type for our Project data
interface Project {
  _id: string;
  title: string;
  description: string;
  coverImage: SanityImageSource;
  slug: string;
}

// A reusable card component for each project
const ProjectCard = ({ project }: { project: Project }) => (
  <Link href={`/projects/${project.slug}`} className="group block text-left">
    <div className="relative w-full aspect-square mb-4 overflow-hidden rounded-md">
      <Image
        src={urlFor(project.coverImage).url()}
        alt={project.title}
        fill
        className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
    </div>
    <h3 className="font-serif text-lg font-medium text-foreground">{project.title}</h3>
    <p className="text-sm text-muted-foreground">{project.description}</p>
  </Link>
);


export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all projects from our existing API route
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/api/projects');
        if (!response.ok) {
          throw new Error('Failed to fetch projects');
        }
        const data = await response.json();
        setProjects(data.projects);
      } catch (error) {
        console.error("Failed to fetch projects from proxy:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <main>
      <Header />
      <div className="container mx-auto px-4 pt-24 md:pt-32">
        <FadeIn>
          <div className="mb-16">
            <p className="font-sans uppercase tracking-wider text-muted-foreground">Projects</p>
            <h1 className="font-sans text-3xl md:text-5xl text-foreground max-w-4xl mt-2">
              A curated selection of our work, from intimate spaces to grand-scale public developments.
            </h1>
          </div>

          {/* Filter Bar (UI Only for now) */}
          <div className="flex justify-end items-center border-y border-gray-200 py-4 mb-12">
            <div className="flex items-center space-x-8">
              <select className="bg-transparent font-sans text-foreground focus:outline-none"><option>Discipline</option></select>
            </div>
          </div>

          {/* Projects Grid */}
          {isLoading ? (
            <div className="text-center py-24"><p>Loading Projects...</p></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          )}

        </FadeIn>
      </div>
      <Footer />
    </main>
  );
}