import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, Rocket } from "lucide-react";
import { CartItem } from "@/pages/Index";

interface CartSectionProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  totalPrice: number;
}

export const CartSection = ({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onUpdateQuantity,
  totalPrice
}: CartSectionProps) => {
  console.log("CartSection rendered, isOpen:", isOpen, "items:", items);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-gradient-to-b from-purple-900 to-black border-l border-purple-500/30 z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <ShoppingBag className="w-6 h-6 mr-2 text-green-400" />
                  Carrito Espacial
                </h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-purple-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              {items.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">🛸</div>
                  <p className="text-gray-400 text-lg">
                    Tu carrito está vacío como el espacio
                  </p>
                  <p className="text-gray-500 mt-2">
                    ¡Agrega algunas hamburguesas cósmicas!
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-8">
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="bg-purple-800/30 rounded-lg p-4 border border-purple-500/20"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{item.image}</span>
                            <div>
                              <h3 className="font-semibold text-white">{item.name}</h3>
                              <p className="text-green-400">${item.price} créditos</p>
                            </div>
                          </div>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-1 bg-purple-600 hover:bg-purple-700 rounded"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="font-semibold text-white w-8 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 bg-purple-600 hover:bg-purple-700 rounded"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                          <span className="font-bold text-green-400">
                            ${item.price * item.quantity}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="border-t border-purple-500/30 pt-6">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xl font-bold text-white">Total:</span>
                      <span className="text-2xl font-bold text-green-400">
                        ${totalPrice} créditos
                      </span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-green-500/25"
                    >
                      <Rocket className="inline w-5 h-5 mr-2" />
                      Enviar a la Nave
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};