import React, { useState } from 'react';
import { Search, Filter, MapPin, Bed, Bath, Square, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  featured?: boolean;
  amenities: string[];
}

const Properties: React.FC = () => {
  const [filters, setFilters] = useState({
    type: '',
    location: '',
    budget: '',
    bhk: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const properties: Property[] = [
    {
      id: '1',
      title: 'Luxury Villa in Jubilee Hills',
      location: 'Jubilee Hills, Hyderabad',
      price: '₹2.5 Crore',
      type: 'Villa',
      bedrooms: 4,
      bathrooms: 3,
      area: '3200 sq ft',
      image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
      amenities: ['Swimming Pool', 'Garden', 'Parking', 'Security']
    },
    {
      id: '2',
      title: 'Modern Apartment in Gachibowli',
      location: 'Gachibowli, Hyderabad',
      price: '₹85 Lakh',
      type: 'Apartment',
      bedrooms: 3,
      bathrooms: 2,
      area: '1450 sq ft',
      image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Gym', 'Club House', 'Parking', 'Elevator']
    },
    {
      id: '3',
      title: 'Premium Plot in Kondapur',
      location: 'Kondapur, Hyderabad',
      price: '₹65 Lakh',
      type: 'Plot',
      bedrooms: 0,
      bathrooms: 0,
      area: '2400 sq ft',
      image: 'https://images.pexels.com/photos/2343466/pexels-photo-2343466.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Clear Title', 'Ready to Build', 'Good Connectivity']
    },
    {
      id: '4',
      title: 'Commercial Space in Hitech City',
      location: 'Hitech City, Hyderabad',
      price: '₹1.2 Crore',
      type: 'Commercial',
      bedrooms: 0,
      bathrooms: 2,
      area: '1800 sq ft',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Prime Location', 'Parking', 'Elevator', 'AC']
    },
    {
      id: '5',
      title: 'Family Home in Banjara Hills',
      location: 'Banjara Hills, Hyderabad',
      price: '₹1.8 Crore',
      type: 'Villa',
      bedrooms: 3,
      bathrooms: 3,
      area: '2800 sq ft',
      image: 'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
      amenities: ['Garden', 'Parking', 'Security', 'Terrace']
    },
    {
      id: '6',
      title: 'Cozy Apartment in Kukatpally',
      location: 'Kukatpally, Hyderabad',
      price: '₹45 Lakh',
      type: 'Apartment',
      bedrooms: 2,
      bathrooms: 2,
      area: '980 sq ft',
      image: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Balcony', 'Parking', 'Security', 'Playground']
    },
    {
      id: '7',
      title: 'Spacious Villa in Kokapet',
      location: 'Kokapet, Hyderabad',
      price: '₹3.2 Crore',
      type: 'Villa',
      bedrooms: 5,
      bathrooms: 4,
      area: '4200 sq ft',
      image: 'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=800',
      featured: true,
      amenities: ['Swimming Pool', 'Garden', 'Parking', 'Gym']
    },
    {
      id: '8',
      title: 'Modern Flat in Miyapur',
      location: 'Miyapur, Hyderabad',
      price: '₹62 Lakh',
      type: 'Apartment',
      bedrooms: 3,
      bathrooms: 2,
      area: '1250 sq ft',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800',
      amenities: ['Club House', 'Parking', 'Elevator', 'Security']
    }
  ];

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      location: '',
      budget: '',
      bhk: ''
    });
    setSearchTerm('');
  };

  // Filter properties based on search and filters
  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = !filters.type || property.type.toLowerCase() === filters.type.toLowerCase();
    const matchesLocation = !filters.location || property.location.toLowerCase().includes(filters.location.toLowerCase());
    // Add more filter logic as needed

    return matchesSearch && matchesType && matchesLocation;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-12 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Find Your Perfect Property
          </h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Discover premium residential and commercial properties in Hyderabad's best locations
          </p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white shadow-sm sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search properties by title or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-6 py-3 bg-[#2E7D32] text-white rounded-lg hover:bg-[#388E3C] transition-colors"
            >
              <Filter size={20} />
              <span>Filters</span>
            </button>

            <div className="text-gray-600">
              {filteredProperties.length} properties found
            </div>
          </div>

          {/* Filter Options */}
          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <select
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                >
                  <option value="">All Types</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                  <option value="plot">Plot</option>
                  <option value="commercial">Commercial</option>
                </select>

                <select
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                >
                  <option value="">All Locations</option>
                  <option value="jubilee hills">Jubilee Hills</option>
                  <option value="gachibowli">Gachibowli</option>
                  <option value="banjara hills">Banjara Hills</option>
                  <option value="kondapur">Kondapur</option>
                  <option value="kukatpally">Kukatpally</option>
                  <option value="hitech city">Hitech City</option>
                </select>

                <select
                  value={filters.budget}
                  onChange={(e) => handleFilterChange('budget', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                >
                  <option value="">Any Budget</option>
                  <option value="under-50l">Under ₹50 Lakh</option>
                  <option value="50l-1cr">₹50 Lakh - ₹1 Crore</option>
                  <option value="1cr-2cr">₹1-2 Crore</option>
                  <option value="above-2cr">Above ₹2 Crore</option>
                </select>

                <button
                  onClick={clearFilters}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => (
              <div 
                key={property.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#2E7D32] text-white text-xs font-semibold rounded-full">
                      {property.type}
                    </span>
                  </div>
                  {property.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="px-3 py-1 bg-[#FFA000] text-white text-xs font-semibold rounded-full">
                        Featured
                      </span>
                    </div>
                  )}
                  <button className="absolute bottom-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors group">
                    <Heart size={20} className="text-gray-600 group-hover:text-red-500 transition-colors" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-[#2E7D32] transition-colors">
                      {property.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin size={16} className="mr-2" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <div className="text-2xl font-bold text-[#2E7D32] mb-4">
                      {property.price}
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="flex items-center justify-between text-gray-600 text-sm mb-4">
                    {property.type !== 'Plot' && property.bedrooms > 0 && (
                      <div className="flex items-center">
                        <Bed size={16} className="mr-1" />
                        <span>{property.bedrooms} Bed</span>
                      </div>
                    )}
                    {property.bathrooms > 0 && (
                      <div className="flex items-center">
                        <Bath size={16} className="mr-1" />
                        <span>{property.bathrooms} Bath</span>
                      </div>
                    )}
                    <div className="flex items-center">
                      <Square size={16} className="mr-1" />
                      <span>{property.area}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {property.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {amenity}
                        </span>
                      ))}
                      {property.amenities.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{property.amenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <Link
                      to={`/property/${property.id}`}
                      className="flex-1 bg-[#2E7D32] text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-[#388E3C] transition-colors duration-300 flex items-center justify-center group"
                    >
                      <span>View Details</span>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button className="px-4 py-3 border-2 border-[#2E7D32] text-[#2E7D32] rounded-lg font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-300">
                      Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Results */}
          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-4">No properties found matching your criteria</div>
              <button 
                onClick={clearFilters}
                className="text-[#2E7D32] font-semibold hover:text-[#388E3C] transition-colors"
              >
                Clear filters to see all properties
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Properties;