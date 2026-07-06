import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">
              <span className="text-secondary">MG</span> Realty
            </h3>
            <p className="text-sm">
              Your trusted partner for all real estate needs in Gandhinagar.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-secondary transition">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/listings"
                  className="hover:text-secondary transition"
                >
                  Properties
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li>Buy Property</li>
              <li>Sell Property</li>
              <li>Rent Property</li>
              <li>Legal Assistance</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>B-601, Gandhinagar, Gujarat</li>
              <li>Phone: +91 98765 43210</li>
              <li>Email: mg25@gmail.com</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm">
          <p>&copy; 2026 MG REALITY. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
