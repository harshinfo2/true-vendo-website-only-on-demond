import { motion } from "framer-motion";
import { Search, Zap, MapPin, ShoppingBag, CreditCard, Heart } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Discover Nearby Shops",
    desc: "Find the best local vendors in your neighborhood with real-time availability.",
    color: "bg-blue-100/50 text-primary",
  },
  {
    icon: Zap,
    title: "Fast Delivery (10–30 mins)",
    desc: "Lightning fast doorstep delivery from your favorite local stores.",
    color: "bg-green-100/50 text-secondary",
  },
  {
    icon: MapPin,
    title: "Live Order Tracking",
    desc: "Stay updated with real-time GPS tracking of your delivery partner.",
    color: "bg-yellow-100/50 text-yellow-600",
  },
  {
    icon: ShoppingBag,
    title: "Multi-Category Shopping",
    desc: "Order groceries, medicines, electronics, or even a custom request.",
    color: "bg-purple-100/50 text-purple-600",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    desc: "Multiple safe payment options including UPI, Cards, and Cash on Delivery.",
    color: "bg-red-100/50 text-red-600",
  },
  {
    icon: Heart,
    title: "Favorite Shops System",
    desc: "Save your go-to local vendors for quick re-ordering in one tap.",
    color: "bg-pink-100/50 text-pink-600",
  },
];

const FeatureCard = ({ feature, index }) => {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
      className="bg-white p-8 rounded-2xl border border-gray-100 shadow-soft transition-all duration-300"
    >
      <div className={`w-14 h-14 ${feature.color} rounded-xl flex items-center justify-center mb-6`}>
        <Icon size={28} />
      </div>
      <h3 className="font-poppins font-bold text-xl text-text-primary mb-3">
        {feature.title}
      </h3>
      <p className="text-text-secondary leading-relaxed">
        {feature.desc}
      </p>
    </motion.div>
  );
};

const Features = () => {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="text-center max-w-2xl mx-auto mb-16 px-6">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block"
        >
          Key Features
        </motion.span>
        <motion.h2 
          className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Everything you need in one powerful <span className="text-secondary">App</span>
        </motion.h2>
        <motion.p 
          className="text-text-secondary text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          TrueVendo empowers both customers and local shopkeepers with a seamless, high-tech delivery ecosystem.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <FeatureCard key={index} feature={feature} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Features;
