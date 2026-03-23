import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] text-white pt-24 md:pt-32 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Abstract Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Massive Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-12">
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
              Let's create <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">together.</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/60 font-medium max-w-lg">
              Transforming ideas into powerful digital solutions that drive business growth.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-6">
            <a 
              href="mailto:metryxtechnologies@gmail.com"
              className="group flex items-center gap-3 text-2xl md:text-4xl font-bold hover:text-primary transition-colors duration-300 border-b-2 border-transparent hover:border-primary pb-1"
            >
              Start a project
              <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/metryx-technologies"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/metryx_technologies/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61584883036987"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-16" />

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          <div className="space-y-6">
            <Link to="/" className="inline-block">
              <img 
                src="/logo2-removebg-preview.png" 
                alt="Metryx Logo" 
                className="h-10 w-auto object-contain brightness-0 invert opacity-90 hover:opacity-100 transition-opacity" 
              />
            </Link>
            <p className="text-white/50 leading-relaxed max-w-xs">
              A premium digital agency focused on building scalable, performant, and beautiful applications.
            </p>
          </div>

          <div className="space-y-6 lg:ml-auto">
            <h4 className="text-lg font-bold uppercase tracking-widest text-white/40">Navigation</h4>
            <nav className="flex flex-col space-y-4">
              {['Home', 'About Us', 'Services', 'Projects', 'Contact'].map((item) => (
                <Link 
                  key={item}
                  to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} 
                  className="text-lg text-white/80 hover:text-primary hover:translate-x-1 transition-all w-fit"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold uppercase tracking-widest text-white/40">Services</h4>
            <nav className="flex flex-col space-y-4">
              <span className="text-lg text-white/80">Web Development</span>
              <span className="text-lg text-white/80">E-commerce Solutions</span>
              <span className="text-lg text-white/80">Mobile Applications</span>
              <span className="text-lg text-white/80">UI/UX Design</span>
            </nav>
          </div>

          <div className="space-y-6">
            <h4 className="text-lg font-bold uppercase tracking-widest text-white/40">Contact</h4>
            <div className="flex flex-col space-y-4">
              <div className="flex items-start space-x-4 text-white/80 group">
                <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <span className="text-lg group-hover:text-white transition-colors">
                  Mohali, Punjab, India<br />140307
                </span>
              </div>
              <a href="tel:+916239686446" className="flex items-center space-x-4 text-white/80 hover:text-white transition-colors group">
                <Phone className="w-6 h-6 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-lg">+91-6239686446</span>
              </a>
              <a href="mailto:metryxtechnologies@gmail.com" className="flex items-center space-x-4 text-white/80 hover:text-white transition-colors group">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-lg truncate max-w-[200px] sm:max-w-none">metryxtechnologies@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-white/40 text-sm">
          <p>© {currentYear} Metryx Technologies. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};