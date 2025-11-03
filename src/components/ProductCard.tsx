import { motion } from "framer-motion";
import { ShoppingCart, Eye } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
}

export const ProductCard = ({ name, price, image, description, category }: ProductCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-strong rounded-2xl overflow-hidden group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 glass text-xs font-medium rounded-full">
            {category}
          </span>
        </div>

        {/* Hover Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center gap-4"
        >
          <AnimatedButton size="icon" variant="secondary" glowColor="cyan">
            <Eye className="w-5 h-5" />
          </AnimatedButton>
          <AnimatedButton size="icon" glowColor="pink">
            <ShoppingCart className="w-5 h-5" />
          </AnimatedButton>
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-display font-bold mb-2">{name}</h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gradient">
            ${price.toFixed(2)}
          </span>
          <AnimatedButton size="sm" glowColor="pink">
            Add to Cart
          </AnimatedButton>
        </div>
      </div>

      {/* Animated border effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        whileHover={{
          boxShadow: "0 0 20px rgba(255, 183, 197, 0.4)",
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
};
