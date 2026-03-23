import { useState } from "react";
import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Palette, Rocket, Shield, Zap, TrendingUp } from "lucide-react";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { BentoGrid, BentoGridItem } from "@/components/ui/BentoGrid";
import { motion } from "framer-motion";

const Index = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const features = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Custom Development",
      description: "Tailored solutions built from scratch to match your unique business needs and goals with robust architecture.",
      className: "md:col-span-2",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Handcrafted Design",
      description: "Beautiful, pixel-perfect interfaces that focus on typography, spacing, and elite user experience.",
      className: "md:col-span-1",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lighting Fast",
      description: "Optimized performance ensuring quick load times.",
      className: "md:col-span-1",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure Architecture",
      description: "Enterprise-grade security measures protecting your data and users from day one.",
      className: "md:col-span-2",
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Scalable Systems",
      description: "Architecture designed to seamlessly grow with your business.",
      className: "md:col-span-2",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "SEO Optimized",
      description: "Built-in best practices to help your product rank higher naturally.",
      className: "md:col-span-1",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-primary relative overflow-hidden">
      <Header onGetInTouch={() => setContactModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20">
        <AnimatedBackground>
          <div className="container mx-auto px-6 lg:px-8 relative z-10 h-full flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium mb-8 backdrop-blur-sm shadow-[0_0_20px_rgba(123,97,255,0.2)]"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-primary mr-2 animate-pulse shadow-[0_0_10px_rgba(123,97,255,0.8)]"></span>
              <span className="text-primary font-semibold tracking-wide">Available for new projects</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter text-foreground leading-[1.1] mb-6 drop-shadow-2xl"
            >
              Crafting Digital <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent animate-gradient-x">Experiences</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium mb-10"
            >
              We design and develop premium web applications.
              Minimal, fast, and engineered to scale with your business.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 px-8 rounded-full text-lg font-semibold bg-foreground text-background hover:bg-foreground/90 transition-all hover:scale-105 active:scale-95 shadow-[0_10px_40px_-10px_rgba(255,255,255,0.2)]"
                onClick={() => setContactModalOpen(true)}
              >
                Start a Project
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="w-full sm:w-auto h-14 px-8 rounded-full text-lg font-semibold border-white/20 bg-transparent hover:bg-white/10 transition-all hover:scale-105 active:scale-95 backdrop-blur-md"
              >
                <Link to="/projects">View Work</Link>
              </Button>
            </motion.div>
          </div>
        </AnimatedBackground>

        {/* Scroll Indicator
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-20"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2 font-semibold">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
        </motion.div> */}
      </section>

      {/* Features Bento Grid Section */}
      <section className="py-32 px-6 lg:px-8 bg-background relative z-10">
        <div className="container mx-auto">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Built for the modern web.
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground">
              A comprehensive approach to development, combining aesthetic excellence with technical rigor.
            </p>
          </div>

          <BentoGrid className="max-w-6xl mx-auto">
            {features.map((feature, i) => (
              <BentoGridItem
                key={i}
                title={feature.title}
                description={feature.description}
                header={
                  <div className="flex flex-1 w-full h-full min-h-[6rem] items-center justify-center rounded-xl bg-gradient-to-br from-neutral-900/50 to-neutral-800/50 border border-white/5 relative overflow-hidden group-hover/bento:bg-primary/5 transition duration-500">
                    <div className="text-white/5 group-hover/bento:text-primary/10 transition-all duration-700 absolute scale-[4] md:scale-[6] lg:scale-[8] rotate-12 group-hover/bento:-rotate-12 pointer-events-none">
                      {feature.icon}
                    </div>
                  </div>
                }
                icon={feature.icon}
                className={feature.className}
              />
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* Premium CTA Section */}
      <section className="py-32 px-6 lg:px-8 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/5 animate-aurora pointer-events-none" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="max-w-5xl mx-auto text-center space-y-10 rounded-[3rem] bg-gradient-to-br from-[#0f0f12] to-[#1a1a24] border border-white/10 p-16 md:p-32 shadow-2xl relative overflow-hidden"
          >
            {/* Glowing orbs inside CTA */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px] transform translate-x-1/2 -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-600/20 rounded-full blur-[100px] transform -translate-x-1/2 translate-y-1/2 pointer-events-none" />

            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white relative z-10 leading-tight drop-shadow-lg">
              Ready to elevate your <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-400">online presence?</span>
            </h2>
            <p className="text-xl md:text-3xl text-white/70 max-w-3xl mx-auto relative z-10 font-medium leading-relaxed">
              Let's create something remarkable together. Get in touch to discuss your next project.
            </p>
            <div className="pt-10 relative z-10">
              <Button
                size="lg"
                className="h-16 px-12 rounded-full text-xl font-bold bg-white text-black hover:bg-white/90 shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95 group"
                onClick={() => setContactModalOpen(true)}
              >
                Let's Talk <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
      <ContactModal
        open={contactModalOpen}
        onOpenChange={setContactModalOpen}
        source="homepage-hero"
      />
    </div>
  );
};

export default Index;