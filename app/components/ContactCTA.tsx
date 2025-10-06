import React from 'react';
import { FaEnvelope, FaPhone } from 'react-icons/fa';

const ContactCTA = () => {
  return (
    <section id="contact" className="bg-background py-24 md:py-32">
      <div className="container mx-auto px-8">
        
        {/* We re-introduce the two-column grid for consistency */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* All content now lives in the first column, aligned left */}
          <div className="text-center md:text-left">
            
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
              Let&apos;s build something timeless.
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-12 max-w-xl">
              Our practice is built on collaboration. We would be delighted to hear about your vision and discuss how we can bring it to life with precision and artistry.
            </p>

            <button className="border border-foreground py-4 px-10 font-sans text-lg text-foreground bg-transparent hover:bg-foreground hover:text-background transition-colors duration-300">
              Schedule a Consultation
            </button>

            <div className="mt-16 flex flex-col sm:flex-row justify-center md:justify-start items-center space-y-4 sm:space-y-0 sm:space-x-8 text-muted-foreground">
              <a href="mailto:contact@precision-practice.dev" className="flex items-center space-x-2 hover:text-foreground transition-colors">
                <FaEnvelope />
                <span>contact@precision-practice.dev</span>
              </a>
              <a href="tel:+1234567890" className="flex items-center space-x-2 hover:text-foreground transition-colors">
                <FaPhone />
                <span>(123) 456-7890</span>
              </a>
            </div>

          </div>
          
          {/* The second column is intentionally left empty */}
          <div></div>

        </div>
      </div>
    </section>
  );
};

export default ContactCTA;