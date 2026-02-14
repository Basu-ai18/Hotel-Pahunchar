
import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, MapPin, Mail, Instagram, Facebook, Twitter, Menu, X, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { HOTEL_DETAILS, SERVICES, GALLERY } from './constants';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Newsletter States
  const [email, setEmail] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Account for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setMobileMenuOpen(false);
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setSubscribeStatus('loading');

    // Simulate Backend API Call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Save to "Backend" (simulated with localStorage)
      const existingSubscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
      existingSubscribers.push({
        email,
        timestamp: new Date().toISOString(),
        source: 'Hotel Pahunchar Website'
      });
      localStorage.setItem('newsletter_subscribers', JSON.stringify(existingSubscribers));
      
      console.log('Successfully saved to backend (simulated):', email);
      setSubscribeStatus('success');
      setEmail('');
    } catch (error) {
      setSubscribeStatus('error');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location', href: '#location' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-3 glass shadow-2xl' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={(e) => handleNavClick(e as any, '#home')}>
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center font-serif text-black font-bold text-xl">P</div>
            <span className="text-2xl font-serif font-bold tracking-tight text-white">Hotel Pahunchar</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-sm font-medium hover:text-gold transition-colors text-white/90"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-black/95 border-t border-white/10 py-6 px-6 md:hidden animate-in slide-in-from-top">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-lg font-medium hover:text-gold transition-colors border-b border-white/5 pb-2"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>
        {/* Hero Section */}
        <section id="home" className="relative h-screen w-full flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
              alt="Gourmet Dining Experience" 
              className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_ease-in-out_infinite]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-block px-4 py-1 glass rounded-full mb-6 border-gold/30">
                <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase">Premium Hospitality</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-6 leading-tight">
                Elevating <span className="text-gold italic">Your</span> <br /> 
                Signature Stay
              </h1>
              <p className="text-lg md:text-xl text-white/70 mb-10 max-w-xl leading-relaxed">
                Welcome to {HOTEL_DETAILS.name}, where modern luxury meets the timeless tradition of "Pahunchar". Discover a sanctuary of comfort in the heart of Dongaon.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={`tel:${HOTEL_DETAILS.phone}`}
                  className="gold-gradient text-black px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-yellow-500/20 transition-all active:scale-95"
                >
                  <Phone size={20} /> Call Now
                </a>
                <a 
                  href="#location"
                  onClick={(e) => handleNavClick(e as any, '#location')}
                  className="glass border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  <MapPin size={20} className="text-gold" /> View Location
                </a>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
              <div className="w-1 h-2 bg-gold rounded-full"></div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-[#0a0a0a]">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl relative z-10">
                  <img 
                    src="https://images.unsplash.com/photo-1582719478250-c89cae4df85b?auto=format&fit=crop&q=80&w=1200" 
                    alt="Hospitality" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 w-64 aspect-square bg-gold/10 glass rounded-2xl p-8 z-20 border-gold/20 hidden lg:block">
                  <div className="text-5xl font-serif text-gold mb-2">15+</div>
                  <div className="text-white/80 font-medium">Years of Dedicated Excellence in Hospitality</div>
                </div>
                <div className="absolute -top-10 -left-10 w-40 h-40 gold-gradient/5 blur-3xl rounded-full"></div>
              </div>
              
              <div>
                <span className="text-gold font-bold tracking-widest uppercase text-sm">Authentic Heritage</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-8">Comfort Redefined at <br /> Hotel Pahunchar</h2>
                <p className="text-white/60 text-lg mb-6 leading-relaxed">
                  Derived from the local culture, "Pahunchar" signifies the warm and selfless welcoming of guests. At Hotel Pahunchar, we take this legacy and blend it with modern luxury to create a truly premium stay experience.
                </p>
                <p className="text-white/60 text-lg mb-8 leading-relaxed">
                  Whether you are here for a business summit, a family celebration, or a traveler exploring the beauty of Solapur, our dedicated team ensures every moment is tailored to your comfort and convenience.
                </p>
                
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div>
                    <h4 className="text-gold font-bold text-2xl mb-1">Elite Comfort</h4>
                    <p className="text-white/40 text-sm">Designed with modern aesthetics and ergonomics.</p>
                  </div>
                  <div>
                    <h4 className="text-gold font-bold text-2xl mb-1">Pure Veg</h4>
                    <p className="text-white/40 text-sm">Finest local flavors and international vegetarian favorites.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 bg-[#0a0a0a]">
          <div className="container mx-auto px-6 text-center mb-16">
            <span className="text-gold font-bold tracking-widest uppercase text-sm">The Pahunchar Experience</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">Premium Guest Services</h2>
          </div>

          <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <div key={index} className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 group">
                <div className="mb-6 p-4 bg-gold/10 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-24 bg-[#0a0a0a]">
          <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-gold font-bold tracking-widest uppercase text-sm">Visual Journey</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4">Exquisite Moments</h2>
            </div>
            <button className="text-gold border-b border-gold/50 pb-1 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              View All Photos <ArrowRight size={18} />
            </button>
          </div>

          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {GALLERY.map((item, index) => (
              <div 
                key={item.id} 
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${index === 0 ? 'col-span-2 row-span-2' : ''}`}
              >
                <img 
                  src={item.url} 
                  alt={`Gallery ${item.id}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 aspect-square" 
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center p-6 text-center">
                  <div>
                    <p className="text-gold font-bold uppercase tracking-widest text-xs mb-2">{item.category}</p>
                    <div className="w-10 h-10 border border-white rounded-full flex items-center justify-center mx-auto scale-0 group-hover:scale-100 transition-transform delay-100 duration-300">
                      <span className="text-white text-xl">+</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Location Section */}
        <section id="location" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
            <div className="bg-[#1a1a1a] rounded-[3rem] overflow-hidden border border-white/10 shadow-3xl">
              <div className="grid lg:grid-cols-2">
                <div className="p-10 md:p-16">
                  <span className="text-gold font-bold tracking-widest uppercase text-sm">Our Location</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mt-4 mb-8">In the Heart of <br /> Dongaon</h2>
                  
                  <div className="space-y-8">
                    <div className="flex gap-6">
                      <div className="w-14 h-14 shrink-0 glass rounded-2xl flex items-center justify-center text-gold">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">Our Address</h4>
                        <p className="text-white/60">{HOTEL_DETAILS.address}</p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="w-14 h-14 shrink-0 glass rounded-2xl flex items-center justify-center text-gold">
                        <Phone size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">Plus Code</h4>
                        <p className="text-white/60">{HOTEL_DETAILS.plusCode}</p>
                      </div>
                    </div>

                    <div className="flex gap-6">
                      <div className="w-14 h-14 shrink-0 glass rounded-2xl flex items-center justify-center text-gold">
                        <Mail size={24} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-white mb-1">Contact Details</h4>
                        <p className="text-white/60">Phone: {HOTEL_DETAILS.phone}</p>
                        <p className="text-white/60">Email: concierge@hotelpahunchar.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 flex gap-4">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(HOTEL_DETAILS.plusCode)}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-8 py-4 gold-gradient text-black font-bold rounded-2xl hover:scale-105 transition-transform inline-flex items-center gap-2"
                    >
                      Get Directions <ArrowRight size={18} />
                    </a>
                  </div>
                </div>
                
                <div className="h-[400px] lg:h-auto min-h-[500px]">
                  <iframe 
                    src={HOTEL_DETAILS.mapUrl}
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale opacity-80 contrast-125 invert"
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gold-gradient/5 blur-[120px] rounded-full -z-10"></div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={(e) => handleNavClick(e as any, '#home')}>
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center font-serif text-black font-bold text-xl">P</div>
                <span className="text-2xl font-serif font-bold tracking-tight text-white">{HOTEL_DETAILS.name}</span>
              </div>
              <p className="text-white/50 text-sm leading-relaxed mb-8">
                Experience the true meaning of Solapur hospitality at Dongaon. Our hotel offers luxury stays designed for the modern discerning traveler.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-gold hover:border-gold/50 transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-gold hover:border-gold/50 transition-all"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center text-white/70 hover:text-gold hover:border-gold/50 transition-all"><Twitter size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Quick Links</h4>
              <ul className="space-y-4">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'About Us', href: '#about' },
                  { name: 'Dining', href: '#services' },
                  { name: 'Gallery', href: '#gallery' }
                ].map(item => (
                  <li key={item.name}><a href={item.href} onClick={(e) => handleNavClick(e, item.href)} className="text-white/40 hover:text-gold transition-colors text-sm">{item.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Guest Support</h4>
              <ul className="space-y-4">
                {[
                  { name: 'Contact Us', href: '#location' },
                  { name: 'Our Location', href: '#location' },
                  { name: 'FAQs', href: '#' },
                  { name: 'Privacy Policy', href: '#' },
                  { name: 'Terms', href: '#' }
                ].map(item => (
                  <li key={item.name}><a href={item.href} onClick={(e) => item.href !== '#' ? handleNavClick(e, item.href) : undefined} className="text-white/40 hover:text-gold transition-colors text-sm">{item.name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Newsletter</h4>
              <p className="text-white/40 text-sm mb-6">Subscribe to receive special offers and updates.</p>
              
              {subscribeStatus === 'success' ? (
                <div className="bg-gold/10 border border-gold/20 rounded-xl p-6 flex flex-col items-center text-center animate-in zoom-in duration-500">
                  <CheckCircle2 className="text-gold mb-3" size={32} />
                  <p className="text-gold font-bold text-sm">Thank You!</p>
                  <p className="text-white/60 text-xs mt-1">You've been successfully subscribed to our premium updates.</p>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="relative">
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address" 
                    disabled={subscribeStatus === 'loading'}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 text-white text-sm focus:outline-none focus:border-gold transition-colors disabled:opacity-50"
                  />
                  <button 
                    type="submit"
                    disabled={subscribeStatus === 'loading'}
                    className="absolute right-2 top-2 bottom-2 gold-gradient text-black px-4 rounded-lg font-bold flex items-center justify-center min-w-[48px] transition-transform hover:scale-105 active:scale-95 disabled:hover:scale-100"
                  >
                    {subscribeStatus === 'loading' ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
                  </button>
                  {subscribeStatus === 'error' && <p className="text-red-500 text-[10px] mt-2 ml-1">Something went wrong. Please try again.</p>}
                </form>
              )}
            </div>
          </div>

          <div className="pt-12 border-t border-white/5 text-center">
            <p className="text-white/30 text-xs tracking-widest">
              © {new Date().getFullYear()} HOTEL PAHUNCHAR. ALL RIGHTS RESERVED. DESIGNED FOR LUXURY.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Actions */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a 
          href={`tel:${HOTEL_DETAILS.phone}`}
          className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group relative"
          title="Call Now"
        >
          <Phone size={24} />
          <span className="absolute right-full mr-4 glass px-3 py-1 rounded-lg text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Call Concierge</span>
        </a>
        <a 
          href={`https://wa.me/${HOTEL_DETAILS.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all group relative"
          title="WhatsApp Us"
        >
          <MessageCircle size={28} />
          <span className="absolute right-full mr-4 glass px-3 py-1 rounded-lg text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Chat on WhatsApp</span>
        </a>
      </div>
    </div>
  );
};

export default App;
