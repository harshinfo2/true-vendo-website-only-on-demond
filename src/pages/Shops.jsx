import { useState } from "react";
import { Search, Filter, ArrowLeft } from "lucide-react";
import ShopCard from "../components/ShopCard";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const allShops = [
  { id: 1, name: "Main Street Groceries", category: "Grocery", rating: 4.8, distance: 1.2, image: "/images/shop-grocery.png", description: "Fresh organic produce and household essentials." },
  { id: 2, name: "City Medicos & Health", category: "Medical", rating: 4.9, distance: 0.8, image: "/images/shop-meds.png", description: "Trusted local pharmacy providing essential healthcare." },
  { id: 3, name: "Bistro Delight", category: "Food", rating: 4.7, distance: 2.1, image: "/images/shop-food.png", description: "Best local cuisines delivered hot and fresh." },
  { id: 4, name: "Tech Hub Gadgets", category: "Electronics", rating: 4.6, distance: 3.5, image: "/images/shop-tech.png", description: "Latest laptops, smartphones and electronic gadgets." },
  { id: 5, name: "Nature's Basket", category: "Grocery", rating: 4.5, distance: 1.5, image: "/images/shop-grocery.png", description: "Premium international groceries delivered home." },
  { id: 6, name: "Wellness Pharma", category: "Medical", rating: 4.8, distance: 1.1, image: "/images/shop-meds.png", description: "Your 24/7 partner for all medical emergencies." },
];

const categories = ["All", "Grocery", "Medical", "Food", "Electronics"];

const Shops = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredShops = allShops.filter((shop) => {
    const matchesSearch = shop.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || shop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-32 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div className="flex flex-col gap-2">
            <Link to="/" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-4 group">
              <ArrowLeft size={20} className="group-hover:scale-110" /> Back to Home
            </Link>
            <h1 className="font-poppins font-bold text-4xl md:text-5xl text-text-primary">
              Discover Local <span className="text-primary italic">Vendors</span>
            </h1>
            <p className="text-text-secondary text-lg">
              Explore {filteredShops.length} trusted partners in your neighborhood.
            </p>
          </div>

          <div className="relative w-full md:w-96">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
              <Search size={22} />
            </div>
            <input
              type="text"
              placeholder="Search for shops or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-4 rounded-20 bg-white border border-gray-100 shadow-soft focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-poppins font-semibold text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-primary text-white shadow-soft scale-105"
                  : "bg-white text-text-secondary hover:bg-primary-light hover:text-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Shop Grid */}
        <AnimatePresence mode="popLayout">
          {filteredShops.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredShops.map((shop, i) => (
                <ShopCard key={shop.id} shop={shop} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20 bg-white rounded-20 shadow-soft"
            >
              <h3 className="font-poppins font-bold text-2xl text-text-primary mb-2">No shops found</h3>
              <p className="text-text-secondary">Try searching for something else or change the category.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Shops;
