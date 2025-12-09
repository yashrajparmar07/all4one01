import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Phone, Mail, MapPin, Send, User, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { companyInfo } from '../mockData';

const ContactSection = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { toast } = useToast();

  // Client Inquiry Form
  const [clientForm, setClientForm] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    message: ''
  });

  // Staff Registration Form
  const [staffForm, setStaffForm] = useState({
    name: '',
    email: '',
    phone: '',
    category: '',
    experience: ''
  });

  const handleClientSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast({
      title: "Inquiry Submitted!",
      description: "Thank you for your interest. We'll contact you shortly.",
    });
    setClientForm({ name: '', email: '', phone: '', eventType: '', message: '' });
  };

  const handleStaffSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast({
      title: "Registration Received!",
      description: "Thank you for applying. We'll review your profile soon.",
    });
    setStaffForm({ name: '', email: '', phone: '', category: '', experience: '' });
  };

  return (
    <section id="contact" ref={ref} className="py-24 bg-gradient-to-b from-black via-[#0a0a0a] to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#d4af37] rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#d4af37] rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#d4af37] text-sm font-semibold tracking-wider uppercase mb-4 block">Get In Touch</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Let's Work <span className="gradient-gold">Together</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Whether you need staff for your event or want to join our team
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Info Cards */}
          {[
            { icon: Phone, title: 'Phone', value: companyInfo.phone, link: `tel:${companyInfo.phone}` },
            { icon: Mail, title: 'Email', value: companyInfo.email, link: `mailto:${companyInfo.email}` },
            { icon: MapPin, title: 'Address', value: companyInfo.address, link: null }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="glass-effect rounded-2xl p-8 hover-lift text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#d4af37] to-[#f9d371] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                {item.link ? (
                  <a href={item.link} className="text-gray-400 hover:text-[#d4af37] transition-colors break-words">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-gray-400 break-words">{item.value}</p>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Client Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass-effect rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
              <MessageSquare className="w-6 h-6 text-[#d4af37]" />
              <span>Book Our Services</span>
            </h3>
            <form onSubmit={handleClientSubmit} className="space-y-6">
              <div>
                <Label htmlFor="client-name" className="text-white mb-2 block">Name</Label>
                <Input
                  id="client-name"
                  value={clientForm.name}
                  onChange={(e) => setClientForm({ ...clientForm, name: e.target.value })}
                  placeholder="Your full name"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="client-email" className="text-white mb-2 block">Email</Label>
                <Input
                  id="client-email"
                  type="email"
                  value={clientForm.email}
                  onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="client-phone" className="text-white mb-2 block">Phone</Label>
                <Input
                  id="client-phone"
                  type="tel"
                  value={clientForm.phone}
                  onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="event-type" className="text-white mb-2 block">Event Type</Label>
                <Input
                  id="event-type"
                  value={clientForm.eventType}
                  onChange={(e) => setClientForm({ ...clientForm, eventType: e.target.value })}
                  placeholder="Corporate, Wedding, Concert, etc."
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="client-message" className="text-white mb-2 block">Message</Label>
                <Textarea
                  id="client-message"
                  value={clientForm.message}
                  onChange={(e) => setClientForm({ ...clientForm, message: e.target.value })}
                  placeholder="Tell us about your event..."
                  rows={4}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#f9d371] hover:from-[#c19b2f] hover:to-[#e8c560] text-black font-semibold"
              >
                <Send className="w-4 h-4 mr-2" />
                Send Inquiry
              </Button>
            </form>
          </motion.div>

          {/* Staff Registration Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="glass-effect rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-3">
              <User className="w-6 h-6 text-[#d4af37]" />
              <span>Join Our Team</span>
            </h3>
            <form onSubmit={handleStaffSubmit} className="space-y-6">
              <div>
                <Label htmlFor="staff-name" className="text-white mb-2 block">Name</Label>
                <Input
                  id="staff-name"
                  value={staffForm.name}
                  onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  placeholder="Your full name"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="staff-email" className="text-white mb-2 block">Email</Label>
                <Input
                  id="staff-email"
                  type="email"
                  value={staffForm.email}
                  onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="staff-phone" className="text-white mb-2 block">Phone</Label>
                <Input
                  id="staff-phone"
                  type="tel"
                  value={staffForm.phone}
                  onChange={(e) => setStaffForm({ ...staffForm, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="category" className="text-white mb-2 block">Category</Label>
                <Input
                  id="category"
                  value={staffForm.category}
                  onChange={(e) => setStaffForm({ ...staffForm, category: e.target.value })}
                  placeholder="Model, Hostess, Promoter, Anchor, Bouncer"
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <div>
                <Label htmlFor="experience" className="text-white mb-2 block">Experience</Label>
                <Textarea
                  id="experience"
                  value={staffForm.experience}
                  onChange={(e) => setStaffForm({ ...staffForm, experience: e.target.value })}
                  placeholder="Tell us about your experience..."
                  rows={4}
                  required
                  className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#f9d371] hover:from-[#c19b2f] hover:to-[#e8c560] text-black font-semibold"
              >
                <User className="w-4 h-4 mr-2" />
                Register Now
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
