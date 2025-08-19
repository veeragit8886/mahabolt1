import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Square, Calendar, Phone, Mail, Share2, Heart, Check, X } from 'lucide-react';

interface PropertyDetail {
  id: string;
  title: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  images: string[];
  description: string;
  amenities: string[];
  features: string[];
  yearBuilt: string;
  propertyAge: string;
  facing: string;
  floorNumber: string;
  totalFloors: string;
  parking: string;
  furnishing: string;
  maintenance: string;
  coordinates: { lat: number; lng: number };
  agent: {
    name: string;
    phone: string;
    email: string;
    image: string;
  };
}

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedImage, setSelectedImage] = useState(0);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  // Mock property data - in a real app, this would come from an API
  const property: PropertyDetail = {
    id: id || '1',
    title: 'Luxury Villa in Jubilee Hills',
    location: 'Jubilee Hills, Hyderabad',
    price: '₹2.5 Crore',
    type: 'Villa',
    bedrooms: 4,
    bathrooms: 3,
    area: '3200 sq ft',
    images: [
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    description: 'This stunning luxury villa in the prestigious Jubilee Hills area offers the perfect blend of modern amenities and classic elegance. Featuring spacious rooms, premium finishes, and beautiful landscaping, this property is ideal for families seeking a sophisticated lifestyle. The villa boasts panoramic views of the city and is located in a quiet, secure neighborhood with easy access to top schools, hospitals, and shopping centers.',
    amenities: [
      'Swimming Pool', 'Garden', '24/7 Security', 'Power Backup', 'Parking for 3 Cars',
      'Servant Room', 'Study Room', 'Home Theater', 'Modular Kitchen', 'Intercom Facility'
    ],
    features: [
      'Vastu Compliant', 'Corner Plot', 'Park Facing', 'Gated Community', 'Premium Location',
      'Marble Flooring', 'False Ceiling', 'Premium Fixtures', 'Landscaped Garden', 'CCTV Surveillance'
    ],
    yearBuilt: '2020',
    propertyAge: '3-4 Years',
    facing: 'East',
    floorNumber: 'Ground + 2',
    totalFloors: '3',
    parking: '3 Covered + 2 Open',
    furnishing: 'Semi-Furnished',
    maintenance: '₹8,000/month',
    coordinates: { lat: 17.4126, lng: 78.4071 },
    agent: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh@mahapropertieshub.com',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    // Handle form submission
    setShowContactForm(false);
    setContactForm({ name: '', phone: '', email: '', message: '' });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out this amazing property: ${property.title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="pt-20">
      {/* Back Button */}
      <div className="bg-white py-4 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/properties"
            className="inline-flex items-center text-[#2E7D32] hover:text-[#388E3C] transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Properties
          </Link>
        </div>
      </div>

      {/* Image Gallery */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Main Image */}
            <div className="lg:col-span-3">
              <div className="relative aspect-video rounded-xl overflow-hidden">
                <img 
                  src={property.images[selectedImage]} 
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#2E7D32] text-white text-sm font-semibold rounded-full">
                    {property.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button 
                    onClick={handleShare}
                    className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                  >
                    <Share2 size={20} className="text-gray-700" />
                  </button>
                  <button className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                    <Heart size={20} className="text-gray-700 hover:text-red-500 transition-colors" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="space-y-4">
              {property.images.slice(0, 4).map((image, index) => (
                <div
                  key={index}
                  className={`aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
                    selectedImage === index ? 'border-[#2E7D32]' : 'border-transparent'
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img 
                    src={image} 
                    alt={`${property.title} ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Property Details */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Basic Info */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin size={20} className="mr-2" />
                      <span>{property.location}</span>
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[#2E7D32]">{property.price}</div>
                </div>

                {/* Property Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {property.bedrooms > 0 && (
                    <div className="flex items-center space-x-2">
                      <Bed size={20} className="text-[#2E7D32]" />
                      <span className="font-semibold">{property.bedrooms} Bedrooms</span>
                    </div>
                  )}
                  {property.bathrooms > 0 && (
                    <div className="flex items-center space-x-2">
                      <Bath size={20} className="text-[#2E7D32]" />
                      <span className="font-semibold">{property.bathrooms} Bathrooms</span>
                    </div>
                  )}
                  <div className="flex items-center space-x-2">
                    <Square size={20} className="text-[#2E7D32]" />
                    <span className="font-semibold">{property.area}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar size={20} className="text-[#2E7D32]" />
                    <span className="font-semibold">{property.propertyAge}</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-600 leading-relaxed">{property.description}</p>
                </div>
              </div>

              {/* Property Specifications */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Property Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Property Age:</span>
                      <span className="font-semibold">{property.propertyAge}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Facing:</span>
                      <span className="font-semibold">{property.facing}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Floor:</span>
                      <span className="font-semibold">{property.floorNumber} of {property.totalFloors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Furnishing:</span>
                      <span className="font-semibold">{property.furnishing}</span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Parking:</span>
                      <span className="font-semibold">{property.parking}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Maintenance:</span>
                      <span className="font-semibold">{property.maintenance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Year Built:</span>
                      <span className="font-semibold">{property.yearBuilt}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check size={16} className="text-green-500" />
                      <span className="text-gray-700">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Check size={16} className="text-[#2E7D32]" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Agent Card */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Agent</h3>
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src={property.agent.image} 
                    alt={property.agent.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{property.agent.name}</h4>
                    <p className="text-gray-600 text-sm">Property Consultant</p>
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  <a 
                    href={`tel:${property.agent.phone}`}
                    className="flex items-center space-x-3 text-gray-700 hover:text-[#2E7D32] transition-colors"
                  >
                    <Phone size={16} />
                    <span>{property.agent.phone}</span>
                  </a>
                  <a 
                    href={`mailto:${property.agent.email}`}
                    className="flex items-center space-x-3 text-gray-700 hover:text-[#2E7D32] transition-colors"
                  >
                    <Mail size={16} />
                    <span>{property.agent.email}</span>
                  </a>
                </div>

                <div className="space-y-3">
                  <a 
                    href={`tel:${property.agent.phone}`}
                    className="w-full bg-[#2E7D32] text-white py-3 px-4 rounded-lg font-semibold text-center hover:bg-[#388E3C] transition-colors block"
                  >
                    Call Now
                  </a>
                  <button
                    onClick={() => setShowContactForm(true)}
                    className="w-full border-2 border-[#2E7D32] text-[#2E7D32] py-3 px-4 rounded-lg font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors"
                  >
                    Send Message
                  </button>
                </div>
              </div>

              {/* EMI Calculator */}
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">EMI Calculator</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Loan Amount</label>
                    <input 
                      type="text" 
                      value="₹2,00,00,000"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
                    <input 
                      type="text" 
                      value="8.5"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tenure (Years)</label>
                    <input 
                      type="text" 
                      value="20"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                    />
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-900">Monthly EMI:</span>
                      <span className="font-bold text-[#2E7D32] text-lg">₹1,72,830</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Send Message</h3>
              <button
                onClick={() => setShowContactForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleContactSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  placeholder="I'm interested in this property..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none resize-none"
                />
              </div>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowContactForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-[#2E7D32] text-white rounded-lg hover:bg-[#388E3C] transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertyDetail;