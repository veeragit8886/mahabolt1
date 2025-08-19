import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
  {/* Logo */}
  <div className="flex items-center">
    <img
      src="/WhatsApp Image 2025-08-19 at 2.50.53 PM.jpeg"   // <-- replace with your logo path
      alt="Maha Properties Logo"
      className="h-10 w-auto" // adjust height as needed
    />
  </div>

  {/* Company Description */}
  <p className="text-gray-300 text-sm leading-relaxed">
    Your trusted partner for all real estate needs in Hyderabad. We specialize in 
    residential, commercial, and plot sales with over a decade of experience.
  </p>

  {/* Social Icons */}
  <div className="flex space-x-4">
    <a href="#" className="text-gray-400 hover:text-[#2E7D32] transition-colors">
      <Facebook size={20} />
    </a>
    <a href="#" className="text-gray-400 hover:text-[#2E7D32] transition-colors">
      <Twitter size={20} />
    </a>
    <a href="#" className="text-gray-400 hover:text-[#2E7D32] transition-colors">
      <Instagram size={20} />
    </a>
    <a href="#" className="text-gray-400 hover:text-[#2E7D32] transition-colors">
      <Linkedin size={20} />
    </a>
  </div>
</div>


          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                Home
              </Link>
              <Link to="/about" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                About Us
              </Link>
              <Link to="/properties" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                Properties
              </Link>
              <Link to="/services" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                Services
              </Link>
              <Link to="/projects" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                Projects
              </Link>
              <Link to="/contact" className="block text-gray-300 hover:text-[#2E7D32] transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Our Services</h3>
            <div className="space-y-2">
              <div className="text-gray-300 text-sm">Property Buying & Selling</div>
              <div className="text-gray-300 text-sm">Plot Development</div>
              <div className="text-gray-300 text-sm">Property Management</div>
              <div className="text-gray-300 text-sm">Investment Advisory</div>
              <div className="text-gray-300 text-sm">Construction Services</div>
              <div className="text-gray-300 text-sm">Legal Documentation</div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-[#2E7D32] mt-1" />
                <div className="text-gray-300 text-sm">
                  123 Jubilee Hills Road,<br />
                  Hyderabad, Telangana 500033
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-[#2E7D32]" />
                <div className="text-gray-300 text-sm">+91 98765 43210</div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-[#2E7D32]" />
                <div className="text-gray-300 text-sm">info@mahapropertieshub.com</div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-white mb-2">Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-gray-800 text-white text-sm rounded-l-lg border border-gray-700 focus:outline-none focus:border-[#2E7D32]"
                />
                <button className="px-4 py-2 bg-[#2E7D32] text-white text-sm rounded-r-lg hover:bg-[#388E3C] transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Maha Properties Hub. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-[#2E7D32] text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[#2E7D32] text-sm transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;