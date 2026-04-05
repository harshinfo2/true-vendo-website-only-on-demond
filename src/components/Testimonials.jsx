import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Regular Customer",
    image: "https://i.pravatar.cc/150?u=rahul",
    content: "The best UI/UX experience and the fastest delivery in the market. TrueVendo has completely transformed how I handle my daily essentials.",
    rating: 5,
  },
  {
    name: "Priya Verma",
    role: "Working Professional",
    image: "https://i.pravatar.cc/150?u=priya",
    content: "I can order everything from my favorites shop in one go. The real-time tracking is super accurate and the delivery partners are very polite.",
    rating: 5,
  },
  {
    name: "Amit Gupta",
    role: "Shop Owner Partner",
    image: "https://i.pravatar.cc/150?u=amit",
    content: "TrueVendo helped my local grocery business go digital effortlessly. Our sales have increased by 40% since joining as a vendor.",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full z-0" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 blur-[80px] rounded-full z-0" />

      <div className="text-center max-w-2xl mx-auto mb-20 px-6 relative z-10">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block"
        >
          Community Voices
        </motion.span>
        <motion.h2 
          className="font-poppins font-bold text-4xl md:text-5xl text-text-primary mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Trusted by <span className="text-primary italic">Thousand+</span> Local Users
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 relative z-10">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-white p-8 rounded-2xl shadow-soft border border-gray-50 flex flex-col gap-6 group hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex justify-between items-start">
              <div className="flex gap-1">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className={`${index < t.rating ? "text-yellow-500 fill-yellow-500" : "text-gray-200 fill-gray-200"}`}
                  />
                ))}
              </div>
              <div className="text-primary opacity-20 transition-opacity group-hover:opacity-100">
                <Quote size={32} />
              </div>
            </div>

            <p className="text-text-secondary text-lg italic leading-relaxed">
              "{t.content}"
            </p>

            <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-50">
              <img
                src={t.image}
                alt={t.name}
                className="w-12 h-12 rounded-full border-2 border-primary-light shadow-sm"
              />
              <div className="flex flex-col">
                <h4 className="font-poppins font-bold text-text-primary">{t.name}</h4>
                <span className="text-sm text-primary font-semibold">{t.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
