import { ShoppingCart, Zap } from "lucide-react";
import { motion } from "framer-motion";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export const Header = ({ cartItemsCount, onCartClick }: HeaderProps) => {
  console.log("Header rendered with cart items count:", cartItemsCount);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/30"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center space-x-2"
          whileHover={{ scale: 1.05 }}
        >
          <Zap className="w-8 h-8 text-green-400" />
          <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            COSMIC BURGERS
          </h1>
        </motion.div>
        
        <nav className="hidden md:flex space-x-8">
          <a href="#menu" className="hover:text-green-400 transition-colors">Menú Galáctico</a>
          <a href="#about" className="hover:text-green-400 transition-colors">Sobre Nosotros</a>
          <a href="#contact" className="hover:text-green-400 transition-colors">Contacto</a>
        </nav>
        
        <motion.button
          onClick={onCartClick}
          className="relative p-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ShoppingCart className="w-6 h-6" />
          {cartItemsCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-2 -right-2 bg-green-400 text-black text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold"
            >
              {cartItemsCount}
            </motion.span>
          )}
        </motion.button>
      </div>
    </motion.header>
  );
};