'use client'

import { useState } from 'react'
import Image from 'next/image'

const RecyclingTips = () => {
  const [activeCategory, setActiveCategory] = useState('semua')
  const [expandedTip, setExpandedTip] = useState<number | null>(null)

  const categories = [
    { id: 'semua', name: 'Semua Tips', icon: '🌱' },
    { id: 'rumah', name: 'Rumah Tangga', icon: '🏠' },
    { id: 'kantor', name: 'Kantor', icon: '🏢' },
    { id: 'komunitas', name: 'Komunitas', icon: '👥' },
  ]

  const tips = [
    {
      id: 1,
      category: 'rumah',
      title: 'Pemilahan Sampah Dasar',
      description: 'Mulai dengan memisahkan sampah organik dan anorganik di rumah.',
      content: 'Pemilahan sampah adalah langkah pertama dan terpenting dalam recycling. Siapkan minimal 2 tempat sampah terpisah: satu untuk sampah organik (sisa makanan, dedaunan) dan satu untuk anorganik (plastik, kertas, logam). Pastikan tempat sampah diberi label yang jelas dan warna berbeda untuk memudahkan seluruh anggota keluarga.',
      difficulty: 'Mudah',
      time: '5 menit/hari',
      impact: 'Tinggi',
      image: '/tips/pemilahan-sampah.jpg'
    },
    {
      id: 2,
      category: 'rumah',
      title: 'Komposting di Rumah',
      description: 'Ubah sampah organik menjadi pupuk berkualitas tinggi.',
      content: 'Komposting mengurangi volume sampah hingga 30% dan menghasilkan pupuk alami untuk tanaman. Anda bisa menggunakan komposter sederhana dari ember atau membeli komposter modern. Pastikan untuk menyeimbangkan material hijau (sisa sayur) dan coklat (daun kering) untuk hasil optimal.',
      difficulty: 'Sedang',
      time: '10 menit/hari',
      impact: 'Sangat Tinggi',
      image: '/tips/komposting.jpg'
    },
    {
      id: 3,
      category: 'kantor',
      title: 'Program Kertas Daur Ulang',
      description: 'Implementasikan sistem pengelolaan kertas yang efisien di kantor.',
      content: 'Kantor menghasilkan banyak kertas yang bisa didaur ulang. Tempatkan tempat sampah kertas khusus di setiap area, gunakan kertas recycled, dan implementasikan kebijakan print double-sided. Lakukan audit bulanan untuk melacak pengurangan penggunaan kertas.',
      difficulty: 'Mudah',
      time: '15 menit/minggu',
      impact: 'Tinggi',
      image: '/tips/kertas-kantor.jpg'
    },
    {
      id: 4,
      category: 'kantor',
      title: 'Reduksi Plastik Sekali Pakai',
      description: 'Ganti plastik sekali pakai dengan alternatif yang berkelanjutan.',
      content: 'Mulai dengan mengganti botol plastik dengan tumbler, sediakan gelas kantor, dan hindari penggunaan plastik wrap untuk makanan. Bekerja sama dengan vendor yang menyediakan kemasan ramah lingkungan untuk acara kantor.',
      difficulty: 'Mudah',
      time: '5 menit/hari',
      impact: 'Tinggi',
      image: '/tips/reduksi-plastik.jpg'
    },
    {
      id: 5,
      category: 'komunitas',
      title: 'Bank Sampah Komunitas',
      description: 'Bentuk bank sampah untuk mengelola sampah kolektif.',
      content: 'Bank sampah adalah sistem pengelolaan sampah yang memberikan nilai ekonomi pada sampah. Kumpulkan warga, tentukan jadwal pengumpulan, dan kerjasama dengan pengepul. Hasilnya bisa digunakan untuk dana komunitas atau dibagikan ke anggota.',
      difficulty: 'Sulit',
      time: '2 jam/minggu',
      impact: 'Sangat Tinggi',
      image: '/tips/bank-sampah.jpg'
    },
    {
      id: 6,
      category: 'komunitas',
      title: 'Edukasi Anak-anak',
      description: 'Ajarkan pentingnya recycling sejak dini kepada generasi muda.',
      content: 'Organisasikan workshop recycling untuk anak-anak dengan kegiatan yang menyenangkan seperti membuat kerajinan dari barang bekas, games pemilahan sampah, dan field trip ke recycling center. Libatkan sekolah dan orang tua untuk maksimal impact.',
      difficulty: 'Sedang',
      time: '3 jam/bulan',
      impact: 'Sangat Tinggi',
      image: '/tips/edukasi-anak.jpg'
    },
    {
      id: 7,
      category: 'rumah',
      title: 'Upcycling Kreatif',
      description: 'Ubah barang bekas menjadi barang berguna dengan nilai tambah.',
      content: 'Upcycling adalah proses mengubah barang bekas menjadi produk baru dengan kualitas lebih tinggi. Contoh: botol plastik menjadi pot tanaman, jeans lama menjadi tas, atau kardus menjadi organizer. Ini tidak hanya mengurangi sampah tapi juga menghemat uang.',
      difficulty: 'Sedang',
      time: '1 jam/proyek',
      impact: 'Sedang',
      image: '/tips/upcycling.jpg'
    },
    {
      id: 8,
      category: 'kantor',
      title: 'Audit Energi & Sampah',
      description: 'Lakukan audit comprehensive untuk identifikasi area perbaikan.',
      content: 'Audit bulanan membantu mengidentifikasi sumber sampah terbesar dan area yang perlu diperbaiki. Track penggunaan listrik, air, dan jenis sampah yang dihasilkan. Gunakan data ini untuk membuat target reduksi yang realistis dan terukur.',
      difficulty: 'Sulit',
      time: '4 jam/bulan',
      impact: 'Tinggi',
      image: '/tips/audit-kantor.jpg'
    }
  ]

  const filteredTips = activeCategory === 'semua' 
    ? tips 
    : tips.filter(tip => tip.category === activeCategory)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Mudah': return 'bg-green-100 text-green-800'
      case 'Sedang': return 'bg-yellow-100 text-yellow-800'
      case 'Sulit': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'Sedang': return 'bg-blue-100 text-blue-800'
      case 'Tinggi': return 'bg-purple-100 text-purple-800'
      case 'Sangat Tinggi': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <section id="program-edukasi" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Program <span className="text-green-600">Edukasi</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Kami berkomitmen untuk meningkatkan kesadaran masyarakat tentang pentingnya pengelolaan sampah
            dan keberlanjutan lingkungan melalui program edukasi komprehensif.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-green-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </button>
          ))}
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTips.map((tip, index) => (
            <div
              key={tip.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Tip Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <p className="text-sm text-green-700 font-medium">Tip #{tip.id}</p>
                </div>
              </div>

              {/* Tip Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {tip.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {tip.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tip.difficulty)}`}>
                    {tip.difficulty}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getImpactColor(tip.impact)}`}>
                    Impact: {tip.impact}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                    ⏱️ {tip.time}
                  </span>
                </div>

                {/* Expand/Collapse Button */}
                <button
                  onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors duration-300"
                >
                  {expandedTip === tip.id ? 'Sembunyikan Detail' : 'Lihat Detail'}
                </button>

                {/* Expanded Content */}
                {expandedTip === tip.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {tip.content}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button className="flex-1 px-3 py-2 bg-green-100 text-green-700 rounded-full text-xs font-medium hover:bg-green-200 transition-colors duration-300">
                        💾 Simpan
                      </button>
                      <button className="flex-1 px-3 py-2 bg-blue-100 text-blue-700 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors duration-300">
                        📤 Bagikan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Program Info */}
        <div className="mt-16 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Program Edukasi Berkelanjutan
            </h3>
            <p className="text-lg text-gray-600 mb-6">
              Kami menyediakan berbagai program edukasi untuk sekolah, komunitas, dan perusahaan
              yang ingin meningkatkan kesadaran pengelolaan sampah di lingkungan mereka.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Workshop Interaktif</h4>
                <p className="text-sm text-gray-600">Sesi hands-on tentang pemilahan dan daur ulang sampah</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Program Sekolah</h4>
                <p className="text-sm text-gray-600">Kurikulum lengkap untuk sekolah dasar hingga menengah</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Training Korporat</h4>
                <p className="text-sm text-gray-600">Program khusus untuk employee engagement perusahaan</p>
              </div>
            </div>
            <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition-colors duration-300">
              Pelajari Program Lengkap
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RecyclingTips