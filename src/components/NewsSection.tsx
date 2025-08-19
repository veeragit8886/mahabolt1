import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, TrendingUp } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
}

const NewsSection: React.FC = () => {
  const articles: NewsArticle[] = [
    {
      id: '1',
      title: 'Hyderabad Real Estate Market Shows Strong Growth in 2024',
      excerpt: 'The Hyderabad property market continues to demonstrate resilience with significant growth in residential and commercial sectors...',
      author: 'Market Research Team',
      date: '2024-01-15',
      category: 'Market Trends',
      image: 'https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read'
    },
    {
      id: '2',
      title: 'Top 5 Emerging Localities for Property Investment in Hyderabad',
      excerpt: 'Discover the most promising areas in Hyderabad that offer excellent investment opportunities for both residential and commercial properties...',
      author: 'Investment Advisory',
      date: '2024-01-10',
      category: 'Investment Tips',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '7 min read'
    },
    {
      id: '3',
      title: 'New Government Policies Impact Property Buyers in Telangana',
      excerpt: 'Recent policy changes by the Telangana government are set to benefit property buyers with reduced registration costs and streamlined processes...',
      author: 'Legal Team',
      date: '2024-01-08',
      category: 'Policy Updates',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '6 min read'
    }
  ];

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Latest News & Insights
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Stay updated with the latest trends, market insights, and policy changes in Hyderabad's real estate market
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <article 
              key={article.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#2E7D32] text-white text-xs font-semibold rounded-full">
                    {article.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-2 py-1 bg-black bg-opacity-60 text-white text-xs rounded">
                    {article.readTime}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta Info */}
                <div className="flex items-center text-gray-500 text-sm mb-3 space-x-4">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    <span>{formatDate(article.date)}</span>
                  </div>
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    <span>{article.author}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-[#2E7D32] transition-colors leading-tight">
                  {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Read More Link */}
                <Link
                  to={`/news/${article.id}`}
                  className="inline-flex items-center text-[#2E7D32] font-medium hover:text-[#388E3C] transition-colors group"
                >
                  <span>Read More</span>
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/news"
            className="inline-flex items-center px-8 py-3 bg-[#2E7D32] text-white font-semibold rounded-lg hover:bg-[#388E3C] transition-colors duration-300 group"
          >
            <TrendingUp size={20} className="mr-2" />
            <span>View All News</span>
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;