import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useState } from "react";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Cosmic Macaron Tower",
      price: 24.99,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=400",
    },
    {
      id: 2,
      name: "Nebula Cake",
      price: 45.99,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    },
  ]);

  const updateQuantity = (id: number, change: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + change) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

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
            Your Cart
          </h1>
          <p className="text-xl text-muted-foreground">
            {cartItems.length} items ready for checkout
          </p>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <ShoppingBag className="w-24 h-24 mx-auto mb-6 text-muted-foreground" />
            <h2 className="text-3xl font-display font-bold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Start adding some cosmic treats!
            </p>
            <AnimatedButton size="lg" glowColor="pink">
              Browse Menu
            </AnimatedButton>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-strong rounded-2xl p-6 flex gap-6 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <h3 className="text-xl font-display font-bold mb-2">{item.name}</h3>
                    <p className="text-2xl font-bold text-primary">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-8 h-8 rounded-full glass flex items-center justify-center hover:neon-border"
                    >
                      <Minus className="w-4 h-4" />
                    </motion.button>

                    <motion.span
                      key={item.quantity}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                      className="w-12 text-center font-bold text-lg"
                    >
                      {item.quantity}
                    </motion.span>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-8 h-8 rounded-full glass flex items-center justify-center hover:neon-border"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.button>
                  </div>

                  {/* Remove Button */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => removeItem(item.id)}
                    className="text-destructive hover:text-destructive/80"
                  >
                    <Trash2 className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-strong rounded-2xl p-8 h-fit sticky top-32"
            >
              <h2 className="text-2xl font-display font-bold mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <motion.span
                    key={subtotal}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="font-semibold"
                  >
                    ${subtotal.toFixed(2)}
                  </motion.span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax (10%)</span>
                  <span className="font-semibold">${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <motion.span
                    key={total}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    className="text-gradient"
                  >
                    ${total.toFixed(2)}
                  </motion.span>
                </div>
              </div>

              <AnimatedButton size="lg" className="w-full mb-4" glowColor="pink">
                Proceed to Checkout
              </AnimatedButton>

              <AnimatedButton
                size="lg"
                variant="outline"
                className="w-full"
                glowColor="cyan"
              >
                Continue Shopping
              </AnimatedButton>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
