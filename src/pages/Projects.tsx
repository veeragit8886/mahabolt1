import React, { useState } from 'react';
import { MapPin, Calendar, Building, Users, CheckCircle, Eye } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  location: string;
  type: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  startDate: string;
  completionDate?: string;
  totalUnits: number;
  availableUnits: number;
  priceRange: string;
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  specifications: {
    plotArea: string;
    builtupArea: string;
    floors: string;
    parking: string;
  };
  highlights: string[];
}

const Projects: React.FC = () => {
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: '1',
      title: 'Maha Grand Residency',
      location: 'Jubilee Hills, Hyderabad',
      type: 'Residential Complex',
      status: 'completed',
      startDate: '2021-01-15',
      completionDate: '2023-12-20',
      totalUnits: 120,
      availableUnits: 8,
      priceRange: '₹1.5 - 3.2 Crore',
      image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/280222/pexels-photo-280222.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      description: 'A premium residential complex offering luxury living with modern amenities and excellent connectivity to major IT hubs.',
      amenities: ['Swimming Pool', 'Gymnasium', 'Club House', 'Children\'s Play Area', '24/7 Security', 'Power Backup', 'Parking'],
      specifications: {
        plotArea: '5.2 Acres',
        builtupArea: '1200-2800 sq ft',
        floors: '12',
        parking: '2 per unit'
      },
      highlights: ['IGBC Gold Certified', 'Prime Location', 'Modern Architecture', 'Vastu Compliant']
    },
    {
      id: '2',
      title: 'Maha Tech Park',
      location: 'Gachibowli, Hyderabad',
      type: 'Commercial Complex',
      status: 'ongoing',
      startDate: '2023-03-01',
      completionDate: '2025-06-30',
      totalUnits: 200,
      availableUnits: 150,
      priceRange: '₹75 Lakh - 2.5 Crore',
      image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      description: 'State-of-the-art commercial complex designed for IT companies and business offices with cutting-edge infrastructure.',
      amenities: ['High-speed Internet', 'Conference Rooms', 'Cafeteria', 'Ample Parking', 'Power Backup', 'AC', '24/7 Security'],
      specifications: {
        plotArea: '8.5 Acres',
        builtupArea: '500-5000 sq ft',
        floors: '15',
        parking: '1 per 1000 sq ft'
      },
      highlights: ['IT Hub Location', 'Modern Infrastructure', 'Flexible Spaces', 'Green Building']
    },
    {
      id: '3',
      title: 'Maha Garden Villas',
      location: 'Kondapur, Hyderabad',
      type: 'Villa Project',
      status: 'upcoming',
      startDate: '2024-06-01',
      completionDate: '2026-12-31',
      totalUnits: 50,
      availableUnits: 50,
      priceRange: '₹2.5 - 4.5 Crore',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200',
        'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      description: 'Exclusive villa project offering spacious homes with private gardens and premium amenities in a gated community.',
      amenities: ['Private Gardens', 'Club House', 'Swimming Pool', 'Tennis Court', 'Jogging Track', 'Security', 'Power Backup'],
      specifications: {
        plotArea: '12 Acres',
        builtupArea: '3000-4500 sq ft',
        floors: '2+1',
        parking: '3 per villa'
      },
      highlights: ['Gated Community', 'Premium Location', 'Large Plots', 'Luxury Living']
    },
    {
      id: '4',
      title: 'Maha Heights',
      location: 'Banjara Hills, Hyderabad',
      type: 'Luxury Apartments',
      status: 'completed',
      startDate: '2020-08-01',
      completionDate: '2023-03-15',
      totalUnits: 80,
      availableUnits: 5,
      priceRange: '₹2.2 - 5.5 Crore',
      image: 'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=800',
      gallery: [
        'https://images.pexels.com/photos/2631746/pexels-photo-2631746.jpeg?auto=compress&cs=tinysrgb&w=1200'
      ],
      description: 'Ultra-luxury apartments in the heart of Banjara Hills with panoramic city views and world-class amenities.',
      amenities: ['Infinity Pool', 'Sky Lounge', 'Spa', 'Concierge', 'Valet Parking', 'Home Automation', 'Premium Finishes'],
      specifications: {
        plotArea: '2.8 Acres',
        builtupArea: '2200-5500 sq ft',
        floors: '20',
        parking: '3 per unit'
      },
      highlights: ['Ultra Luxury', 'City Views', 'Premium Finishes', 'Exclusive Location']
    }
  ];

  const filteredProjects = selectedStatus === 'all' 
    ? projects 
    : projects.filter(project => project.status === selectedStatus);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'ongoing':
        return 'bg-blue-100 text-blue-800';
      case 'upcoming':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'ongoing':
        return 'Under Construction';
      case 'upcoming':
        return 'Upcoming';
      default:
        return status;
    }
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Projects
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Discover our portfolio of premium residential and commercial projects across Hyderabad, 
            each designed to set new standards in quality and lifestyle.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { key: 'all', label: 'All Projects' },
              { key: 'completed', label: 'Completed' },
              { key: 'ongoing', label: 'Under Construction' },
              { key: 'upcoming', label: 'Upcoming' }
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setSelectedStatus(filter.key)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-300 ${
                  selectedStatus === filter.key
                    ? 'bg-[#2E7D32] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="text-center mt-4 text-gray-600">
            {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(project.status)}`}>
                      {getStatusText(project.status)}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#2E7D32] text-white text-sm font-semibold rounded-full">
                      {project.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#2E7D32] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin size={16} className="mr-2" />
                      <span>{project.location}</span>
                    </div>
                    <div className="text-xl font-bold text-[#2E7D32]">
                      {project.priceRange}
                    </div>
                  </div>

                  {/* Key Info */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-sm text-gray-600">
                      <Building size={16} className="mr-2" />
                      <span>{project.totalUnits} Total Units</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users size={16} className="mr-2" />
                      <span>{project.availableUnits} Available</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(project.startDate).getFullYear()}</span>
                    </div>
                    {project.completionDate && (
                      <div className="flex items-center text-sm text-gray-600">
                        <CheckCircle size={16} className="mr-2" />
                        <span>{new Date(project.completionDate).getFullYear()}</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.highlights.slice(0, 4).map((highlight, index) => (
                        <span key={index} className="px-2 py-1 bg-[#2E7D32]/10 text-[#2E7D32] text-xs font-medium rounded">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="flex-1 bg-[#2E7D32] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#388E3C] transition-colors duration-300 flex items-center justify-center"
                    >
                      <Eye size={16} className="mr-2" />
                      View Details
                    </button>
                    <button className="px-6 py-3 border-2 border-[#2E7D32] text-[#2E7D32] rounded-lg font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors duration-300">
                      Enquire
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-screen overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                <p className="text-gray-600">{selectedProject.location}</p>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-gray-400 hover:text-gray-600 transition-colors text-2xl"
              >
                ×
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-6">
              {/* Gallery */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedProject.gallery.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${selectedProject.title} ${index + 1}`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                ))}
              </div>

              {/* Project Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Project Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 text-sm rounded ${getStatusColor(selectedProject.status)}`}>
                        {getStatusText(selectedProject.status)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Units:</span>
                      <span className="font-medium">{selectedProject.totalUnits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-medium">{selectedProject.availableUnits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price Range:</span>
                      <span className="font-medium text-[#2E7D32]">{selectedProject.priceRange}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Specifications</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Plot Area:</span>
                      <span className="font-medium">{selectedProject.specifications.plotArea}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Built-up Area:</span>
                      <span className="font-medium">{selectedProject.specifications.builtupArea}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Floors:</span>
                      <span className="font-medium">{selectedProject.specifications.floors}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Parking:</span>
                      <span className="font-medium">{selectedProject.specifications.parking}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-600 leading-relaxed">{selectedProject.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {selectedProject.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <span className="text-gray-700 text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 pt-4">
                <button className="flex-1 bg-[#2E7D32] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#388E3C] transition-colors">
                  Schedule Site Visit
                </button>
                <button className="flex-1 border-2 border-[#2E7D32] text-[#2E7D32] py-3 px-6 rounded-lg font-semibold hover:bg-[#2E7D32] hover:text-white transition-colors">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;