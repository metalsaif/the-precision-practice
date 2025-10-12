"use client";

import React, { useState, useEffect, use } from 'react';
import { urlFor } from '@/lib/image';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { FadeIn } from '@/app/components/FadeIn';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText } from '@portabletext/react';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

interface Project {
  title: string;
  projectTimeline: string;
  categories: string;
  coverImage: SanityImageSource;
  mainContent: any[];
  gallery: SanityImageSource[];
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    const fetchProject = async () => {
      try {
        const response = await fetch(`/api/projects/${slug}`);
        if (!response.ok) { notFound(); return; }
        const data = await response.json();
        setProject(data.project);
      } catch (error) { console.error('Failed to fetch project:', error); }
      finally { setIsLoading(false); }
    };
    fetchProject();
  }, [slug]);

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center font-serif text-2xl">Loading...</div>;
  }
  if (!project) { return notFound(); }
  
  const content = project.mainContent || [];
  const galleryImages = project.gallery || [];
  const chunkSize = Math.ceil(content.length / 3);
  const contentPart1 = content.slice(0, chunkSize);
  const contentPart2 = content.slice(chunkSize, chunkSize * 2);
  const contentPart3 = content.slice(chunkSize * 2);
  const image1 = galleryImages[0];
  const image2 = galleryImages[1];
  const image3 = galleryImages[2];

  return (
    <main className="bg-background">
      <Header />
      <div className="container mx-auto px-4 md:px-8 pt-24 md:pt-32">
        <FadeIn>
          <div className="text-center md:text-left mb-16">
            <h1 className="font-sans text-5xl md:text-5xl text-foreground">{project.title}</h1>
            <p className="font-sans text-muted-foreground mt-4">{project.projectTimeline} &nbsp;&middot;&nbsp; {project.categories}</p>
          </div>
          <div className="relative w-full h-[180vh] mb-64">
            <Image src={urlFor(project.coverImage).url()} alt={project.title} fill className="object-cover rounded-md" priority />
          </div>
          
          {/* THE FINAL, CORRECT EDITORIAL GRID */}
          <div className="space-y-16 md:space-y-48">
            {contentPart1.length > 0 && image1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16  items-center md:items-start">
                <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif"><PortableText value={contentPart1} /></article>
                <div className="relative w-full h-[100vh]"><Image src={urlFor(image1).url()} alt={`${project.title} gallery image 1`} fill className="object-cover" /></div>
              </div>
            )}

            {contentPart2.length > 0 && image2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16  items-center md:items-start">
                <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif md:order-last"><PortableText value={contentPart2} /></article>
                <div className="relative w-full h-[100vh]"><Image src={urlFor(image2).url()} alt={`${project.title} gallery image 2`} fill className="object-cover " /></div>
              </div>
            )}

            {contentPart3.length > 0 && image3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center md:items-start">
                <article className="prose prose-lg max-w-none text-foreground prose-headings:font-serif"><PortableText value={contentPart3} /></article>
                <div className="relative w-full h-[100vh]"><Image src={urlFor(image3).url()} alt={`${project.title} gallery image 3`} fill className="object-cover" /></div>
              </div>
            )}
          </div>
        </FadeIn>
      </div>
      <Footer />
    </main>
  );
}