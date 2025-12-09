import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, Globe, UserCheck, Briefcase, Mic, Shield } from 'lucide-react';
import { services } from '../mockData';
import { Button } from './ui/button';

const iconMap = {
  Users: Users,
  Globe: Globe,
  UserCheck: UserCheck,
  Briefcase: Briefcase,
  Mic: Mic,
  Shield: Shield
};

const ServicesSection = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-24 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #d4af37 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] text-sm font-semibold tracking-wider uppercase mb-4 block">Our Services</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Premium <span className="gradient-gold">Event Staffing</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            We provide comprehensive staffing solutions for all types of events
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative"
              >
                <div className="glass-effect rounded-2xl p-8 h-full hover-lift overflow-hidden">
                  {/* Hover Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 to-[#d4af37]/0 group-hover:from-[#d4af37]/10 group-hover:to-[#d4af37]/5 transition-all duration-500 rounded-2xl" />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className="w-20 h-20 bg-gradient-to-br from-[#d4af37] to-[#f9d371] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-10 h-10 text-black" />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#d4af37] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    {/* Learn More Link */}
                    <button className="text-[#d4af37] font-semibold flex items-center space-x-2 group-hover:space-x-4 transition-all">
                      <span>Learn More</span>
                      <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            size="lg"
            className="bg-gradient-to-r from-[#d4af37] to-[#f9d371] hover:from-[#c19b2f] hover:to-[#e8c560] text-black font-semibold px-10 py-6 text-lg"
          >
            Get a Quote
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
