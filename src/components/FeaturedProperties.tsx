import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, ArrowRight } from 'lucide-react';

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
}

const FeaturedProperties: React.FC = () => {
  const featuredProperties: Property[] = [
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
      featured: true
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
      featured: true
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
      featured: true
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
      featured: true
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
      featured: true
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
      featured: true
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of premium properties in Hyderabad's most sought-after locations
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProperties.map((property) => (
            <div 
              key={property.id} 
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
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
                <div className="flex items-center justify-between text-gray-600 text-sm mb-6">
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

                {/* View Details Button */}
                <Link
                  to={`/property/${property.id}`}
                  className="w-full bg-[#2E7D32] text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-[#388E3C] transition-colors duration-300 flex items-center justify-center group"
                >
                  <span>View Details</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/properties"
            className="inline-flex items-center px-8 py-3 bg-white border-2 border-[#2E7D32] text-[#2E7D32] font-semibold rounded-lg hover:bg-[#2E7D32] hover:text-white transition-colors duration-300 group"
          >
            <span>View All Properties</span>
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;