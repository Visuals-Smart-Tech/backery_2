import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ButtonProps } from "@/components/ui/button";
import { ReactNode } from "react";

interface AnimatedButtonProps extends ButtonProps {
  children: ReactNode;
  glowColor?: "pink" | "cyan" | "yellow";
}

export const AnimatedButton = ({
  children,
  glowColor = "pink",
  className,
  ...props
}: AnimatedButtonProps) => {
  const glowClass = {
    pink: "hover:shadow-neon-pink",
    cyan: "hover:shadow-neon-cyan",
    yellow: "hover:shadow-neon-yellow",
  }[glowColor];

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
        className={`relative overflow-hidden transition-all duration-300 ${glowClass} ${className}`}
        {...props}
      >
        <motion.span
          className="absolute inset-0 bg-gradient-primary opacity-0"
          whileHover={{ opacity: 0.2 }}
          transition={{ duration: 0.3 }}
        />
        <span className="relative z-10">{children}</span>
      </Button>
    </motion.div>
  );
};
