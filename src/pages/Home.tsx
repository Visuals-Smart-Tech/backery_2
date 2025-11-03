import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { ProductCard } from "@/components/ProductCard";
import heroImage from "@/assets/hero-bakery.jpg";

const Home = () => {
  const featuredProducts = [
    {
      name: "Cosmic Macaron Tower",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=800",
      description: "A celestial stack of handcrafted macarons in dreamy pastel flavors",
      category: "Macarons",
    },
    {
      name: "Nebula Cake",
      price: 45.99,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
      description: "Layers of cosmic flavors with edible stardust and neon frosting",
      category: "Cakes",
    },
    {
      name: "Stardust Tart",
      price: 18.99,
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800",
      description: "Delicate pastry filled with vanilla cream and sparkling sugar crystals",
      category: "Tarts",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Futuristic Bakery"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full"
              animate={{
                y: [0, -1000],
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: "100%",
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-6"
          >
            <Sparkles className="w-16 h-16 mx-auto text-primary animate-pulse" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold mb-6"
          >
            <span className="text-gradient">A Universe of Taste</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-2xl md:text-3xl font-display mb-12 text-foreground"
          >
            Crafted in Art
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <AnimatedButton size="lg" glowColor="pink" className="text-lg px-8">
              Enter Bakery
              <ArrowRight className="ml-2 w-5 h-5" />
            </AnimatedButton>
            <AnimatedButton size="lg" variant="outline" glowColor="cyan" className="text-lg px-8">
              View Menu
            </AnimatedButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary flex justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-primary rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl font-display font-bold mb-4 text-gradient">
            Featured Creations
          </h2>
          <p className="text-xl text-muted-foreground">
            Discover our most magical pastries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Daily Special */}
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-strong rounded-3xl p-12 text-center neon-border relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-glow opacity-50" />
          <div className="relative z-10">
            <span className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold mb-6">
              Today's Special
            </span>
            <h3 className="text-4xl font-display font-bold mb-4 text-gradient">
              Galaxy Chocolate Cake
            </h3>
            <p className="text-xl text-muted-foreground mb-8">
              Rich chocolate layers with cosmic swirl frosting and edible glitter
            </p>
            <AnimatedButton size="lg" glowColor="yellow">
              Order Now - 30% Off
            </AnimatedButton>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
