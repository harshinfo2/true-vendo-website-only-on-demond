import { motion } from "framer-motion";
import { MapPin, Search, ShoppingCart, Truck } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Choose your Location",
    desc: "Simply pin your address to discover trusted stores near you immediately.",
  },
  {
    icon: Search,
    title: "Browse Nearby Shops",
    desc: "Explore a wide range of local favorites from Groceries to Gadgets.",
  },
  {
    icon: ShoppingCart,
    title: "Add Items or Custom Request",
    desc: "Select your products or describe what you need for a personalized order.",
  },
  {
    icon: Truck,
    title: "Fast Delivery to your Door",
    desc: "Your dedicated TrueVendo partner delivers your order in 30 minutes or less.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section-padding bg-background relative overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-20 px-6 relative z-10">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block"
        >
          Delivery Experience
        </motion.span>
        <motion.h2 
          className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Simple Steps to Get Started
        </motion.h2>
      </div>

      {/* Step Grid with Line Animation */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 px-6 max-w-7xl mx-auto">
        {/* Connection Line (Desktop) */}
        <div className="hidden lg:block absolute top-[50px] left-[15%] right-[15%] h-0.5 bg-gray-200 z-0">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
        </div>

        {steps.map((step, index) => (
          <motion.div
            key={index}
            className="flex flex-col items-center text-center relative z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
          >
            <div className={`w-24 h-24 rounded-full glass shadow-soft flex items-center justify-center mb-6 relative hover:scale-110 transition-transform duration-300`}>
              <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm shadow-md">
                0{index + 1}
              </div>
              <div className="text-primary">
                <step.icon size={36} />
              </div>
            </div>
            <h3 className="font-poppins font-bold text-xl text-text-primary mb-4">
              {step.title}
            </h3>
            <p className="text-text-secondary leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
