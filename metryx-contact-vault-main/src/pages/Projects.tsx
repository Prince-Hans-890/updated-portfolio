import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Maximize2 } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import Autoplay from "embla-carousel-autoplay";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const Projects = () => {
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const projects = [
    {
      title: "E-commerce Shoe Store",
      description: "A high-performance digital storefront optimized for the footwear industry, focusing on conversion-driven UX.",
      images: ["/shoes2.png", "/s1.jpeg", "/s2.jpeg", "/shoe.jpeg", "/s11.jpeg", "/ss.png"],
      tags: ["E-commerce", "React", "Node.js"],
      bulletPoints: [
        "Advanced filtering by size and color",
        "Sub-second page loads via edge caching",
        "Secure one-click checkout integration",
        "Real-time inventory synchronization"
      ],
    },
    {
      title: "Real Estate Website",
      description: "A luxury property ecosystem featuring real-time MLS integration and immersive visual tours.",
      images: ["/rs1.jpg", "/rs2.jpg", "/rs3.jpg", "/rs5.jpeg", "/rs10.jpeg"],
      tags: ["Real Estate", "TypeScript", "Maps API"],
      bulletPoints: [
        "Interactive 4K virtual property tours",
        "Live MLS data synchronization",
        "Advanced mortgage calculators",
        "Secure client document portal"
      ],
    },
    {
      title: "Restaurant Website",
      description: "A full-stack culinary platform managing seasonal digital menus and automated kitchen lead times.",
      images: ["/rest.png", "/rest2.png", "/rest%203.png", "/rest4.png", "/rest5.png"],
      tags: ["Restaurant", "React", "Firebase"],
      bulletPoints: [
        "Live table reservation with POS sync",
        "Custom CMS for menu updates",
        "Integrated delivery logistics",
        "Automated SMS notifications"
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20 selection:text-primary relative">
      <Header onGetInTouch={() => setContactModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-20 md:pb-32 px-6 lg:px-8 border-b border-border/10 bg-background overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-widest bg-primary/5"
          >
            Portfolio
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-foreground drop-shadow-2xl"
          >
            Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">Work</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light"
          >
            A showcase of functional and high-performance digital solutions built for modern businesses.
          </motion.p>
        </div>
      </section>

      {/* Projects Timeline/Stack */}
      <section className="py-24 md:py-40 px-6 lg:px-8 relative bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="space-y-40 md:space-y-64">
            {projects.map((project, index) => (
              <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                key={index}
                className={cn(
                  "flex flex-col gap-12 lg:gap-24 items-center group relative",
                  index % 2 !== 0 ? "lg:flex-row-reverse" : "lg:flex-row"
                )}
              >
                {/* Visual Number background */}
                <div className={cn(
                  "absolute -z-10 text-[15rem] md:text-[25rem] font-black text-white/[0.02] tracking-tighter select-none top-1/2 -translate-y-1/2 pointer-events-none",
                  index % 2 !== 0 ? "-left-20" : "-right-20"
                )}>
                  0{index + 1}
                </div>

                {/* Image Section */}
                <div className="w-full lg:w-7/12 relative space-y-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <div className="cursor-zoom-in relative rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-[0_0_40px_rgba(123,97,255,0.3)] ring-1 ring-white/10 group-hover:scale-[1.02]">
                        <Carousel
                          opts={{ loop: true }}
                          plugins={[Autoplay({ delay: 5000, stopOnInteraction: false })]}
                          className="w-full bg-secondary/10"
                        >
                          <CarouselContent>
                            {project.images.map((img, i) => (
                              <CarouselItem key={i}>
                                <div className="aspect-[4/3] sm:aspect-[16/10] relative w-full flex items-center justify-center p-6 md:p-10">
                                  <img
                                    src={img}
                                    alt={`${project.title} screenshot ${i + 1}`}
                                    className="w-full h-full object-cover rounded-2xl shadow-xl transition-transform duration-1000 group-hover:scale-105"
                                  />
                                  <div className="absolute inset-0 bg-background/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                                    <div className="bg-background text-foreground rounded-full p-6 shadow-2xl transform scale-75 group-hover:scale-100 transition-all duration-500 border border-white/10">
                                      <Maximize2 className="w-8 h-8" />
                                    </div>
                                  </div>
                                </div>
                              </CarouselItem>
                            ))}
                          </CarouselContent>
                        </Carousel>
                      </div>
                    </DialogTrigger>

                    <DialogContent className="max-w-[95vw] md:max-w-[90vw] h-[90vh] p-0 border-none bg-black/95 shadow-none flex items-center justify-center">
                      <Carousel opts={{ loop: true }} className="w-full h-full">
                        <CarouselContent className="items-center h-full">
                          {project.images.map((img, i) => (
                            <CarouselItem key={i} className="flex justify-center items-center h-full py-8">
                              <img
                                src={img}
                                alt="Full view"
                                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                              />
                            </CarouselItem>
                          ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-4 md:left-8 bg-white/10 hover:bg-white/20 text-white border-none h-16 w-16" />
                        <CarouselNext className="right-4 md:right-8 bg-white/10 hover:bg-white/20 text-white border-none h-16 w-16" />
                      </Carousel>
                    </DialogContent>
                  </Dialog>
                </div>

                {/* Text Content */}
                <div className="w-full lg:w-5/12 space-y-10">
                  <div className="space-y-6">
                    <div className="flex flex-wrap gap-3">
                      {project.tags.map((tag, i) => (
                        <Badge key={i} variant="secondary" className="px-4 py-1.5 text-sm font-semibold bg-secondary/50 text-secondary-foreground border border-white/5 backdrop-blur-sm rounded-full">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                      {project.title}
                    </h2>
                    <p className="text-xl text-muted-foreground leading-relaxed font-light">
                      {project.description}
                    </p>
                  </div>

                  <ul className="space-y-6 pt-6 border-t border-white/10">
                    {project.bulletPoints.map((point, i) => (
                      <li key={i} className="flex items-start text-lg text-foreground/80">
                        <CheckCircle2 className="text-primary w-6 h-6 mr-4 mt-1 shrink-0 shadow-[0_0_10px_rgba(123,97,255,0.5)] rounded-full" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <ContactModal open={contactModalOpen} onOpenChange={setContactModalOpen} source="projects-page" />
    </div>
  );
};

export default Projects;