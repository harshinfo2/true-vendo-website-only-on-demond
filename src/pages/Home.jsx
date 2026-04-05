import Hero from "../components/Hero";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import AppShowcase from "../components/AppShowcase";
import Testimonials from "../components/Testimonials";
import ShopCard from "../components/ShopCard";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const mockShops = [
  {
    id: 1,
    name: "Main Street Groceries",
    category: "Grocery",
    rating: 4.8,
    distance: 1.2,
    image: "/images/shop-grocery.png",
    description: "Your daily source for fresh organic produce and household essentials.",
  },
  {
    id: 2,
    name: "City Medicos & Health",
    category: "Medical",
    rating: 4.9,
    distance: 0.8,
    image: "/images/shop-meds.png",
    description: "Trusted local pharmacy providing essential healthcare and medicine.",
  },
  {
    id: 3,
    name: "Bistro Delight",
    category: "Food",
    rating: 4.7,
    distance: 2.1,
    image: "/images/shop-food.png",
    description: "Enjoy the best local cuisines delivered hot and fresh in 20 minutes.",
  },
];

const Home = () => {
  return (
    <div className="flex flex-col">
      <Hero />
      <Features />
      
      {/* Featured Shops Preview Section */}
      <section className="section-padding bg-white">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block"
            >
              Discover Local
            </motion.span>
            <motion.h2 
              className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Popular Shops <span className="text-primary italic">Near You</span>
            </motion.h2>
            <motion.p 
              className="text-text-secondary text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Explore top-rated local vendors vetted by the TrueVendo community for quality and speed.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link 
              to="/shops" 
              className="btn btn-outline flex items-center gap-2"
            >
              View All Shops
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockShops.map((shop, i) => (
            <ShopCard key={shop.id} shop={shop} index={i} />
          ))}
        </div>
      </section>

      <HowItWorks />
      <AppShowcase />
      <Testimonials />
    </div>
  );
};

export default Home;
