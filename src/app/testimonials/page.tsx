'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const TestimonialsPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')

  const testimonials = [
    {
      id: 1,
      name: 'Michael Chen',
      position: 'CEO',
      company: 'PT. Tech Indonesia',
      industry: 'Technology',
      rating: 5,
      text: 'EcoWaste telah mengubah cara kami mengelola limbah perusahaan. Dengan solusi mereka, kami berhasil mengurangi biaya operasional hingga 35% dan mencapai target ESG kami lebih cepat. Tim mereka sangat profesional dan responsif.',
      image: '/testimonials/michael.jpg',
      result: '35% cost reduction',
      year: '2023'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      position: 'Sustainability Director',
      company: 'Global Manufacturing Corp',
      industry: 'Manufacturing',
      rating: 5,
      text: 'Partnership dengan EcoWaste adalah keputusan terbaik untuk strategi keberlanjutan kami. Mereka tidak hanya mengelola limbah, tetapi membantu kami menciptakan nilai ekonomi dari material yang sebelumnya dianggap sampah.',
      image: '/testimonials/sarah.jpg',
      result: 'ISO 14001 Certified',
      year: '2023'
    },
    {
      id: 3,
      name: 'Budi Santoso',
      position: 'Operations Manager',
      company: 'PT. Retail Nusantara',
      industry: 'Retail',
      rating: 5,
      text: 'Solusi digital mereka sangat membantu. Kami bisa monitor waste management secara real-time dan mendapatkan insights untuk optimasi. Customer service mereka juga luar biasa, selalu siap membantu 24/7.',
      image: '/testimonials/budi.jpg',
      result: '50% waste reduction',
      year: '2022'
    },
    {
      id: 4,
      name: 'Dr. Amanda Lee',
      position: 'Hospital Director',
      company: 'Singapore General Hospital',
      industry: 'Healthcare',
      rating: 5,
      text: 'Handling medical waste membutuhkan expertise khusus. EcoWaste memiliki sertifikasi dan teknologi yang tepat untuk mengelola limbah B3 kami dengan aman dan compliant dengan regulasi.',
      image: '/testimonials/amanda.jpg',
      result: 'Zero compliance violations',
      year: '2023'
    },
    {
      id: 5,
      name: 'Rudi Hermawan',
      position: 'Environmental Manager',
      company: 'PT. Energy Solutions',
      industry: 'Energy',
      rating: 5,
      text: 'Tim EcoWaste membantu kami develop comprehensive waste management strategy yang align dengan sustainability goals. Hasilnya impressive - we achieved our ESG targets 2 years ahead of schedule.',
      image: '/testimonials/rudi.jpg',
      result: 'ESG targets achieved',
      year: '2022'
    },
    {
      id: 6,
      name: 'Jennifer Wong',
      position: 'CFO',
      company: 'Luxury Hotels Group',
      industry: 'Hospitality',
      rating: 5,
      text: 'ROI yang kami dapatkan dari investasi waste management dengan EcoWaste sangat positif. Selain cost savings, brand image kami meningkat karena komitmen terhadap sustainability.',
      image: '/testimonials/jennifer.jpg',
      result: 'Positive ROI in 6 months',
      year: '2023'
    },
    {
      id: 7,
      name: 'David Tan',
      position: 'Supply Chain Director',
      company: 'Asia Logistics Ltd',
      industry: 'Logistics',
      rating: 5,
      text: 'Integration dengan supply chain kami berjalan seamless. EcoWaste team benar-benar understand logistics business dan provide customized solutions yang fit dengan operations kami.',
      image: '/testimonials/david.jpg',
      result: 'Seamless integration',
      year: '2022'
    },
    {
      id: 8,
      name: 'Maria Santos',
      position: 'CSR Manager',
      company: 'Global FMCG Corp',
      industry: 'FMCG',
      rating: 5,
      text: 'EcoWaste menjadi partner penting dalam CSR initiatives kami. Mereka membantu kami develop circular economy program yang melibatkan community dan create positive social impact.',
      image: '/testimonials/maria.jpg',
      result: 'Award-winning CSR program',
      year: '2023'
    },
    {
      id: 9,
      name: 'Ahmad Yusuf',
      position: 'Plant Manager',
      company: 'PT. Automotive Manufacturing',
      industry: 'Automotive',
      rating: 5,
      text: 'Safety dan compliance adalah prioritas kami. EcoWaste memiliki track record yang excellent dalam handling hazardous waste dengan zero incidents. Insurance coverage mereka juga comprehensive.',
      image: '/testimonials/ahmad.jpg',
      result: 'Zero safety incidents',
      year: '2022'
    },
    {
      id: 10,
      name: 'Lisa Anderson',
      position: 'Sustainability Officer',
      company: 'Fashion Retail International',
      industry: 'Fashion',
      rating: 5,
      text: 'Sebagai fashion brand, kami commit untuk circular fashion. EcoWaste membantu kami recycle textile waste menjadi products baru. Innovation mereka truly impressive!',
      image: '/testimonials/lisa.jpg',
      result: 'Circular fashion pioneer',
      year: '2023'
    },
    {
      id: 11,
      name: 'Hendro Wijaya',
      position: 'CEO',
      company: 'PT. Food & Beverage Indonesia',
      industry: 'Food & Beverage',
      rating: 5,
      text: 'Organic waste management dari EcoWaste sangat inovatif. Mereka convert food waste kami menjadi compost dan biogas. Ini create additional revenue stream untuk business kami.',
      image: '/testimonials/hendro.jpg',
      result: 'New revenue from waste',
      year: '2023'
    },
    {
      id: 12,
      name: 'Catherine Park',
      position: 'Procurement Head',
      company: 'Electronics Multinational',
      industry: 'Electronics',
      rating: 5,
      text: 'E-waste management is complex, tapi EcoWaste handle it professionally. Mereka ensure proper recycling dan data destruction untuk compliance dengan international standards.',
      image: '/testimonials/catherine.jpg',
      result: 'International compliance',
      year: '2022'
    }
  ]

  const stats = [
    { id: 1, value: '500+', label: 'Klien Puas', icon: '😊' },
    { id: 2, value: '98%', label: 'Tingkat Kepuasan', icon: '⭐' },
    { id: 3, value: '4.9/5', label: 'Rating Rata-rata', icon: '🏆' },
    { id: 4, value: '25+', label: 'Penghargaan Industri', icon: '🎖️' }
  ]

  const industries = [
    { id: 'all', name: 'All Industries', count: 12 },
    { id: 'Technology', name: 'Technology', count: 1 },
    { id: 'Manufacturing', name: 'Manufacturing', count: 2 },
    { id: 'Healthcare', name: 'Healthcare', count: 1 },
    { id: 'Retail', name: 'Retail', count: 1 },
    { id: 'Energy', name: 'Energy', count: 1 },
    { id: 'Hospitality', name: 'Hospitality', count: 1 },
    { id: 'FMCG', name: 'FMCG', count: 1 },
    { id: 'Automotive', name: 'Automotive', count: 1 },
    { id: 'Food & Beverage', name: 'Food & Beverage', count: 1 },
    { id: 'Electronics', name: 'Electronics', count: 1 }
  ]

  const awards = [
    {
      id: 1,
      title: 'Best ESG Partner 2023',
      organization: 'Corporate ESG Awards',
      description: 'Recognized for excellence in helping corporates achieve ESG goals'
    },
    {
      id: 2,
      title: 'Green Industry Award',
      organization: 'Ministry of Industry Indonesia',
      description: 'Outstanding contribution to sustainable industrial practices'
    },
    {
      id: 3,
      title: 'Innovation Excellence',
      organization: 'Indonesia Sustainability Forum',
      description: 'Pioneering technology in waste-to-value conversion'
    },
    {
      id: 4,
      title: 'Customer Service Excellence',
      organization: 'Asia Business Awards',
      description: 'Highest customer satisfaction in waste management industry'
    }
  ]

  const filteredTestimonials = activeFilter === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.industry === activeFilter)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Client Testimonials
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Dengar langsung dari klien kami tentang bagaimana EcoWaste membantu mereka mencapai target sustainability
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={stat.id}
                className="bg-white rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-green-600 mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Filter by <span className="text-green-600">Industry</span>
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => setActiveFilter(industry.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === industry.id
                    ? 'bg-green-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-600 hover:bg-gray-100 shadow'
                }`}
              >
                {industry.name} ({industry.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Result Badge */}
                <div className="mb-6 px-4 py-2 bg-green-50 rounded-lg text-center">
                  <p className="text-green-700 font-semibold text-sm">{testimonial.result}</p>
                </div>

                {/* Client Info */}
                <div className="border-t pt-6">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.position}</p>
                      <p className="text-sm text-green-600 font-medium">{testimonial.company}</p>
                      <p className="text-xs text-gray-400 mt-1">{testimonial.industry} • {testimonial.year}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industry <span className="text-green-600">Recognition</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Penghargaan yang kami terima atas komitmen terhadap excellence dan sustainability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {awards.map((award, index) => (
              <div
                key={award.id}
                className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 shadow-lg"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{award.title}</h3>
                <p className="text-sm text-green-600 font-medium mb-2">{award.organization}</p>
                <p className="text-xs text-gray-600">{award.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Bergabung dengan 500+ Perusahaan Terkemuka?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Mulai perjalanan sustainability Anda hari ini dan capai target ESG dengan solusi terpadu dari EcoWaste
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Request Consultation
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-green-600 transition-all duration-300">
              Download Company Profile
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default TestimonialsPage
