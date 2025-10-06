"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProjectInfoProps {
  title: string;
  description: string;
}

const ProjectInfo = ({ title, description }: ProjectInfoProps) => {
  return (
    <div className="container mx-auto px-4 text-center h-24">
      {/* AnimatePresence is the key to handling the enter/exit animation */}
      <AnimatePresence mode="wait">
        <motion.div
          // The key is CRITICAL. It tells Framer Motion to re-animate when the title changes.
          key={title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        >
          <h3 className="font-sans text-2xl text-foreground">{title}</h3>
          <p className="font-sans text-muted-foreground mt-1">{description}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default ProjectInfo;