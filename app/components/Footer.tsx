import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-background py-8 px-4">

        
      <div className="container mx-auto text-center md:text-right text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} The Precision Practice. All Rights Reserved.</p>
        <p className="mt-2">A Demonstration of World-Class Web Engineering.</p>
      </div>
    </footer>
  );
};

export default Footer;