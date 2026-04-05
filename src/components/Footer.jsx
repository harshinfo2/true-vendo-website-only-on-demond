import { Link } from "react-router-dom";
import { Circle, Send, Camera, Briefcase, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/#about" },
        { name: "Careers", path: "/#careers" },
        { name: "Press", path: "/#press" },
      ],
    },
    {
      title: "Services",
      links: [
        { name: "Fast Delivery", path: "/#features" },
        { name: "Shop Discovery", path: "/shops" },
        { name: "Live Tracking", path: "/#features" },
        { name: "Support", path: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", path: "/#privacy" },
        { name: "Terms of Service", path: "/#terms" },
        { name: "Cookie Policy", path: "/#cookies" },
      ],
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 border-b border-gray-100 pb-12">
          {/* Logo Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <img src="/images/logo.png" alt="TrueVendo" className="h-10 w-auto" />
            </Link>
            <p className="text-text-secondary text-base max-w-xs mb-8">
              TrueVendo is your trusted hyperlocal partner, connecting you with your favorite local stores for lightning-fast deliveries within 10–30 minutes.
            </p>
            <div className="flex gap-4">
              {[Circle, Send, Camera, Briefcase].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-primary-light text-primary transition-all hover:bg-primary hover:text-white"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links */}
          {footerLinks.map((section) => (section.title && section.links) ? (
            <div key={section.title}>
              <h4 className="font-poppins font-bold text-lg text-text-primary mb-6">
                {section.title}
              </h4>
              <ul className="flex flex-col gap-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-text-secondary hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null)}
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-secondary">
          <p>© {currentYear} TrueVendo. All rights reserved.</p>
          <div className="flex items-center gap-2">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> by 
            <span className="font-bold text-text-primary">TrueVendo Team</span>
          </div>
          <div className="flex gap-8">
            <Link to="/#privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/#terms" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
