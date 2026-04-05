import { useParams, Link } from "react-router-dom";
import { Star, MapPin, ArrowLeft, Clock, ShieldCheck, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const allShops = [
  { id: 1, name: "Main Street Groceries", category: "Grocery", rating: 4.8, distance: 1.2, image: "/images/shop-grocery.png", description: "Your daily source for fresh organic produce and household essentials." },
  { id: 2, name: "City Medicos & Health", category: "Medical", rating: 4.9, distance: 0.8, image: "/images/shop-meds.png", description: "Trusted local pharmacy providing essential healthcare." },
  { id: 3, name: "Bistro Delight", category: "Food", rating: 4.7, distance: 2.1, image: "/images/shop-food.png", description: "Best local cuisines delivered hot and fresh." },
  { id: 4, name: "Tech Hub Gadgets", category: "Electronics", rating: 4.6, distance: 3.5, image: "/images/shop-tech.png", description: "Latest laptops, smartphones and electronic gadgets." },
  { id: 5, name: "Nature's Basket", category: "Grocery", rating: 4.5, distance: 1.5, image: "/images/shop-grocery.png", description: "Premium international groceries delivered home." },
  { id: 6, name: "Wellness Pharma", category: "Medical", rating: 4.8, distance: 1.1, image: "/images/shop-meds.png", description: "Your 24/7 partner for all medical emergencies." },
];

const mockProducts = [
  { name: "Organic Milk (1L)", price: "₹65", icon: "🥛" },
  { name: "Whole Wheat Bread", price: "₹45", icon: "🍞" },
  { name: "Fresh Apples (1kg)", price: "₹180", icon: "🍎" },
  { name: "Digital Thermometer", price: "₹250", icon: "🌡️" },
  { name: "Wireless Headphones", price: "₹1,999", icon: "🎧" },
  { name: "Organic Honey (500g)", price: "₹299", icon: "🍯" },
];

const ShopDetails = () => {
  const { id } = useParams();
  const shop = allShops.find((s) => s.id === parseInt(id));

  if (!shop) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-bold">Shop not found</h2>
        <Link to="/shops" className="text-primary mt-4 inline-block underline">Back to all shops</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumbs */}
        <Link to="/shops" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all mb-8 group">
          <ArrowLeft size={20} className="group-hover:scale-110" /> Back to Shops
        </Link>

        {/* Shop Header Card */}
        <div className="bg-white rounded-20 shadow-soft overflow-hidden mb-12 border border-gray-100 p-8 flex flex-col md:flex-row gap-8 items-center lg:items-start">
          <img
            src={shop.image}
            alt={shop.name}
            className="w-full md:w-80 h-64 object-cover rounded-20 shadow-soft"
          />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-primary text-white rounded-full text-xs font-bold uppercase">
                {shop.category}
              </span>
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                <Star size={14} className="text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-bold text-text-primary">{shop.rating} Rated</span>
              </div>
            </div>
            
            <h1 className="font-poppins font-bold text-4xl text-text-primary mb-4">{shop.name}</h1>
            <p className="text-text-secondary text-lg mb-6 leading-relaxed">{shop.description}</p>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-light rounded-full flex items-center justify-center text-primary">
                  <MapPin size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-secondary">Distance</span>
                  <span className="font-bold text-sm text-text-primary">{shop.distance} km</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-secondary">
                  <Clock size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-secondary">Delivery Time</span>
                  <span className="font-bold text-sm text-text-primary">10-25 mins</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <ShieldCheck size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-text-secondary">Verified Store</span>
                  <span className="font-bold text-sm text-text-primary">TrueVendor Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid (Mock Data) */}
        <h2 className="font-poppins font-bold text-3xl text-text-primary mb-8 px-2">Essential Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockProducts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-6 rounded-20 border border-gray-100 shadow-soft flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <span className="text-4xl">{p.icon}</span>
                <div className="flex flex-col">
                  <h4 className="font-poppins font-bold text-text-primary">{p.name}</h4>
                  <span className="text-primary font-bold">{p.price}</span>
                </div>
              </div>
              <button className="w-10 h-10 bg-primary rounded-full text-white flex items-center justify-center hover:bg-primary-dark transition-colors shadow-soft">
                <ShoppingCart size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopDetails;
