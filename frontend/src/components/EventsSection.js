import React from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, MapPin, Users as UsersIcon } from 'lucide-react';
import { pastEvents, eventCategories } from '../mockData';

const EventsSection = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="events" ref={ref} className="py-24 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 right-10 w-96 h-96 bg-[#d4af37] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] text-sm font-semibold tracking-wider uppercase mb-4 block">Past Events</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our <span className="gradient-gold">Success Stories</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Showcasing our excellence in delivering world-class event staffing solutions
          </p>
        </motion.div>

        {/* Event Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {eventCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl hover-lift cursor-pointer h-96"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-8">
                <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-[#d4af37] transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-300 mb-4">{category.description}</p>
                <div className="flex items-center space-x-2 text-[#d4af37]">
                  <span className="font-semibold">Explore</span>
                  <span className="transform group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Past Events - Auto Expo */}
        <div className="space-y-8">
          {pastEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className="glass-effect rounded-2xl overflow-hidden hover-lift"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
                {/* Image */}
                <div className="relative h-64 md:h-auto rounded-xl overflow-hidden group">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                </div>

                {/* Content */}
                <div className="flex flex-col justify-center">
                  <div className="inline-flex items-center space-x-2 text-[#d4af37] text-sm font-semibold mb-4">
                    <Calendar className="w-4 h-4" />
                    <span>{event.year}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{event.title}</h3>
                  <p className="text-gray-400 text-lg mb-6 leading-relaxed">{event.description}</p>
                  <div className="flex items-center space-x-6 text-gray-500">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5" />
                      <span>Delhi NCR</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <UsersIcon className="w-5 h-5" />
                      <span>Professional Staff</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
