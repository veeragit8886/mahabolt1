import React, { useState } from 'react';
import { Search, MapPin, Home as HomeIcon, DollarSign } from 'lucide-react';

const Hero: React.FC = () => {
  const [searchForm, setSearchForm] = useState({
    propertyType: '',
    location: '',
    budget: '',
    bhk: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search form:', searchForm);
  };

  return (
   <section
  className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-32"
>
      {/* Background with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(rgba(46, 125, 50, 0.7), rgba(46, 125, 50, 0.5)), url('https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Dream Property
            <span className="block text-[#FFA000] mt-2">in Hyderabad</span>
          </h1>
          <p className="text-lg md:text-xl text-white opacity-90 max-w-3xl mx-auto leading-relaxed">
            Discover premium residential and commercial properties with Maha Properties Hub. 
            Your trusted partner for over 15 years in Hyderabad's real estate market.
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-4xl mx-auto">
          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Property Type */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 text-left">
                  <HomeIcon size={16} className="inline mr-2" />
                  Property Type
                </label>
                <select
                  name="propertyType"
                  value={searchForm.propertyType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none transition-colors"
                >
                  <option value="">Select Type</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="plot">Plot</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 text-left">
                  <MapPin size={16} className="inline mr-2" />
                  Location
                </label>
                <select
                  name="location"
                  value={searchForm.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none transition-colors"
                >
                  <option value="">Select Location</option>
                  <option value="jubilee-hills">Jubilee Hills</option>
                  <option value="banjara-hills">Banjara Hills</option>
                  <option value="gachibowli">Gachibowli</option>
                  <option value="hitech-city">Hitech City</option>
                  <option value="kondapur">Kondapur</option>
                  <option value="kukatpally">Kukatpally</option>
                </select>
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 text-left">
                  <DollarSign size={16} className="inline mr-2" />
                  Budget Range
                </label>
                <select
                  name="budget"
                  value={searchForm.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none transition-colors"
                >
                  <option value="">Select Budget</option>
                  <option value="under-50l">Under ₹50 Lakh</option>
                  <option value="50l-1cr">₹50 Lakh - ₹1 Crore</option>
                  <option value="1cr-2cr">₹1-2 Crore</option>
                  <option value="above-2cr">Above ₹2 Crore</option>
                </select>
              </div>

              {/* BHK */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 text-left">
                  BHK
                </label>
                <select
                  name="bhk"
                  value={searchForm.bhk}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none transition-colors"
                >
                  <option value="">Select BHK</option>
                  <option value="1bhk">1 BHK</option>
                  <option value="2bhk">2 BHK</option>
                  <option value="3bhk">3 BHK</option>
                  <option value="4bhk">4+ BHK</option>
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-[#2E7D32] text-white font-semibold text-lg rounded-lg hover:bg-[#388E3C] transition-colors duration-300 flex items-center justify-center space-x-2 group"
            >
              <Search size={20} className="group-hover:scale-110 transition-transform" />
              <span>Search Properties</span>
            </button>
          </form>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#FFA000] mb-2">500+</div>
            <div className="text-white text-sm md:text-base">Properties Sold</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#FFA000] mb-2">15+</div>
            <div className="text-white text-sm md:text-base">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#FFA000] mb-2">1000+</div>
            <div className="text-white text-sm md:text-base">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-[#FFA000] mb-2">50+</div>
            <div className="text-white text-sm md:text-base">Projects Completed</div>
          </div>
        </div>
      </div>

      {/* Floating Animation */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;