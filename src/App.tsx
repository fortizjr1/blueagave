import React, { useState, useEffect } from 'react';
import { Menu, X, Monitor, Palette, Code, ArrowRight, Mail, Instagram, Linkedin, Twitter } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  const services = [
    {
      title: 'Strategic Branding',
      icon: <Palette className="w-8 h-8 text-agave-sage" />,
      description: 'Crafting unique visual identities that resonate with your audience and stand the test of time.'
    },
    {
      title: 'UI/UX Architecture',
      icon: <Monitor className="w-8 h-8 text-agave-sage" />,
      description: 'Designing intuitive, user-centric interfaces that blend natural aesthetics with modern functionality.'
    },
    {
      title: 'Full-Stack Development',
      icon: <Code className="w-8 h-8 text-agave-sage" />,
      description: 'Building robust, scalable web applications using the latest technologies and best practices.'
    }
  ];

  const portfolio = [
    { 
      title: 'Project Oasis', 
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=800' 
    },
    { 
      title: 'Agave Collective', 
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&q=80&w=800' 
    },
    { 
       title: 'Digital Desert', 
       category: 'Development',
       image: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800' 
     },
    { 
      title: 'Flora & Fauna', 
      category: 'UI/UX',
      image: 'https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&q=80&w=800' 
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-display font-extrabold tracking-tighter text-agave-silver">
            BLUE <span className="text-agave-sage">AGAVE</span>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium hover:text-agave-sage transition-colors tracking-widest uppercase"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass-nav absolute top-full left-0 w-full p-6 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="block text-lg" 
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1634148450143-611388686e06?auto=format&fit=crop&q=80&w=2000" 
             alt="Agave Field in Tequila" 
             className="absolute inset-0 w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-agave-blue/40"></div>
           <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[120%] bg-agave-sage/10 rounded-full blur-3xl transform rotate-12"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-display font-extrabold mb-6 leading-tight">
              Cultivating <br />
              <span className="text-agave-sage">Digital Excellence.</span>
            </h1>
            <p className="text-xl md:text-2xl text-agave-silver/80 mb-10 font-light leading-relaxed">
              Bespoke web design rooted in natural sophistication and modern resilience. We build digital ecosystems that grow with your brand.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center px-8 py-4 bg-agave-sage text-agave-blue font-bold rounded-sm hover:bg-agave-silver transition-all transform hover:-translate-y-1"
            >
              START YOUR GROWTH <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-agave-blue">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Our Services</h2>
            <div className="h-1 w-20 bg-agave-sage mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <div key={idx} className="p-8 border border-agave-silver/10 rounded-sm hover:border-agave-sage/40 transition-all group bg-agave-blue/50">
                <div className="mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-agave-silver/60 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-24 bg-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Selected Specimens</h2>
            <p className="text-agave-sage uppercase tracking-widest text-sm font-bold">A collection of our finest work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolio.map((item, idx) => (
              <div key={idx} className="relative aspect-video overflow-hidden group rounded-sm bg-agave-blue border border-agave-silver/5">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-agave-blue/40 group-hover:bg-agave-blue/20 transition-all duration-500"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-agave-blue/90 via-agave-blue/40 to-transparent">
                  <span className="text-agave-sage text-sm font-bold uppercase tracking-widest mb-2">{item.category}</span>
                  <h4 className="text-2xl font-bold">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-agave-blue">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto bg-agave-brown/20 p-8 md:p-16 rounded-sm border border-agave-silver/10">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Plant a Seed</h2>
              <p className="text-agave-silver/60">Ready to start your next project? Let's grow together.</p>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-2">Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-agave-silver/30 py-3 focus:border-agave-sage outline-none transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest mb-2">Email</label>
                  <input type="email" className="w-full bg-transparent border-b border-agave-silver/30 py-3 focus:border-agave-sage outline-none transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2">Project Type</label>
                <select className="w-full bg-transparent border-b border-agave-silver/30 py-3 focus:border-agave-sage outline-none transition-colors">
                  <option className="bg-agave-blue">Web Design</option>
                  <option className="bg-agave-blue">Branding</option>
                  <option className="bg-agave-blue">Development</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold uppercase tracking-widest mb-2">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-agave-silver/30 py-3 focus:border-agave-sage outline-none transition-colors"></textarea>
              </div>
              <button className="w-full py-4 bg-agave-sage text-agave-blue font-bold rounded-sm hover:bg-agave-silver transition-all uppercase tracking-widest">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-agave-silver/5 bg-agave-blue">
        <div className="container mx-auto px-6 flex flex-col md:row justify-between items-center space-y-8 md:space-y-0">
          <div className="text-xl font-display font-extrabold tracking-tighter">
            BLUE <span className="text-agave-sage">AGAVE</span>
          </div>
          
          <div className="flex space-x-6">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-agave-sage transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-agave-sage transition-colors" />
            <Linkedin className="w-5 h-5 cursor-pointer hover:text-agave-sage transition-colors" />
            <Mail className="w-5 h-5 cursor-pointer hover:text-agave-sage transition-colors" />
          </div>

          <div className="text-sm text-agave-silver/40">
            © 2024 Blue Agave Creative. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
