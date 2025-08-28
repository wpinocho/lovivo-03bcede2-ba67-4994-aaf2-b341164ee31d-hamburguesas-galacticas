import { motion } from "framer-motion";
import { Plus, Sparkles } from "lucide-react";
import { CartItem } from "@/pages/Index";

interface MenuCardProps {
  item: Omit<CartItem, "quantity"> & { description: string; category: string };
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
  delay: number;
}

export const MenuCard = ({ item, onAddToCart, delay }: MenuCardProps) => {
  console.log("MenuCard rendered for item:", item.name);

  const handleAddToCart = () => {
    console.log("Adding to cart:", item.name);
    onAddToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
    });
  };

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      whileHover={{ y: -10 }}
      className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 backdrop-blur-sm border border-purple-500/30 rounded-2xl p-6 hover:border-green-400/50 transition-all duration-300 group"
    >
      <div className="text-center mb-4">
        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {item.image}
        </div>
        <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-green-400 transition-colors">
          {item.name}
        </h3>
        <p className="text-gray-300 mb-4 leading-relaxed">
          {item.description}
        </p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          <span className="text-2xl font-bold text-green-400">
            ${item.price}
          </span>
          <span className="text-sm text-gray-400">créditos</span>
        </div>
        
        <motion.button
          onClick={handleAddToCart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 p-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-green-500/25"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>
    </motion.div>
  );
};