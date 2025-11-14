'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const LayananPage = () => {
  const [activeService, setActiveService] = useState<number | null>(null)

  const services = [
    {
      id: 1,
      title: 'Solusi Pengelolaan Limbah',
      description: 'Optimalkan biaya operasional dengan sistem pengelolaan limbah yang terintegrasi dan efisien.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      benefits: [
        'Hemat biaya hingga 30%',
        'Sistem siklus tertutup',
        'Dashboard monitoring real-time',
        'Otomasi laporan ESG'
      ],
      expertise: '500+ Perusahaan',
      clients: 'Klien Fortune 500'
    },
    {
      id: 2,
      title: 'Konsultasi ESG',
      description: 'Capai target ESG dengan strategi keberlanjutan yang disesuaikan kebutuhan bisnis Anda.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      benefits: [
        'Sertifikasi ISO 14001 & 45001',
        'Pengurangan jejak karbon',
        'Desain kerangka keberlanjutan',
        'Dukungan hubungan investor'
      ],
      expertise: 'Tingkat Keberhasilan 85%',
      clients: 'Korporasi Multinasional'
    },
    {
      id: 3,
      title: 'Teknologi Ekonomi Sirkular',
      description: 'Transformasi limbah menjadi nilai dengan teknologi daur ulang terdepan di industri.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      benefits: [
        'Pendapatan dari material daur ulang',
        'Teknologi berpaten',
        'Optimasi rantai pasok',
        'Program kemitraan inovasi'
      ],
      expertise: '12 Paten',
      clients: 'Pemimpin Industri'
    },
    {
      id: 4,
      title: 'Kemitraan Korporat',
      description: 'Program kemitraan premium untuk perusahaan yang serius dengan keberlanjutan.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      benefits: [
        'Konsultasi keberlanjutan eksklusif',
        'Inisiatif co-branding',
        'Program keterlibatan karyawan',
        'Platform kepemimpinan pemikiran'
      ],
      expertise: 'Pengalaman 15+ Tahun',
      clients: 'Brand Global'
    },
    {
      id: 5,
      title: 'Pengelolaan Limbah B3',
      description: 'Solusi komprehensif untuk limbah B3 dengan kepatuhan terjamin dan manajemen risiko.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      benefits: [
        'Nol pelanggaran kepatuhan',
        'Teknologi pengolahan canggih',
        'Jaminan kepatuhan hukum',
        'Asuransi termasuk'
      ],
      expertise: 'Pengalaman 20+ Tahun',
      clients: 'Kesehatan & Manufaktur'
    },
    {
      id: 6,
      title: 'Transformasi Digital',
      description: 'Pengelolaan limbah berbasis IoT & AI untuk industri 4.0 dan manufaktur pintar.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      benefits: [
        'Platform digital lengkap',
        'Analitik prediktif',
        'Pelaporan otomatis',
        'Integrasi API siap pakai'
      ],
      expertise: 'Bertenaga AI',
      clients: 'Perusahaan Teknologi'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Layanan Kami
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Solusi pengelolaan sampah terpadu untuk mencapai target ESG dan meningkatkan efisiensi operasional bisnis Anda
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Solusi <span className="text-green-600">Bisnis Terpadu</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tingkatkan efisiensi operasional dan capai target ESG dengan layanan
              terpadu kami yang dirancang khusus untuk kebutuhan industri modern.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
                  activeService === service.id ? 'ring-2 ring-green-600' : ''
                }`}
                onClick={() => setActiveService(activeService === service.id ? null : service.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Service Header */}
                <div className="p-6">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {service.description}
                  </p>
                  
                  {/* Benefits */}
                  <ul className="space-y-2 mb-4">
                    {service.benefits.map((benefit, benefitIndex) => (
                      <li key={benefitIndex} className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 text-green-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  {/* Expertise & Clients */}
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">Rekam Jejak</p>
                        <span className="text-lg font-semibold text-green-600">
                          {service.expertise}
                        </span>
                        <p className="text-xs text-gray-400 mt-1">{service.clients}</p>
                      </div>
                      <button className="px-4 py-2 bg-green-600 text-white rounded-full text-sm font-medium hover:bg-green-700 transition-colors duration-300">
                        Minta Proposal
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {activeService === service.id && (
                  <div className="px-6 pb-6 border-t">
                    <div className="pt-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Dampak Bisnis:</h4>
                      <p className="text-sm text-gray-600 mb-4">
                        Solusi ini telah membantu {service.expertise.toLowerCase()} dalam mencapai target ESG 
                        dan meningkatkan efisiensi operasional hingga 30%. Terpercaya oleh {service.clients.toLowerCase()}.
                      </p>
                      <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-300">
                        Hubungi Tim Kami →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Siap Meningkatkan Keberlanjutan Bisnis Anda?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-3xl mx-auto">
            Konsultasikan kebutuhan pengelolaan sampah perusahaan Anda dengan tim expert kami. 
            Dapatkan proposal solusi yang disesuaikan dengan industri dan target ESG Anda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg">
              Konsultasi Gratis
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-green-600 transition-all duration-300">
              Unduh Brosur
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default LayananPage
