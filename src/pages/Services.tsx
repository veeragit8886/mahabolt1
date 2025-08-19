import React from 'react';
import { Home, TrendingUp, FileText, Building, Wrench, Shield, CheckCircle, ArrowRight, Phone } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  benefits: string[];
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <Home size={48} />,
      title: 'Property Buying & Selling',
      description: 'Comprehensive assistance in buying and selling residential and commercial properties with complete market analysis and negotiation support.',
      features: [
        'Property Valuation & Market Analysis',
        'Buyer/Seller Matching',
        'Negotiation Support',
        'Deal Documentation',
        'Registration Assistance'
      ],
      benefits: [
        'Best market prices',
        'Faster transactions',
        'Legal compliance',
        'Transparent process'
      ]
    },
    {
      icon: <TrendingUp size={48} />,
      title: 'Investment Advisory',
      description: 'Expert guidance to make smart real estate investments in Hyderabad\'s growing areas with detailed ROI analysis and market insights.',
      features: [
        'Market Research & Analysis',
        'Investment Opportunity Assessment',
        'ROI Calculations',
        'Risk Assessment',
        'Portfolio Diversification Advice'
      ],
      benefits: [
        'Higher returns',
        'Reduced investment risks',
        'Market timing guidance',
        'Portfolio optimization'
      ]
    },
    {
      icon: <FileText size={48} />,
      title: 'Legal Documentation',
      description: 'Complete legal support for property transactions including title verification, documentation preparation, and registration services.',
      features: [
        'Title Verification & Due Diligence',
        'Legal Document Preparation',
        'Registration Process Management',
        'Compliance Verification',
        'Legal Advisory Services'
      ],
      benefits: [
        'Risk-free transactions',
        'Clear property titles',
        'Legal compliance',
        'Expert guidance'
      ]
    },
    {
      icon: <Building size={48} />,
      title: 'Construction Services',
      description: 'Quality construction and development services for residential projects with experienced contractors and timely delivery.',
      features: [
        'Architectural Planning & Design',
        'Project Management',
        'Quality Construction',
        'Interior Design Services',
        'Timely Project Delivery'
      ],
      benefits: [
        'Quality construction',
        'On-time delivery',
        'Cost optimization',
        'Professional management'
      ]
    },
    {
      icon: <Wrench size={48} />,
      title: 'Property Management',
      description: 'Complete property management services for landlords and tenants including rental management, maintenance, and tenant relations.',
      features: [
        'Rental Property Management',
        'Tenant Screening & Placement',
        'Maintenance & Repairs',
        'Rent Collection',
        'Financial Reporting'
      ],
      benefits: [
        'Hassle-free management',
        'Reliable tenants',
        'Regular income',
        'Property maintenance'
      ]
    },
    {
      icon: <Shield size={48} />,
      title: 'Insurance & Finance',
      description: 'Home loan assistance and insurance services for your property needs with tie-ups with leading banks and insurance companies.',
      features: [
        'Home Loan Processing',
        'Insurance Policy Advisory',
        'EMI Calculation & Planning',
        'Documentation Support',
        'Claim Assistance'
      ],
      benefits: [
        'Easy loan approval',
        'Competitive rates',
        'Quick processing',
        'Comprehensive coverage'
      ]
    }
  ];

  const whyChooseUs = [
    {
      title: 'Expert Team',
      description: '15+ years of experience in Hyderabad real estate market'
    },
    {
      title: 'Client-Centric Approach',
      description: 'Personalized services tailored to your specific needs'
    },
    {
      title: 'Transparent Process',
      description: 'Clear communication and honest dealings throughout'
    },
    {
      title: 'End-to-End Solutions',
      description: 'Complete real estate services under one roof'
    },
    {
      title: 'Market Knowledge',
      description: 'Deep understanding of local market trends and pricing'
    },
    {
      title: 'Legal Compliance',
      description: 'All transactions are legally compliant and risk-free'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Services
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Comprehensive real estate solutions designed to meet all your property needs in Hyderabad. 
            From buying and selling to investment advisory and property management.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl hover:border-[#2E7D32] transition-all duration-300 group"
              >
                {/* Icon */}
                <div className="w-20 h-20 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <div className="text-[#2E7D32] group-hover:text-white transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#2E7D32] transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">What We Offer:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                        <CheckCircle size={16} className="text-[#2E7D32] mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Key Benefits:</h4>
                  <div className="flex flex-wrap gap-2">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <span 
                        key={benefitIndex}
                        className="px-3 py-1 bg-[#2E7D32]/10 text-[#2E7D32] text-xs font-medium rounded-full"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Learn More */}
                <button className="w-full bg-[#2E7D32] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#388E3C] transition-colors duration-300 flex items-center justify-center group">
                  <span>Get Started</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Maha Properties Hub?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We stand out in Hyderabad's real estate market with our commitment to excellence and client satisfaction
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-[#2E7D32] rounded-lg flex items-center justify-center mb-4">
                  <CheckCircle size={24} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Process */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Service Process
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A streamlined approach to ensure smooth and efficient service delivery
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Understand your requirements and provide expert advice'
              },
              {
                step: '02',
                title: 'Market Analysis',
                description: 'Comprehensive market research and property evaluation'
              },
              {
                step: '03',
                title: 'Service Execution',
                description: 'Implement the solution with regular updates and support'
              },
              {
                step: '04',
                title: 'Post-Service Support',
                description: 'Ongoing assistance and relationship management'
              }
            ].map((process, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-[#2E7D32] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
                
                {/* Arrow for desktop */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-full w-8">
                    <ArrowRight className="text-[#2E7D32] mx-auto" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Let our experienced team help you with your real estate needs. Contact us today for a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="inline-flex items-center px-8 py-4 bg-white text-[#2E7D32] font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300">
              <Phone size={20} className="mr-2" />
              Call Now: +91 98765 43210
            </button>
            <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-[#2E7D32] transition-colors duration-300">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;