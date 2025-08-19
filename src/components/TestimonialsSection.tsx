import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  comment: string;
  image: string;
  propertyType: string;
}

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Jubilee Hills, Hyderabad',
      rating: 5,
      comment: 'Excellent service! The team at Maha Properties helped us find our dream villa in Jubilee Hills. Their market knowledge and professionalism made the entire process smooth and transparent.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
      propertyType: '4 BHK Villa'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Gachibowli, Hyderabad',
      rating: 5,
      comment: 'Outstanding experience with Maha Properties Hub. They understood our requirements perfectly and showed us properties that matched our budget and preferences. Highly recommended!',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=200',
      propertyType: '3 BHK Apartment'
    },
    {
      id: 3,
      name: 'Mohammed Ali',
      location: 'Kondapur, Hyderabad',
      rating: 5,
      comment: 'Professional and trustworthy service. The legal documentation process was handled seamlessly, and they provided excellent guidance throughout the property purchase journey.',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200',
      propertyType: 'Plot Purchase'
    },
    {
      id: 4,
      name: 'Anitha Reddy',
      location: 'Banjara Hills, Hyderabad',
      rating: 5,
      comment: 'Exceptional service quality! They helped us sell our property at the best market price with minimal hassle. The team is knowledgeable and very responsive to client needs.',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=200',
      propertyType: 'Property Sale'
    },
    {
      id: 5,
      name: 'Suresh Babu',
      location: 'Hitech City, Hyderabad',
      rating: 5,
      comment: 'Great investment advisory service. Their market analysis helped me make the right investment decision in commercial properties. Very satisfied with their expertise and guidance.',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=200',
      propertyType: 'Commercial Investment'
    }
  ];

  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => 
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        );
      }, 5000);

      return () => clearInterval(interval);
    }
  }, [isAutoPlaying, testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about their experience with us.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main Testimonial */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-6 right-6 text-[#2E7D32] opacity-20">
              <Quote size={48} />
            </div>
            
            <div className="relative z-10">
              {/* Rating */}
              <div className="flex items-center justify-center mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-[#FFA000] fill-current" />
                ))}
              </div>

              {/* Comment */}
              <blockquote className="text-lg md:text-xl text-gray-700 text-center mb-8 leading-relaxed italic">
                "{testimonials[currentIndex].comment}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center justify-center space-x-4">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-4 border-[#2E7D32]"
                />
                <div className="text-center">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {testimonials[currentIndex].location}
                  </p>
                  <p className="text-[#2E7D32] text-sm font-medium">
                    {testimonials[currentIndex].propertyType}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white transition-colors duration-300 z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#2E7D32] hover:bg-[#2E7D32] hover:text-white transition-colors duration-300 z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-[#2E7D32]' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">
            Ready to join our list of satisfied clients?
          </p>
          <button className="bg-[#2E7D32] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#388E3C] transition-colors duration-300">
            Start Your Property Journey
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;