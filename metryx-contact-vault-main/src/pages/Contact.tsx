import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactModal } from "@/components/ContactModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { motion } from "framer-motion";

const Contact = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-8 h-8 text-primary" />,
      title: "Our Location",
      details: "Mohali, Punjab, India",
    },
    {
      icon: <Phone className="w-8 h-8 text-primary" />,
      title: "Phone Number",
      details: "+91-6239686446",
    },
    {
      icon: <Mail className="w-8 h-8 text-primary" />,
      title: "Email Address",
      details: "metryxtechnologies@gmail.com",
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-primary/20 selection:text-primary relative">
      <Header onGetInTouch={() => setIsModalOpen(true)} />

      {/* Hero Section */}
      <section className="relative pt-40 md:pt-48 pb-16 md:pb-24 px-6 lg:px-8 border-b border-white/5 bg-background overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-semibold text-primary uppercase tracking-widest bg-primary/5"
          >
            Contact
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground drop-shadow-2xl"
          >
            Let's build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">together.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light"
          >
            Have a project in mind or just want to say hi? We'd love to hear from you.
          </motion.p>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 lg:px-8 bg-background relative z-10">
        <div className="container mx-auto max-w-7xl">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
            
            {/* Contact Info & Map */}
            <div className="space-y-12 h-full flex flex-col">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
                {contactInfo.map((item, index) => (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    key={index}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-8 bg-secondary/20 border border-white/5 rounded-3xl shadow-lg transition-transform hover:-translate-y-1"
                  >
                    <div className="p-5 rounded-[1.5rem] bg-background shadow-inner border border-white/5">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight mb-2 text-white">{item.title}</h3>
                      <p className="text-lg font-medium text-muted-foreground">{item.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Section */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10 relative h-full min-h-[350px] w-full bg-secondary/10"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109741.02912911311!2d76.69348821644755!3d30.73506264436677!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed0be66ec96b%3A0xa5ff67f9527319fe!2sSahibzada%20Ajit%20Singh%20Nagar%2C%20Punjab!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(1.2)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full opacity-60 hover:opacity-100 transition-opacity duration-700"
                ></iframe>
              </motion.div>
            </div>

            {/* Contact Form */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-10 md:p-14 rounded-[3rem] bg-secondary/30 border border-white/10 shadow-2xl backdrop-blur-md relative"
            >
              <div className="mb-10">
                <h2 className="text-4xl font-bold tracking-tight mb-4 text-white">Send a Message</h2>
                <p className="text-lg text-muted-foreground font-light">Fill out the form below and we'll get back to you within 24 hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="name" className="text-sm font-semibold tracking-wider uppercase text-white/70">Name</label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="bg-background/50 border-white/10 h-14 text-lg rounded-2xl focus-visible:ring-primary/50"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="email" className="text-sm font-semibold tracking-wider uppercase text-white/70">Email</label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className="bg-background/50 border-white/10 h-14 text-lg rounded-2xl focus-visible:ring-primary/50"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label htmlFor="subject" className="text-sm font-semibold tracking-wider uppercase text-white/70">Subject</label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    required
                    className="bg-background/50 border-white/10 h-14 text-lg rounded-2xl focus-visible:ring-primary/50"
                  />
                </div>

                <div className="space-y-3">
                  <label htmlFor="message" className="text-sm font-semibold tracking-wider uppercase text-white/70">Message</label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    required
                    className="min-h-[180px] bg-background/50 border-white/10 text-lg rounded-2xl resize-none p-4 focus-visible:ring-primary/50"
                  />
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-16 rounded-full text-lg font-bold bg-primary text-white hover:bg-primary/90 shadow-[0_0_30px_rgba(123,97,255,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98]"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    {!isSubmitting && <Send className="ml-3 w-5 h-5" />}
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
      <ContactModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        source="contact-page"
      />
    </div>
  );
};

export default Contact;