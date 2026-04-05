import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const ShopCard = ({ shop, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -12, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)" }}
      className="bg-white rounded-2xl overflow-hidden shadow-soft border border-gray-100 group transition-all duration-300"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={shop.image}
          alt={shop.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-primary shadow-sm uppercase tracking-wider">
            {shop.category}
          </span>
        </div>
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md rounded-full px-2 py-1 flex items-center gap-1 shadow-sm">
          <Star size={12} className="text-yellow-500 fill-yellow-500" />
          <span className="text-xs font-bold text-text-primary">{shop.rating}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-poppins font-bold text-xl text-text-primary group-hover:text-primary transition-colors">
            {shop.name}
          </h3>
          <div className="flex items-center gap-1 text-text-secondary text-sm">
            <MapPin size={14} className="text-primary" />
            <span>{shop.distance} km</span>
          </div>
        </div>
        
        <p className="text-text-secondary text-sm mb-6 line-clamp-2 leading-relaxed">
          {shop.description}
        </p>

        <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-bold text-text-secondary">
                {i}
              </div>
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-white bg-primary-light flex items-center justify-center text-[10px] font-bold text-primary">
              +12
            </div>
          </div>
          <Link
            to={`/shops/${shop.id}`}
            className="text-primary font-bold text-sm flex items-center gap-2 group/btn"
          >
            View Shop
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ShopCard;
