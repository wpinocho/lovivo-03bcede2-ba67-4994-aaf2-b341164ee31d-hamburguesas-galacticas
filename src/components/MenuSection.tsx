import { motion } from "framer-motion";
import { MenuCard } from "./MenuCard";
import { CartItem } from "@/pages/Index";

interface MenuSectionProps {
  onAddToCart: (item: Omit<CartItem, "quantity">) => void;
}

export const MenuSection = ({ onAddToCart }: MenuSectionProps) => {
  console.log("MenuSection component rendered");

  const menuItems = [
    {
      id: "1",
      name: "Nebula Burger",
      description: "Carne de meteorito con queso galáctico y salsa de estrellas",
      price: 299,
      image: "🌌",
      category: "Clásicas Cósmicas"
    },
    {
      id: "2",
      name: "Alien Supreme",
      description: "Triple carne alienígena con vegetales de Marte y salsa UFO",
      price: 399,
      image: "👽",
      category: "Especiales"
    },
    {
      id: "3",
      name: "Quantum Veggie",
      description: "Hamburguesa vegana con proteínas de algas espaciales",
      price: 249,
      image: "🥬",
      category: "Vegetarianas"
    },
    {
      id: "4",
      name: "Black Hole",
      description: "La hamburguesa más intensa del universo con salsa gravitacional",
      price: 449,
      image: "🕳️",
      category: "Especiales"
    },
    {
      id: "5",
      name: "Solar Flare",
      description: "Hamburguesa picante con chiles de Venus y salsa solar",
      price: 329,
      image: "☀️",
      category: "Picantes"
    },
    {
      id: "6",
      name: "Moon Cheese",
      description: "Hamburguesa con queso lunar derretido y hierbas de Júpiter",
      price: 279,
      image: "🌙",
      category: "Clásicas Cósmicas"
    }
  ];

  const categories = [...new Set(menuItems.map(item => item.category))];

  return (
    <section id="menu" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Menú Galáctico
          </h2>
          <p className="text-xl text-gray-300">
            Sabores de todo el universo, preparados con amor intergaláctico
          </p>
        </motion.div>

        {categories.map((category, categoryIndex) => (
          <div key={category} className="mb-16">
            <motion.h3
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="text-3xl font-bold mb-8 text-purple-300"
            >
              {category}
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems
                .filter(item => item.category === category)
                .map((item, index) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAddToCart={onAddToCart}
                    delay={index * 0.1}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};