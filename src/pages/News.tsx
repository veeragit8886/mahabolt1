import React, { useState } from 'react';
import { Calendar, User, ArrowRight, TrendingUp, Search, Tag } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

const News: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const articles: NewsArticle[] = [
    {
      id: '1',
      title: 'Hyderabad Real Estate Market Shows Strong Growth in 2024',
      excerpt: 'The Hyderabad property market continues to demonstrate resilience with significant growth in residential and commercial sectors, driven by IT expansion and infrastructure development.',
      content: `The Hyderabad real estate market has shown remarkable resilience and growth in 2024, with both residential and commercial segments experiencing significant uptick. The city's strategic location as a major IT hub continues to attract investments and drive property demand.

Key factors contributing to this growth include:

**IT Sector Expansion**: Major tech companies are expanding their operations in Hyderabad, creating employment opportunities and driving residential demand in areas like Gachibowli, Hitech City, and Kondapur.

**Infrastructure Development**: The completion of strategic road connectivity projects and the ongoing Hyderabad Metro expansion have improved accessibility to various parts of the city, making previously less accessible areas more attractive to buyers.

**Government Initiatives**: The Telangana government's supportive policies for the real estate sector, including streamlined approval processes and reduced registration costs, have encouraged both developers and buyers.

**Residential Market Trends**: The residential market has seen a 15% year-on-year growth in sales volume, with mid-segment apartments (₹40-80 lakhs) showing the highest demand. Areas like Miyapur, Bachupally, and parts of the ORR corridor have emerged as hotspots for first-time buyers.

**Commercial Space Demand**: Grade A office space absorption has increased by 25% compared to the previous year, with rental yields improving across key commercial corridors.

Looking ahead, industry experts predict sustained growth through 2024-25, supported by continued IT sector expansion, improving infrastructure, and favorable government policies. However, developers are advised to focus on mid-segment housing to meet the overwhelming demand from young professionals and families.`,
      author: 'Market Research Team',
      date: '2024-01-15',
      category: 'Market Trends',
      image: 'https://images.pexels.com/photos/3184431/pexels-photo-3184431.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '5 min read',
      tags: ['Market Analysis', 'Growth', 'Investment', 'IT Sector'],
      featured: true
    },
    {
      id: '2',
      title: 'Top 5 Emerging Localities for Property Investment in Hyderabad',
      excerpt: 'Discover the most promising areas in Hyderabad that offer excellent investment opportunities for both residential and commercial properties with high growth potential.',
      content: `Hyderabad's real estate landscape is constantly evolving, with several emerging localities showing tremendous potential for property investment. Based on our comprehensive market analysis, here are the top 5 areas that offer the best investment opportunities:

**1. Mokila - Shamirpet Corridor**
This area along the northern corridor has seen rapid development due to proximity to the Outer Ring Road and upcoming infrastructure projects. Property prices have appreciated by 20% in the last 18 months, making it an attractive option for long-term investors.

**2. Tukkuguda - Narsingi Belt**
With the Financial District nearby and excellent connectivity to Gachibowli, this area offers great potential for both residential and commercial development. The upcoming metro connectivity will further boost property values.

**3. Kompally - Qutubullapur**
This northwestern corridor has emerged as a preferred residential destination due to its proximity to IT corridors and relatively affordable property prices. Several major developers have announced projects in this area.

**4. Adibatla - Ibrahimpatnam**
Located along the Vijayawada Highway, this area offers excellent connectivity to the airport and IT hubs. The development of logistics and warehouse facilities has increased commercial property demand.

**5. Shankarpally**
This western suburb offers a perfect blend of urban convenience and peaceful living. With several educational institutions and healthcare facilities coming up, it's becoming increasingly popular among families.

**Investment Tips:**
- Focus on areas with good connectivity to employment hubs
- Consider upcoming infrastructure projects
- Evaluate the developer's track record
- Check for clear title and proper approvals

These localities offer the perfect combination of affordability, growth potential, and quality infrastructure, making them ideal for both end-users and investors.`,
      author: 'Investment Advisory Team',
      date: '2024-01-10',
      category: 'Investment Tips',
      image: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '7 min read',
      tags: ['Investment', 'Localities', 'Growth Areas', 'ROI']
    },
    {
      id: '3',
      title: 'New Government Policies Impact Property Buyers in Telangana',
      excerpt: 'Recent policy changes by the Telangana government are set to benefit property buyers with reduced registration costs and streamlined processes.',
      content: `The Telangana government has introduced several policy changes that will significantly impact property buyers and investors in the state. These reforms are designed to make property transactions more transparent, affordable, and efficient.

**Key Policy Changes:**

**1. Reduced Registration Costs**
- Registration charges have been reduced from 5% to 3% for properties valued up to ₹50 lakhs
- For properties above ₹50 lakhs, the rate remains at 5% but with a cap of ₹2 lakhs

**2. Online Portal Enhancements**
- The Webland portal has been upgraded for faster document verification
- Online slot booking for registration reduces waiting time
- Digital document submission eliminates physical paperwork

**3. Simplified Approval Process**
- Single-window clearance for residential projects
- Reduced approval time from 6 months to 3 months
- Online tracking of application status

**4. RERA Implementation**
- Strict implementation of RERA guidelines
- Mandatory project registration for developers
- Enhanced buyer protection through escrow accounts

**5. Stamp Duty Rationalization**
- Uniform stamp duty rates across the state
- Special rates for women buyers (1% reduction)
- Reduced rates for affordable housing projects

**Impact on Buyers:**
- Lower transaction costs for mid-segment properties
- Faster registration process
- Better transparency in dealings
- Enhanced legal protection

**Impact on Developers:**
- Streamlined approval process
- Reduced project delays
- Better compliance framework
- Increased buyer confidence

These policy changes are expected to boost property sales by 15-20% in the coming year, making it an opportune time for both buyers and investors to enter the market.`,
      author: 'Legal and Policy Team',
      date: '2024-01-08',
      category: 'Policy Updates',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '6 min read',
      tags: ['Government Policy', 'Registration', 'RERA', 'Legal Updates']
    },
    {
      id: '4',
      title: 'Sustainable Housing: Green Buildings Trend in Hyderabad',
      excerpt: 'The growing demand for eco-friendly and sustainable housing options is reshaping Hyderabad\'s real estate landscape with IGBC certified projects.',
      content: `Environmental consciousness is driving a significant shift in Hyderabad's real estate market, with increasing demand for sustainable and eco-friendly housing options. Both developers and buyers are prioritizing green buildings that offer environmental benefits along with long-term cost savings.

**Current Market Trends:**

**Green Certification Demand**
- 40% increase in demand for IGBC (Indian Green Building Council) certified properties
- Premium pricing of 8-12% for green-certified buildings
- Higher rental yields for sustainable commercial spaces

**Developer Response**
- Leading developers are incorporating green technologies in new projects
- Solar panels, rainwater harvesting, and waste management systems are becoming standard
- Use of sustainable construction materials is on the rise

**Key Green Features in Demand:**
- Energy-efficient lighting and appliances
- Water conservation systems
- Waste management and recycling facilities
- Green landscaping and open spaces
- Air quality monitoring systems

**Benefits for Homeowners:**
- 30-40% reduction in electricity bills
- Lower maintenance costs
- Better air quality and living environment
- Higher resale value
- Tax benefits under various government schemes

**Popular Green Projects:**
Several projects in areas like Gachibowli, Kokapet, and Narsingi have achieved IGBC Gold and Platinum ratings, setting new standards for sustainable living.

**Future Outlook:**
Industry experts predict that by 2025, over 60% of new residential projects in Hyderabad will incorporate green building principles. This trend is not just limited to luxury segments but is gradually penetrating mid-segment housing as well.

The shift towards sustainable housing represents a fundamental change in how we think about real estate, combining environmental responsibility with economic benefits.`,
      author: 'Sustainability Team',
      date: '2024-01-05',
      category: 'Sustainability',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '8 min read',
      tags: ['Green Buildings', 'Sustainability', 'IGBC', 'Eco-friendly']
    },
    {
      id: '5',
      title: 'Home Loan Interest Rates: What to Expect in 2024',
      excerpt: 'Analysis of current home loan trends and interest rate predictions that will affect property buyers and investors in the coming year.',
      content: `The home loan landscape in India is experiencing significant changes in 2024, with interest rates and lending policies directly impacting property buying decisions. Understanding these trends is crucial for potential homebuyers and investors.

**Current Interest Rate Scenario:**

**Market Rates:**
- Leading public sector banks: 8.50% - 9.25%
- Private sector banks: 8.75% - 9.50%
- NBFCs and housing finance companies: 9.00% - 11.00%

**Rate Trend Analysis:**
After a period of rate hikes in 2023, the market is showing signs of stabilization. The RBI's monetary policy stance suggests a pause in rate increases, with potential for marginal reductions in the second half of 2024.

**Factors Influencing Rates:**
- Inflation control measures
- Global economic conditions
- Banking sector liquidity
- Government policy support for housing

**Loan Processing Changes:**

**Digital Documentation:**
- 90% of loan applications now processed online
- Reduced processing time from 3-4 weeks to 10-15 days
- Instant pre-approval for salaried professionals

**Enhanced Credit Assessment:**
- AI-powered credit scoring
- Bureau data integration
- Alternative data sources for assessment

**Special Schemes:**
- Women borrowers get 0.05-0.10% rate reduction
- First-time buyers eligible for government subsidies
- Affordable housing loans under PMAY with interest subvention

**Regional Market Impact:**
In Hyderabad, the stable job market in IT and pharmaceutical sectors has resulted in:
- Higher loan approval rates (85-90%)
- Competitive interest rates due to lower risk perception
- Flexible repayment options for young professionals

**2024 Predictions:**
- Gradual rate reduction of 0.25-0.50% expected by year-end
- Increased competition among lenders
- Enhanced digital lending platforms
- More flexible EMI structures

**Advice for Borrowers:**
- Compare rates across multiple lenders
- Consider floating rate loans for potential benefit from future rate cuts
- Maintain good credit score for better rates
- Evaluate total cost, not just interest rates

The current environment presents opportunities for well-prepared buyers to secure favorable financing terms.`,
      author: 'Finance Advisory Team',
      date: '2024-01-03',
      category: 'Finance',
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '9 min read',
      tags: ['Home Loans', 'Interest Rates', 'Finance', 'Banking']
    },
    {
      id: '6',
      title: 'Commercial Real Estate: Office Space Trends in Hyderabad',
      excerpt: 'The commercial real estate sector in Hyderabad is evolving with new workplace trends, flexible spaces, and changing tenant requirements post-pandemic.',
      content: `Hyderabad's commercial real estate sector has undergone significant transformation, adapting to new workplace trends and evolving business requirements. The city continues to be a preferred destination for both Indian and international companies.

**Market Performance:**

**Absorption Trends:**
- 8.2 million sq ft of office space absorbed in 2023
- 25% increase compared to previous year
- Grade A properties showing highest demand

**Rental Trends:**
- Average rental: ₹35-65 per sq ft per month
- Premium locations: ₹70-90 per sq ft per month
- Stable rental growth of 3-5% annually

**Key Commercial Corridors:**

**Hitech City - Madhapur:**
- Highest concentration of IT companies
- Premium rental rates
- Limited new supply, driving up prices

**Gachibowli - Financial District:**
- Emerging as preferred location for financial services
- Modern Grade A buildings
- Excellent connectivity and infrastructure

**Begumpet - Secunderabad:**
- Traditional business district
- Mix of old and new developments
- Competitive rental rates

**Emerging Trends:**

**Flexible Workspaces:**
- 40% increase in demand for co-working spaces
- Traditional offices adopting flexible layouts
- Hot-desking and hybrid work models

**Technology Integration:**
- Smart building features in demand
- IoT-enabled facilities management
- Contactless access and controls

**Sustainability Focus:**
- LEED and IGBC certified buildings preferred
- Energy-efficient systems mandatory
- Green spaces and wellness amenities

**Tenant Requirements:**
- Smaller floor plates for cost optimization
- Flexible lease terms
- Ready-to-move-in spaces
- Emphasis on employee wellness facilities

**Future Outlook:**
The commercial real estate market in Hyderabad is expected to grow by 15-20% in 2024, driven by:
- Continued IT sector expansion
- Growing fintech and biotech industries
- Infrastructure improvements
- Government support for business development

**Investment Opportunities:**
- Pre-leased properties offering 7-9% yields
- Development of Grade A office spaces
- Conversion of older buildings to modern standards
- Investment in co-working space operators

The sector presents robust opportunities for both occupiers and investors, supported by Hyderabad's status as a major business hub.`,
      author: 'Commercial Real Estate Team',
      date: '2023-12-28',
      category: 'Commercial',
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800',
      readTime: '10 min read',
      tags: ['Commercial', 'Office Space', 'IT Hub', 'Investment']
    }
  ];

  const categories = [
    'all',
    'Market Trends',
    'Investment Tips',
    'Policy Updates',
    'Finance',
    'Sustainability',
    'Commercial'
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const featuredArticle = articles.find(article => article.featured);
  const regularArticles = filteredArticles.filter(article => !article.featured || selectedCategory !== 'all' || searchTerm);

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            News & Insights
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Stay updated with the latest trends, market insights, and policy changes in Hyderabad's dynamic real estate market
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E7D32] focus:border-[#2E7D32] outline-none"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                    selectedCategory === category
                      ? 'bg-[#2E7D32] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-center text-gray-600">
            {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && selectedCategory === 'all' && !searchTerm && (
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <TrendingUp size={24} className="mr-2 text-[#2E7D32]" />
              Featured Article
            </h2>
            
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative">
                  <img 
                    src={featuredArticle.image} 
                    alt={featuredArticle.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[#FFA000] text-white text-sm font-semibold rounded-full">
                      Featured
                    </span>
                  </div>
                </div>
                
                <div className="p-8 lg:p-12">
                  <div className="flex items-center text-gray-500 text-sm mb-4 space-x-4">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      <span>{formatDate(featuredArticle.date)}</span>
                    </div>
                    <div className="flex items-center">
                      <User size={14} className="mr-1" />
                      <span>{featuredArticle.author}</span>
                    </div>
                    <span className="px-2 py-1 bg-[#2E7D32] text-white text-xs rounded">
                      {featuredArticle.category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                    {featuredArticle.title}
                  </h2>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredArticle.tags.map((tag, index) => (
                      <span key={index} className="flex items-center px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        <Tag size={12} className="mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{featuredArticle.readTime}</span>
                    <button className="inline-flex items-center text-[#2E7D32] font-semibold hover:text-[#388E3C] transition-colors group">
                      <span>Read Full Article</span>
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regularArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularArticles.map((article) => (
                <article 
                  key={article.id}
                  className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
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
                        <span className="truncate">{article.author}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#2E7D32] transition-colors leading-tight line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                      {article.tags.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{article.tags.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Read More Link */}
                    <button className="inline-flex items-center text-[#2E7D32] font-semibold hover:text-[#388E3C] transition-colors group">
                      <span>Read More</span>
                      <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500 text-lg mb-4">No articles found matching your criteria</div>
              <button 
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchTerm('');
                }}
                className="text-[#2E7D32] font-semibold hover:text-[#388E3C] transition-colors"
              >
                Clear filters to see all articles
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-br from-[#2E7D32] to-[#388E3C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Stay Updated with Market Insights
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter and get the latest real estate news, market trends, and investment tips delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 outline-none"
            />
            <button className="px-6 py-3 bg-white text-[#2E7D32] font-semibold rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;