import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Zap } from "lucide-react";

export const FooterSection = () => {
  console.log("FooterSection component rendered");

  return (
    <footer className="bg-black/80 border-t border-purple-500/30 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center justify-center md:justify-start space-x-2 mb-4">
              <Zap className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                COSMIC BURGERS
              </h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Sirviendo las mejores hamburguesas del universo desde 2157. 
              Ingredientes frescos de toda la galaxia, preparados con amor intergaláctico.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h4 className="text-xl font-bold text-white mb-6">Contacto Intergaláctico</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">Estación Espacial Alpha-7</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">+1-800-COSMIC</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">info@cosmicburgers.galaxy</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center md:text-right"
          >
            <h4 className="text-xl font-bold text-white mb-6">Horarios Galácticos</h4>
            <div className="space-y-2 text-gray-300">
              <p>Lun - Vie: 24/7 Tiempo Terrestre</p>
              <p>Sáb - Dom: 24/7 Tiempo Terrestre</p>
              <p className="text-green-400 font-semibold mt-4">
                ¡Siempre abierto para aliens hambrientos!
              </p>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="border-t border-purple-500/30 mt-12 pt-8 text-center"
        >
          <p className="text-gray-400">
            © 2157 Cosmic Burgers. Todos los derechos reservados en toda la galaxia. 
            <span className="text-green-400"> Made with 💚 for aliens everywhere</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
};