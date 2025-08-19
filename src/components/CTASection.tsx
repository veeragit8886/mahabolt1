import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] via-[#388E3C] to-[#2E7D32] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-16 h-16 border border-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full"></div>
        <div className="absolute bottom-32 right-10 w-24 h-24 border border-white rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Find Your Dream Property?
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
            Let our experienced team help you navigate Hyderabad's real estate market. 
            Whether you're buying, selling, or investing, we're here to guide you every step of the way.
          </p>
        </div>

        {/* Contact Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Phone */}
          <div className="text-center group">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
              <Phone size={24} className="text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Call Us Now</h3>
            <p className="text-white/80 mb-2">Speak directly with our experts</p>
            <a 
              href="tel:+919876543210" 
              className="text-[#FFA000] font-semibold hover:text-[#FFB300] transition-colors"
            >
              +91 98765 43210
            </a>
          </div>

          {/* Email */}
          <div className="text-center group">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
              <Mail size={24} className="text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Email Us</h3>
            <p className="text-white/80 mb-2">Get detailed information</p>
            <a 
              href="mailto:info@mahapropertieshub.com" 
              className="text-[#FFA000] font-semibold hover:text-[#FFB300] transition-colors"
            >
              info@mahapropertieshub.com
            </a>
          </div>

          {/* Visit */}
          <div className="text-center group">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white/30 transition-colors">
              <MapPin size={24} className="text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Visit Our Office</h3>
            <p className="text-white/80 mb-2">Meet our team in person</p>
            <p className="text-[#FFA000] font-semibold">
              Jubilee Hills, Hyderabad
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto bg-white text-[#2E7D32] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg">
            Schedule Consultation
          </button>
          <button className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#2E7D32] transition-colors duration-300">
            View Properties
          </button>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="text-white/80 text-sm">
            Available 24/7 for emergency assistance • Licensed & Insured • 15+ Years Experience
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;