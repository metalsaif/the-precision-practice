"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { FaPlus, FaTh } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuVariants: Variants = { /* ... your existing variants ... */ };
  const linkVariants: Variants = { /* ... your existing variants ... */ };
  const mainNavLinks = [
    { title: 'People', href: '#people' },
    { title: 'Process', href: '#process' },
    { title: 'Projects', href: '#projects' },
  ];

  return (
    <>
      {/* THIS IS THE CORRECTED HEADER */}
      <header 
        // 1. The blend mode is now applied to the PARENT header.
        className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 mix-blend-difference"
      >
        <div className="container mx-auto grid grid-cols-3 items-center">
          
          <div className="justify-self-start">
            {/* 2. The text is now just plain white. It no longer has a blend mode. */}
            <Link href="/" className="font-sans text-sm md:text-2xl text-white antialiased">
              The Precision Practice
            </Link>
          </div>

          <div className="justify-self-center">
            <button onClick={() => setIsOpen(true)} className="font-sans text-2xl uppercase tracking-widest text-white antialiased">
              Menu
            </button>
          </div>

          <div className="justify-self-end">
            <button aria-label="View Projects Grid">
              <FaTh size={30} className="text-white antialiased" />
            </button>
          </div>
        </div>
      </header>

      {/* The overlay menu does NOT use the blend mode, as it needs to be fully readable */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col p-4 md:p-6"
          >
            <div className="container mx-auto flex flex-col h-full">
              {/* Top part of the overlay (Name and Close button) */}
              <div className="grid grid-cols-3 items-center">
                <div className="justify-self-start">
                  <Link href="/" className="font-serif text-2xl font-medium text-foreground">
                    The Precision Practice
                  </Link>
                </div>
                <div className="justify-self-center">
                  <button onClick={() => setIsOpen(false)} className="font-sans text-sm uppercase tracking-widest text-foreground">
                    Close
                  </button>
                </div>
                <div className="justify-self-end">
                  <button aria-label="View Projects Grid">
                    <FaTh size={20} className="text-foreground" />
                  </button>
                </div>
              </div>

              {/* Main content of the overlay menu */}
              <div className="flex-grow grid grid-cols-1 md:grid-cols-4 gap-8 pt-24">
                <motion.div 
                  variants={linkVariants} 
                  className="md:col-span-2 space-y-4"
                >
                  {mainNavLinks.map(link => (
                    <motion.a
                      key={link.title}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      variants={linkVariants}
                      className="block font-sans text-5xl text-foreground hover:text-muted-foreground transition-colors"
                    >
                      {link.title}
                    </motion.a>
                  ))}
                </motion.div>
                
                <motion.div 
                  variants={linkVariants}
                  className="md:col-start-4 md:col-span-1"
                >
                    <div className="w-full max-w-sm">
                        <div className="flex justify-between items-center border-b border-muted-foreground pb-2">
                             <input type="text" placeholder="Search" className="bg-transparent w-full placeholder:text-muted-foreground focus:outline-none text-2xl" />
                             <FaPlus className="text-muted-foreground"/>
                        </div>
                    </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;