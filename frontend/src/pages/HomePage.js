import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import EventsSection from '../components/EventsSection';
import CrewGallery from '../components/CrewGallery';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const HomePage = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white">
      <Navbar scrolled={scrolled} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <EventsSection />
      <CrewGallery />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default HomePage;
