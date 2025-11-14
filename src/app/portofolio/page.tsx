'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const PortofolioPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const categories = [
    { id: 'all', name: 'Semua' },
    { id: 'facilities', name: 'Fasilitas' },
    { id: 'processes', name: 'Proses' },
    { id: 'team', name: 'Tim' },
    { id: 'clients', name: 'Klien' },
    { id: 'certifications', name: 'Sertifikasi' },
  ]

  const galleryItems = [
    {
      id: 1,
      title: 'Fasilitas Pengolahan Utama',
      category: 'facilities',
      description: 'Pusat pengolahan limbah modern dengan kapasitas 1000 ton/hari',
      featured: true
    },
    {
      id: 2,
      title: 'Sistem Pemilahan Otomatis',
      category: 'processes',
      description: 'Teknologi AI untuk pemilahan limbah yang presisi'
    },
    {
      id: 3,
      title: 'Tim Manajemen Senior',
      category: 'team',
      description: 'Leadership dengan pengalaman 15+ tahun di industri lingkungan',
      featured: true
    },
    {
      id: 4,
      title: 'Kerjasama dengan PT ABC',
      category: 'clients',
      description: 'Mitra strategis untuk pengelolaan limbah industri'
    },
    {
      id: 5,
      title: 'Sertifikasi ISO 14001',
      category: 'certifications',
      description: 'Standar internasional manajemen lingkungan'
    },
    {
      id: 6,
      title: 'Laboratorium R&D',
      category: 'facilities',
      description: 'Fasilitas penelitian untuk inovasi daur ulang'
    },
    {
      id: 7,
      title: 'Proses Daur Ulang Plastik',
      category: 'processes',
      description: 'Transformasi limbah plastik menjadi produk bernilai',
      featured: true
    },
    {
      id: 8,
      title: 'Training & Workshop',
      category: 'team',
      description: 'Program pengembangan kapabilitas tim profesional'
    },
    {
      id: 9,
      title: 'Klien Fortune 500',
      category: 'clients',
      description: 'Dipercaya oleh perusahaan multinasional'
    },
    {
      id: 10,
      title: 'Green Award 2023',
      category: 'certifications',
      description: 'Penghargaan tertinggi untuk keberlanjutan industri'
    },
    {
      id: 11,
      title: 'Warehouse Modern',
      category: 'facilities',
      description: 'Gudang dengan sistem manajemen terintegrasi'
    },
    {
      id: 12,
      title: 'Komposting Organik',
      category: 'processes',
      description: 'Proses komposting hasilkan pupuk organik berkualitas'
    }
  ]

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory)

  const featuredItems = galleryItems.filter(item => item.featured)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Portofolio & Galeri
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Dokumentasi lengkap fasilitas, proses, dan pencapaian EcoWaste sebagai leader industri pengelolaan limbah di Indonesia
            </p>
          </div>
        </div>
      </section>

      {/* Featured Gallery */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Proyek Unggulan</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="relative group overflow-hidden rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-400 to-green-600 h-64">
                    <div className="w-full h-full flex items-center justify-center text-white">
                      <div className="text-center p-6">
                        <svg className="w-16 h-16 mx-auto mb-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                        <h4 className="text-lg font-semibold">{item.title}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-white/90 text-sm">{item.description}</p>
                      <button className="mt-4 px-4 py-2 bg-white text-green-600 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors duration-300">
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-green-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-xl shadow-md bg-white border border-gray-100 transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="aspect-w-16 aspect-h-12 bg-gradient-to-br from-green-100 to-green-200 h-48">
                  <div className="w-full h-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-gray-900 mb-1 group-hover:text-green-600 transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
                  <div className="mt-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {categories.find(c => c.id === item.category)?.name}
                    </span>
                  </div>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Pencapaian <span className="text-green-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Dipercaya oleh ratusan perusahaan terkemuka di Indonesia
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">500+</div>
              <p className="text-gray-600">Klien Korporat</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">500K+</div>
              <p className="text-gray-600">Ton Limbah/Tahun</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">98%</div>
              <p className="text-gray-600">Kepuasan Klien</p>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">25+</div>
              <p className="text-gray-600">Penghargaan</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ingin Melihat Lebih Banyak?
          </h3>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Download company profile lengkap kami untuk portfolio terperinci dan case study
            dari klien-klien terkemuka yang telah kami layani.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Unduh Profil Perusahaan
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-green-600 transform hover:scale-105 transition-all duration-300">
              Jadwalkan Tur Virtual
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default PortofolioPage
