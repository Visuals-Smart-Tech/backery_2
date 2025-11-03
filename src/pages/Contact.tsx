import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      content: "+1 (555) 123-4567",
      color: "pink",
    },
    {
      icon: Mail,
      title: "Email",
      content: "hello@nebulabakery.com",
      color: "cyan",
    },
    {
      icon: MapPin,
      title: "Location",
      content: "123 Cosmic Lane, Dreamland",
      color: "yellow",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-display font-bold mb-6 text-gradient">
            Get In Touch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions or want to place a special order? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-3xl p-8 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-glow opacity-20 pointer-events-none" />
            
            <h2 className="text-3xl font-display font-bold mb-6 relative z-10">
              Send us a message
            </h2>

            <form className="space-y-6 relative z-10">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  placeholder="Your name"
                  className="glass-strong border-border focus:neon-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="glass-strong border-border focus:neon-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <Input
                  placeholder="What's this about?"
                  className="glass-strong border-border focus:neon-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <Textarea
                  placeholder="Tell us more..."
                  rows={6}
                  className="glass-strong border-border focus:neon-border resize-none"
                />
              </div>

              <AnimatedButton size="lg" className="w-full" glowColor="pink">
                Send Message
                <Send className="ml-2 w-5 h-5" />
              </AnimatedButton>
            </form>
          </motion.div>

          {/* Contact Info */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="glass-strong rounded-2xl p-8 hover:neon-border transition-all group"
              >
                <div className="flex items-start gap-6">
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center ${
                      info.color === "pink"
                        ? "bg-primary/20 text-primary"
                        : info.color === "cyan"
                        ? "bg-secondary/20 text-secondary"
                        : "bg-accent/20 text-accent"
                    }`}
                  >
                    <info.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold mb-2">
                      {info.title}
                    </h3>
                    <p className="text-muted-foreground">{info.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Help Bot */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="glass-strong rounded-2xl p-8 neon-border-cyan relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-secondary opacity-10" />
              <div className="relative z-10">
                <h3 className="text-2xl font-display font-bold mb-4">
                  Need instant help?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Our AI assistant is available 24/7 to answer your questions
                </p>
                <AnimatedButton variant="secondary" glowColor="cyan">
                  Chat with Bot
                </AnimatedButton>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
