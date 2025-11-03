import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Cakes", "Macarons", "Tarts", "Cookies", "Pastries"];

  const products = [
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
    {
      name: "Galaxy Cookies",
      price: 12.99,
      image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800",
      description: "Colorful cookies with swirl patterns resembling distant galaxies",
      category: "Cookies",
    },
    {
      name: "Aurora Croissant",
      price: 8.99,
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800",
      description: "Flaky croissant with shimmering glaze that changes colors",
      category: "Pastries",
    },
    {
      name: "Moonlight Cake",
      price: 39.99,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
      description: "White chocolate cake with silver pearl decorations",
      category: "Cakes",
    },
  ];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-6xl font-display font-bold mb-4 text-gradient">
            Our Menu
          </h1>
          <p className="text-xl text-muted-foreground">
            Explore our constellation of delicious creations
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? "glass-strong neon-border"
                  : "glass hover:glass-strong"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Menu;
