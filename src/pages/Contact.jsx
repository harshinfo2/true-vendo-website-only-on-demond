import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      console.log("Form Submitted:", formData);
      setFormData({ name: "", email: "", message: "" });
      setErrors({});
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20 px-6">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary font-bold tracking-widest text-sm uppercase mb-4 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            className="font-poppins font-bold text-4xl md:text-6xl text-text-primary mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            How Can We <span className="text-primary italic">Help You?</span>
          </motion.h1>
          <motion.p 
            className="text-text-secondary text-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Have questions about your order or want to partner with us? Our team is always here to help you grow your local connection.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 rounded-20 shadow-soft border border-gray-100 flex items-start gap-6"
            >
              <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center text-primary shrink-0">
                <Mail size={28} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-poppins font-bold text-xl text-text-primary">Email Us</h4>
                <p className="text-text-secondary mb-2">Our support team is available 24/7.</p>
                <a href="mailto:support@truevendo.com" className="text-primary font-bold hover:underline">support@truevendo.com</a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-20 shadow-soft border border-gray-100 flex items-start gap-6"
            >
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-secondary shrink-0">
                <Phone size={28} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-poppins font-bold text-xl text-text-primary">Call Us</h4>
                <p className="text-text-secondary mb-2">Mon-Fri from 9am to 6pm.</p>
                <a href="tel:+919876543210" className="text-primary font-bold hover:underline">+91 98765-43210</a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-20 shadow-soft border border-gray-100 flex items-start gap-6"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <MapPin size={28} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-poppins font-bold text-xl text-text-primary">Visit Our Office</h4>
                <p className="text-text-secondary leading-relaxed">
                  Techno Hub, 4th Floor, <br /> Bengaluru, Karnataka - 560103.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-20 shadow-lg border border-gray-50 overflow-hidden relative"
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="w-20 h-20 bg-green-100 text-secondary rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={48} />
                  </div>
                  <h3 className="font-poppins font-bold text-3xl text-text-primary mb-4">Message Sent!</h3>
                  <p className="text-text-secondary text-lg mb-8 max-w-sm">
                    Thank you for reaching out. We have received your message and will get back to you within 24 hours.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="btn btn-primary"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit} 
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-2">
                    <label className="font-poppins font-bold text-sm text-text-primary">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-6 py-4 rounded-16 bg-background border ${errors.name ? 'border-red-500' : 'border-gray-100'} outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    />
                    {errors.name && <span className="text-red-500 text-xs font-bold">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-poppins font-bold text-sm text-text-primary">Email Address</label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-6 py-4 rounded-16 bg-background border ${errors.email ? 'border-red-500' : 'border-gray-100'} outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all`}
                    />
                    {errors.email && <span className="text-red-500 text-xs font-bold">{errors.email}</span>}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="font-poppins font-bold text-sm text-text-primary">Your Message</label>
                    <textarea
                      rows="5"
                      placeholder="How can we help you grow your business?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-6 py-4 rounded-16 bg-background border ${errors.message ? 'border-red-500' : 'border-gray-100'} outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none`}
                    ></textarea>
                    {errors.message && <span className="text-red-500 text-xs font-bold">{errors.message}</span>}
                  </div>

                  <button 
                    disabled={isSubmitting}
                    className="btn btn-primary mt-4 flex items-center justify-center gap-3 disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <Send size={20} />
                  </button>
                </motion.form>
              )
            }
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
