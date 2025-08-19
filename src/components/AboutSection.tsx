import React from 'react';
import { Award, Users, Clock, TrendingUp } from 'lucide-react';

const AboutSection: React.FC = () => {
  const stats = [
    {
      icon: <Award size={24} />,
      number: '15+',
      label: 'Years of Excellence',
      description: 'Trusted experience in Hyderabad real estate'
    },
    {
      icon: <Users size={24} />,
      number: '1000+',
      label: 'Happy Families',
      description: 'Successfully helped families find their dream homes'
    },
    {
      icon: <Clock size={24} />,
      number: '500+',
      label: 'Properties Sold',
      description: 'Across residential and commercial segments'
    },
    {
      icon: <TrendingUp size={24} />,
      number: '98%',
      label: 'Success Rate',
      description: 'Customer satisfaction and successful closures'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                About Maha Properties Hub
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Established in 2009, Maha Properties Hub has been a trusted name in Hyderabad's 
                real estate market. We specialize in residential, commercial, and plot transactions, 
                providing comprehensive solutions for all your property needs.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our experienced team combines market expertise with personalized service to ensure 
                every client finds their perfect property. From luxury villas in Jubilee Hills to 
                affordable apartments in emerging localities, we cover the entire spectrum of 
                Hyderabad's real estate market.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg border-l-4 border-[#2E7D32]">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Mission</h4>
                <p className="text-gray-600 text-sm">
                  To make property transactions transparent, hassle-free, and value-driven 
                  for every client we serve.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg border-l-4 border-[#8D492A]">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Vision</h4>
                <p className="text-gray-600 text-sm">
                  To be Hyderabad's most trusted real estate partner, setting new 
                  standards in service excellence.
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Maha Properties Team" 
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h4 className="text-xl font-semibold mb-2">Expert Team</h4>
                <p className="text-sm opacity-90">Professional & experienced real estate consultants</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white p-6 rounded-xl text-center hover:shadow-lg transition-shadow duration-300 group"
            >
              <div className="w-12 h-12 bg-[#2E7D32]/10 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2E7D32] transition-colors duration-300">
                <div className="text-[#2E7D32] group-hover:text-white transition-colors duration-300">
                  {stat.icon}
                </div>
              </div>
              <div className="text-3xl font-bold text-[#2E7D32] mb-2">{stat.number}</div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{stat.label}</h4>
              <p className="text-gray-600 text-sm">{stat.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;