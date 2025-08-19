import React from 'react';
import { Home, TrendingUp, FileText, Building, Wrench, Shield } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const ServicesSection: React.FC = () => {
  const services: Service[] = [
    {
      icon: <Home size={32} />,
      title: 'Property Buying & Selling',
      description: 'Complete assistance in buying and selling residential and commercial properties.',
      features: ['Property Valuation', 'Market Analysis', 'Negotiation Support', 'Deal Closure']
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Investment Advisory',
      description: 'Expert guidance to make smart real estate investments in growing areas.',
      features: ['Market Research', 'ROI Analysis', 'Risk Assessment', 'Portfolio Management']
    },
    {
      icon: <FileText size={32} />,
      title: 'Legal Documentation',
      description: 'Complete legal support for property transactions and documentation.',
      features: ['Title Verification', 'Registration', 'Legal Clearance', 'Document Preparation']
    },
    {
      icon: <Building size={32} />,
      title: 'Construction Services',
      description: 'Quality construction and development services for residential projects.',
      features: ['Planning & Design', 'Construction Management', 'Quality Assurance', 'Timely Delivery']
    },
    {
      icon: <Wrench size={32} />,
      title: 'Property Management',
      description: 'Complete property management services for landlords and tenants.',
      features: ['Rental Management', 'Maintenance', 'Tenant Screening', 'Financial Reporting']
    },
    {
      icon: <Shield size={32} />,
      title: 'Insurance & Finance',
      description: 'Home loan assistance and insurance services for your property needs.',
      features: ['Loan Processing', 'Insurance Planning', 'EMI Calculation', 'Documentation']
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to meet all your property needs in Hyderabad
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white border border-gray-200 rounded-xl p-6 hover:shadow-xl hover:border-[#2E7D32] transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2E7D32] transition-colors duration-300">
                <div className="text-[#2E7D32] group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#2E7D32] transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-600 mb-4 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-2 h-2 bg-[#2E7D32] rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <div className="mt-6">
                <a 
                  href="/services" 
                  className="text-[#2E7D32] font-medium text-sm hover:text-[#388E3C] transition-colors inline-flex items-center group-hover:underline"
                >
                  Learn More →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-[#2E7D32] to-[#388E3C] rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Need Personalized Service?
            </h3>
            <p className="text-lg mb-6 opacity-90 max-w-2xl mx-auto">
              Our expert team is ready to assist you with customized solutions for all your real estate needs
            </p>
            <button className="bg-white text-[#2E7D32] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300">
              Contact Our Experts
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;