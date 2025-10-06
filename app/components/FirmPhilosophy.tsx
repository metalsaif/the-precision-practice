import React from 'react';

const FirmPhilosophy = () => {
  const services = [
    'Residential Architecture',
    'Urban Planning & Masterplanning',
    'Interior & Product Design',
    'Landscape Architecture',
    'Sustainable Design Consulting',
  ];

  return (
    // We add the 'id' here for the header link to work later
    <section id="about" className="bg-background py-16 md:py-24 md:py-10">
      <div className="container mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        
        {/* Left Column: The "What" */}
        <div className="text-left">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
            Our Philosophy
          </h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed tracking-wide">
            <p>
              We believe that architecture is a conversation between a structure and its environment. Our work is a pursuit of precision—a meticulous process of refining ideas to their most elegant and functional form. We design not just buildings, but experiences.
            </p>
            <p>
              Collaboration is at the heart of our practice. We engage deeply with our clients and communities, ensuring that every project is a shared vision brought to life. Our commitment to sustainability is woven into every design, creating timeless structures that respect their context and stand the test of time.
            </p>
          </div>
        </div>

        {/* Right Column: The "Why" - Our Services */}
        <div className="lg:pt-2"> {/* A little top padding to align nicely on desktop */}
          <h3 className="font-serif text-3xl text-foreground mb-8">
            Our Services
          </h3>
          <ul className="space-y-4">
            {services.map((service) => (
              <li 
                key={service}
                className="font-sans text-xl text-muted-foreground border-b border-gray-200 pb-4"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
        
      </div>
    </section>
  );
};

export default FirmPhilosophy;