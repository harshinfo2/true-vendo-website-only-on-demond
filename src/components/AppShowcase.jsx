import { motion } from "framer-motion";
import { CheckCircle, Smartphone, Map, Bell, Heart } from "lucide-react";

const AppShowcase = () => {
  const highlights = [
    { icon: Smartphone, title: "Easy Ordering", desc: "User-friendly interface designed for speed and simplicity." },
    { icon: Map, title: "Real-time Tracking", desc: "Watch your order move from the shop to your door on a live map." },
    { icon: Bell, title: "Smart Notifications", desc: "Get instant alerts for order confirmation, packing, and pick-up." },
    { icon: Heart, title: "Save Favorites", desc: "One-tap reordering from your most trusted local shops." },
  ];

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Side: Mockup */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >
          {/* Decorative Background Blur */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-[500px] bg-primary/10 rounded-full blur-[100px] -z-10" />
          
          <div className="relative w-full max-w-sm">
            <motion.img
              src="/images/app-mockup.png"
              alt="TrueVendo App Mockup"
              className="w-full h-auto drop-shadow-2xl z-10"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* Right Side: Content */}
        <div className="flex flex-col gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block">
              Experience the App
            </span>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mb-6">
              A Smarter Way to <span className="text-primary">Shop Local</span>
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              TrueVendo brings the entire neighborhood to the palm of your hand. No more multiple phone calls or waiting hours for essential items.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="flex flex-col gap-3 group"
              >
                <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  <h.icon size={24} />
                </div>
                <h4 className="font-poppins font-bold text-lg text-text-primary">
                  {h.title}
                </h4>
                <p className="text-text-secondary text-sm">
                  {h.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 items-center pt-4"
          >
            <button className="btn btn-primary px-10 flex items-center gap-2">
              Get Started Now
            </button>
            <p className="text-text-secondary font-semibold flex items-center gap-2">
              <CheckCircle size={18} className="text-secondary" />
              Trusted by 5,000+ local users
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
