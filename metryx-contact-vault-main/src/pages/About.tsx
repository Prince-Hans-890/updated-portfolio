import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Users, Target, Award, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const stats = [
    { icon: <Users className="w-8 h-8" />, number: "50+", label: "Happy Clients" },
    { icon: <Award className="w-8 h-8" />, number: "100+", label: "Projects Delivered" },
    { icon: <TrendingUp className="w-8 h-8" />, number: "98%", label: "Client Satisfaction" },
    { icon: <Target className="w-8 h-8" />, number: "5+", label: "Years Experience" },
  ];

  const values = [
    {
      title: "Innovation",
      description: "We constantly explore new technologies and methodologies to deliver cutting-edge solutions.",
    },
    {
      title: "Quality",
      description: "Excellence is our standard. Every project undergoes rigorous testing and quality assurance.",
    },
    {
      title: "Collaboration",
      description: "Your success is our success. We work closely with clients as partners, not just vendors.",
    },
    {
      title: "Integrity",
      description: "Transparency, honesty, and ethical practices guide everything we do, building trust.",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary relative">
      <Header onGetInTouch={() => setContactModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 lg:px-8 bg-background overflow-hidden border-b border-white/5">
        <div className="absolute top-[-20%] left-[20%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-widest bg-primary/5"
          >
            Our Story
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground leading-[1.1] drop-shadow-2xl"
          >
            Building digital <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">foundations for tomorrow.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
          >
            We're a team of passionate developers, designers, and strategists dedicated to transforming businesses through innovative digital solutions.
          </motion.p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 md:py-32 px-6 lg:px-8 relative bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            {/* Story Text */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2 space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Our Journey</h2>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
                <p>
                  Founded in 2024, Metryx Technologies emerged from a simple belief: every business deserves
                  a powerful digital presence that drives real results. What started as a small team has grown into a full-service web development agency serving clients globally.
                </p>
                <p>
                  From day one, our focus has been simple - clarity over clutter, performance over promises, and results over buzzwords.
                </p>
                <blockquote className="border-l-4 border-primary pl-6 py-4 text-foreground font-medium italic my-10 bg-gradient-to-r from-primary/5 to-transparent rounded-r-2xl">
                  "A website isn't art—it's a tool. If it doesn't work, it doesn't matter how good it looks."
                </blockquote>
                <p>
                  That's the standard we bring to every project at Metryx.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full lg:w-1/2"
            >
              <div className="grid grid-cols-2 gap-6 md:gap-8">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center text-center space-y-4 p-10 rounded-3xl bg-secondary/20 border border-white/5 shadow-xl backdrop-blur-sm transition-all hover:-translate-y-2 hover:bg-secondary/40 hover:border-primary/30 group"
                  >
                    <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-5xl font-black text-foreground drop-shadow-md">
                        {stat.number}
                      </div>
                      <div className="text-sm font-semibold tracking-wider uppercase text-muted-foreground mt-3">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 px-6 lg:px-8 border-t border-white/5 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="max-w-3xl mb-16 md:mb-24">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">Our Core Values</h2>
            <p className="text-xl text-muted-foreground leading-relaxed font-light">
              These principles guide our work and define who we are as a team and as a partner to your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {values.map((value, index) => (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={index}
                className="group flex flex-col space-y-4 p-12 rounded-[2.5rem] bg-secondary/30 transition-all hover:bg-secondary/50 hover:-translate-y-2 shadow-xl border border-white/5 hover:border-primary/30 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <h3 className="text-3xl font-bold tracking-tight text-foreground relative z-10">
                  {value.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed font-light relative z-10">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ContactModal open={contactModalOpen} onOpenChange={setContactModalOpen} source="about-page" />
    </div>
  );
};

export default About;