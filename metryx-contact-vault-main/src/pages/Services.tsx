import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Smartphone, ShoppingCart, Palette, BarChart, Zap, Handshake, Search, PenTool, Code2, Rocket, TrendingUp } from "lucide-react";
import { Timeline } from "@/components/ui/Timeline";
import { motion } from "framer-motion";

const Services = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Custom websites and powerful web applications built with modern technologies like React, Node.js, and TypeScript.",
      features: ["Responsive Design", "Performance Optimization", "Cross-browser Compatible", "Scalable Architecture"],
    },
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "E-commerce Solutions",
      description: "Full-featured online stores with secure payment processing, active inventory management, and tailored analytics.",
      features: ["Payment Integration", "Product Management", "Order Tracking", "Customer Accounts"],
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications crafted carefully to deliver uncompromising user experiences.",
      features: ["iOS & Android", "Progressive Web Apps", "Offline Functionality", "Push Notifications"],
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "UI/UX Design",
      description: "Beautiful, incredibly intuitive interfaces precision-designed to deeply engage users and drive conversions.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Digital Marketing",
      description: "Data-driven marketing and visibility strategies to exponentially grow your online presence and reach your target audience.",
      features: ["SEO Optimization", "Content Strategy", "Social Media", "Analytics"],
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "API Development",
      description: "Rigid, RESTful, and GraphQL APIs that seamlessly power your applications and enable flexible integrations.",
      features: ["REST & GraphQL", "Documentation", "Rate Limiting", "Versioning"],
    },
  ];

  const processSteps = [
    {
      title: "01. Consultation",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <Handshake className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            Initial discovery meeting to fundamentally discuss your vision, map out challenges, and align on crucial business goals.
          </p>
        </div>
      )
    },
    {
      title: "02. Discovery",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <Search className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            In-depth user research, rigorous requirements gathering, and strategic timeline and roadmap planning.
          </p>
        </div>
      )
    },
    {
      title: "03. Design",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <PenTool className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            Crafting intuitive user experiences and stunning, high-fidelity visual prototypes for your approval.
          </p>
        </div>
      )
    },
    {
      title: "04. Development",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <Code2 className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            Building out the solution meticulously with clean, scalable, thoroughly documented, and efficient code.
          </p>
        </div>
      )
    },
    {
      title: "05. Launch",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <Rocket className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            Detailed quality assurance, exhaustive cross-platform testing, final deployment, and celebrating your go-live.
          </p>
        </div>
      )
    },
    {
      title: "06. Optimization",
      content: (
        <div className="bg-secondary/20 border border-white/5 rounded-3xl p-8 shadow-xl backdrop-blur-sm hover:border-primary/30 transition-colors">
          <TrendingUp className="text-primary w-12 h-12 mb-6" />
          <p className="text-muted-foreground md:text-xl font-medium leading-relaxed">
            Continuous uptime monitoring, actionable data-driven improvements, and rapid feature scaling strategies moving forward.
          </p>
        </div>
      )
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-primary relative overflow-hidden">
      <Header onGetInTouch={() => setContactModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-10 md:pb-24 px-6 lg:px-8">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-widest bg-primary/5"
          >
            What We Offer
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">Expertise</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium"
          >
            Comprehensive digital solutions uniquely tailored to your actual business needs. From initial concept to heavy-scale deployment, we've got you covered.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32 px-6 lg:px-8 relative z-10">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {services.map((service, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={index}
                className="group flex flex-col space-y-8 p-10 rounded-[2.5rem] bg-secondary/30 border border-white/5 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:bg-secondary/50 relative overflow-hidden"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
                
                <div className="flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-background text-primary shadow-inner shadow-primary/20 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 relative z-10">
                  {service.icon}
                </div>
                <div className="space-y-4 flex-1 relative z-10">
                  <h3 className="text-3xl font-bold tracking-tight text-foreground">{service.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                </div>
                <ul className="space-y-3 pt-6 border-t border-white/10 relative z-10">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-base font-medium text-foreground/80">
                      <div className="w-2 h-2 rounded-full bg-primary mr-4 flex-shrink-0 shadow-[0_0_8px_rgba(123,97,255,0.8)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section with the Timeline Component */}
      <section className="relative z-10">
        <Timeline data={processSteps} />
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 lg:px-8 relative z-10">
        <div className="container mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto text-center space-y-10 rounded-[3rem] bg-foreground text-background p-16 md:p-32 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/30 rounded-full blur-[100px] pointer-events-none" />
            <h2 className="text-4xl md:text-7xl font-bold tracking-tight relative z-10 leading-tight">
              Ready to start your <br className="hidden md:block" /> Digital Transformation?
            </h2>
            <p className="text-xl md:text-2xl text-background/80 max-w-3xl mx-auto font-medium relative z-10">
              Don't let your big ideas stay just ideas. Book a free consultation with our architects and let's build the future now.
            </p>
            <div className="pt-10 relative z-10">
              <Button
                size="lg"
                className="h-16 px-12 rounded-full text-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(123,97,255,0.4)] transition-all hover:scale-105 group"
                onClick={() => setContactModalOpen(true)}
              >
                Book Free Consultation
                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <ContactModal open={contactModalOpen} onOpenChange={setContactModalOpen} source="services-page" />
    </div>
  );
};

export default Services;