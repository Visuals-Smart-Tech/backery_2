import { motion } from "framer-motion";
import { Sparkles, Heart, Award, Users } from "lucide-react";

const About = () => {
  const milestones = [
    { year: "2020", title: "Founded", description: "Our journey began with a dream" },
    { year: "2021", title: "First Award", description: "Best Futuristic Bakery Design" },
    { year: "2023", title: "Expansion", description: "Opened 3 new cosmic locations" },
    { year: "2025", title: "Innovation", description: "Launched AR pastry experience" },
  ];

  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "Every creation is crafted with love and artistic vision",
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Pushing boundaries where food meets technology and art",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Only the finest ingredients from across the cosmos",
    },
    {
      icon: Users,
      title: "Community",
      description: "Building connections through shared sweet experiences",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-6xl font-display font-bold mb-6 text-gradient">
            Our Story
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Where dreams take shape and flavors transcend reality. We're not just a bakery—
            we're a portal to a universe where every bite is an adventure.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-strong rounded-2xl p-8 text-center hover:neon-border transition-all"
            >
              <value.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-display font-bold mb-3">{value.title}</h3>
              <p className="text-muted-foreground text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl font-display font-bold text-center mb-12 text-gradient">
            Our Journey
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-primary" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "text-right" : "text-left"}`}>
                    <div className="glass-strong rounded-2xl p-6 inline-block">
                      <span className="text-3xl font-display font-bold text-gradient">
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-bold mt-2">{milestone.title}</h3>
                      <p className="text-muted-foreground mt-2">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="w-4 h-4 rounded-full bg-primary relative z-10 shadow-neon-pink" />

                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-12 text-center neon-border-cyan"
        >
          <Sparkles className="w-16 h-16 mx-auto mb-6 text-secondary" />
          <h2 className="text-4xl font-display font-bold mb-6">Our Mission</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            To create a multisensory experience where artisan baking meets futuristic design,
            bringing joy and wonder to every customer who steps into our cosmic kitchen.
            We believe that food should be an art form, a story, and a journey all at once.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
