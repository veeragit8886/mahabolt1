import React from 'react';
import { Award, Users, Clock, TrendingUp, Target, Heart, Shield, Star } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <Clock size={24} />, number: '15+', label: 'Years Experience' },
    { icon: <Users size={24} />, number: '1000+', label: 'Happy Clients' },
    { icon: <Award size={24} />, number: '500+', label: 'Properties Sold' },
    { icon: <TrendingUp size={24} />, number: '98%', label: 'Success Rate' }
  ];

  const values = [
    {
      icon: <Target size={32} />,
      title: 'Excellence',
      description: 'We strive for excellence in every transaction, ensuring the highest standards of service and professionalism.'
    },
    {
      icon: <Heart size={32} />,
      title: 'Trust',
      description: 'Building long-term relationships based on trust, transparency, and honest communication with our clients.'
    },
    {
      icon: <Shield size={32} />,
      title: 'Integrity',
      description: 'Conducting business with the highest level of integrity and ethical standards in all our dealings.'
    },
    {
      icon: <Star size={32} />,
      title: 'Innovation',
      description: 'Embracing new technologies and innovative approaches to deliver superior real estate solutions.'
    }
  ];

  const team = [
    {
      name: 'Rajesh Maha',
      position: 'Founder & CEO',
      experience: '20+ Years',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Leading the company with vision and expertise in Hyderabad real estate market.'
    },
    {
      name: 'Priya Sharma',
      position: 'Head of Sales',
      experience: '15+ Years',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Expert in residential property sales and client relationship management.'
    },
    {
      name: 'Mohammed Khan',
      position: 'Legal Advisor',
      experience: '18+ Years',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Ensuring all transactions are legally compliant and risk-free for clients.'
    },
    {
      name: 'Anitha Reddy',
      position: 'Investment Consultant',
      experience: '12+ Years',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'Providing strategic investment advice and market analysis to clients.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About Maha Properties Hub
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in Hyderabad's real estate journey since 2009. 
            We combine market expertise with personalized service to help you make informed property decisions.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-[#2E7D32]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <div className="text-[#2E7D32] group-hover:text-white transition-colors duration-300">
                    {stat.icon}
                  </div>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-[#2E7D32] mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009 by Rajesh Maha, Maha Properties Hub began as a small real estate 
                  consultancy with a simple vision: to make property transactions transparent, 
                  hassle-free, and value-driven for every client.
                </p>
                <p>
                  Over the past 15 years, we have grown from a single-office operation to one of 
                  Hyderabad's most trusted real estate brands, helping over 1,000 families find 
                  their dream homes and assisting investors in making smart property decisions.
                </p>
                <p>
                  Our success is built on strong relationships, market expertise, and an unwavering 
                  commitment to client satisfaction. We understand that buying or selling property 
                  is one of life's most important decisions, and we're honored to be part of that journey.
                </p>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Maha Properties Team" 
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              The principles that guide everything we do and shape our relationships with clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center group hover:shadow-lg p-6 rounded-xl transition-all duration-300">
                <div className="w-16 h-16 bg-[#2E7D32]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#2E7D32] transition-colors duration-300">
                  <div className="text-[#2E7D32] group-hover:text-white transition-colors duration-300">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Expert Team
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Dedicated professionals with extensive experience in Hyderabad's real estate market
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <div className="text-white">
                      <div className="text-sm bg-[#2E7D32] px-2 py-1 rounded inline-block">
                        {member.experience}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-[#2E7D32] font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-[#2E7D32] to-[#388E3C] text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-lg leading-relaxed opacity-90">
                To provide exceptional real estate services that exceed client expectations by 
                combining market expertise, innovative technology, and personalized attention 
                to help every client achieve their property goals.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#8D492A] to-[#A1887F] text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg leading-relaxed opacity-90">
                To be recognized as Hyderabad's premier real estate partner, setting industry 
                standards for service excellence, ethical practices, and innovative solutions 
                that create lasting value for our clients and communities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;