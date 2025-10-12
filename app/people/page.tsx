"use client";

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { FadeIn } from '../components/FadeIn';
import { urlFor } from '@/lib/image';
import Image from 'next/image';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

interface Person {
  _id: string;
  name: string;
  title: string;
  discipline: string;
  location: string;
  email: string;
  phone: string;
  image: SanityImageSource;
}

const PersonCard = ({ person }: { person: Person }) => (
  <div className="text-left">
    <div className="relative w-full aspect-[4/5] mb-4">
      <Image
        src={urlFor(person.image).url()}
        alt={person.name}
        fill
        className="object-cover grayscale"
      />
    </div>
    <h3 className="font-serif text-lg font-medium text-foreground">{person.name}</h3>
    <p className="text-sm text-muted-foreground">{person.title}</p>
    <a href={`mailto:${person.email}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{person.email}</a>
    <p className="text-sm text-muted-foreground">{person.phone}</p>
  </div>
);

export default function PeoplePage() {
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPeople = async () => {
      try {
        // THIS IS THE CRITICAL FIX: Fetch from our new API route
        const response = await fetch('/api/people');
        if (!response.ok) {
          throw new Error('Failed to fetch people');
        }
        const data = await response.json();
        setPeople(data.people);
      } catch (error) {
        console.error("Failed to fetch people from proxy:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPeople();
  }, []);

  return (
    <main>
      <Header />
      <div className="container mx-auto px-4 pt-24 md:pt-32">
        <FadeIn>
          <div className="mb-16">
            <p className="font-sans uppercase tracking-wider text-muted-foreground">People</p>
            <h1 className="font-sans text-3xl md:text-5xl text-foreground max-w-4xl mt-2">
              Human interaction shapes the space we design and how we operate.
            </h1>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center border-y border-gray-200 py-4 mb-12">
            <div className="flex items-center space-x-4"></div>
            <div className="flex items-center space-x-4">
              <select className="bg-transparent font-sans text-foreground focus:outline-none"><option>Location</option></select>
              <select className="bg-transparent font-sans text-foreground focus:outline-none"><option>Discipline</option></select>
              <input type="text" placeholder="Search" className="bg-transparent focus:outline-none" />
            </div>
          </div>
          {isLoading ? (
            <div className="text-center py-24"><p>Loading...</p></div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-12">
              {people.map((person) => (
                <PersonCard key={person._id} person={person} />
              ))}
            </div>
          )}
        </FadeIn>
      </div>
      <Footer />
    </main>
  );
}