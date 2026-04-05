import { motion } from "framer-motion";
import { ArrowRight, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-white to-primary-light">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 z-10"
        >
          <div className="space-y-4">
            <motion.h1 
              className="font-poppins font-bold text-5xl md:text-6xl text-text-primary leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Order Anything from <span className="text-primary italic">Nearby Shops</span> — Fast, Safe & Reliable
            </motion.h1>
            <motion.p 
              className="text-text-secondary text-lg md:text-xl max-w-lg mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              TrueVendo connects you with trusted local vendors for instant delivery at your doorstep. From groceries and medicine to gadgets and gifts.
            </motion.p>
          </div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <Link to="/shops" className="btn btn-primary flex items-center justify-center gap-2">
              <ShoppingCart size={20} />
              Get Started Now
            </Link>
            <Link to="/shops" className="btn btn-outline flex items-center justify-center gap-2">
              Explore Local Shops
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          {/* Local Connection Text */}
          <div className="flex items-center gap-4 text-sm font-semibold text-text-primary pt-8">
            <span className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-soft">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              10-Minute Instant Delivery
            </span>
            <span className="flex items-center gap-2 px-3 py-1 bg-white rounded-full shadow-soft">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Trusted Local Partners
            </span>
          </div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0, ease: "easeOut" }}
          className="relative lg:h-[600px] flex justify-center items-center"
        >
          {/* Main Hero Illustration */}
          <div className="relative w-full h-full max-w-lg lg:max-w-none">
            <motion.img
              src="/images/hero-illustration.png"
              alt="TrueVendo Delivery Illustration"
              className="w-full h-full object-contain relative z-10"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
            {/* Soft decorative blur circles */}
            <div className="absolute -top-10 -right-20 w-64 h-64 bg-primary/20 blur-[100px] rounded-full z-0" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-secondary/20 blur-[80px] rounded-full z-0" />
            
            {/* Floating icons with Framer Motion */}
            {[
              { icon: "/images/shop-grocery.png", top: "10%", right: "15%", delay: 0 },
              { icon: "/images/shop-tech.png", bottom: "30%", left: "10%", delay: 1 },
              { icon: "/images/shop-meds.png", top: "50%", right: "-5%", delay: 2 },
            ].map((f, i) => (
              <motion.div
                key={i}
                className="absolute w-16 h-16 rounded-2xl bg-white shadow-soft p-1 z-20"
                style={{ top: f.top, right: f.right, bottom: f.bottom, left: f.left }}
                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: f.delay, ease: "easeInOut" }}
              >
                <img src={f.icon} alt="Shop" className="w-full h-full object-cover rounded-xl" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
