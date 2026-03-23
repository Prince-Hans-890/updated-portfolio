import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const Testimonials = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, StyleHub",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      text: "Metryx transformed our e-commerce vision into reality. The shoe store they built exceeded all expectations with its performance and design. Sales increased by 45% in just three months!",
    },
    {
      name: "Michael Chen",
      role: "Owner, Prime Properties",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      rating: 5,
      text: "The real estate platform Metryx developed is a game-changer. The virtual tours and map integration are impressive. Our leads have increased by 60% since launch.",
    },
    {
      name: "Emily Rodriguez",
      role: "Manager, Bistro Delight",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 5,
      text: "Our restaurant website is stunning! The online ordering system is smooth and the reservation feature works flawlessly. Customer engagement is up 70%.",
    },
    {
      name: "David Park",
      role: "Founder, TechStart",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 5,
      text: "Professional, responsive, and creative. Metryx delivered our web app on time and within budget. Their attention to detail is unmatched.",
    },
    {
      name: "Lisa Thompson",
      role: "Marketing Director, GrowthCo",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
      rating: 5,
      text: "Working with Metryx was a pleasure. They understood our brand and created a website that perfectly represents our values. Highly recommended!",
    },
    {
      name: "James Wilson",
      role: "CTO, InnovateLabs",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop",
      rating: 5,
      text: "The technical expertise and problem-solving skills at Metryx are exceptional. They built a scalable solution that grows with our business.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-primary relative overflow-hidden">
      <Header onGetInTouch={() => setContactModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 lg:px-8 border-b border-white/5 bg-background">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-widest bg-primary/5"
          >
            What Clients Say
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground drop-shadow-2xl"
          >
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">Testimonials</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
          >
            Don't just take our word for it—see what our clients have to say about working with us.
          </motion.p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 md:py-32 px-6 lg:px-8 relative bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={index}
                className="group relative flex flex-col justify-between p-10 rounded-3xl bg-secondary/20 border border-white/5 shadow-lg backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:bg-secondary/40 hover:border-primary/30 hover:shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" />
                
                <div className="relative z-10 space-y-6">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-primary text-primary drop-shadow-[0_0_8px_rgba(123,97,255,0.6)]" />
                    ))}
                  </div>
                  <p className="text-lg text-foreground/90 font-light leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                </div>

                <div className="relative z-10 flex items-center mt-10 space-x-4 border-t border-white/10 pt-6">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name} 
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary shadow-lg transition-all"
                  />
                  <div>
                    <h3 className="font-bold text-foreground tracking-tight">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ContactModal open={contactModalOpen} onOpenChange={setContactModalOpen} source="testimonials-page" />
    </div>
  );
};

export default Testimonials;
