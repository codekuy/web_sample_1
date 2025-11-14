'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const TentangPage = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const companyValues = [
    {
      id: 1,
      title: 'Inovasi',
      description: 'Menggunakan teknologi terdepan untuk solusi pengelolaan sampah yang efisien dan berkelanjutan.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      id: 2,
      title: 'Integritas',
      description: 'Berkomitmen pada transparansi, kepatuhan hukum, dan praktik bisnis yang etis.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      id: 3,
      title: 'Keberlanjutan',
      description: 'Fokus pada solusi jangka panjang yang menguntungkan bisnis dan lingkungan.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      id: 4,
      title: 'Keunggulan',
      description: 'Berkomitmen memberikan layanan terbaik dengan standar kualitas tertinggi di industri.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      )
    }
  ]

  const milestones = [
    { year: '2008', event: 'Didirikan dengan visi menjadi pemimpin industri pengelolaan sampah berkelanjutan' },
    { year: '2012', event: 'Mendapatkan sertifikasi ISO 14001 dan mulai melayani klien korporat Fortune 500' },
    { year: '2015', event: 'Ekspansi ke 10 kota besar di Indonesia dengan teknologi daur ulang terbaru' },
    { year: '2018', event: 'Meluncurkan platform digital untuk monitoring limbah real-time' },
    { year: '2020', event: 'Meraih penghargaan Green Industry Award dari Kementerian Perindustrian' },
    { year: '2023', event: 'Mencapai 500+ klien korporat dan memproses 500K+ ton limbah per tahun' }
  ]

  const team = [
    {
      id: 1,
      name: 'Dr. Ahmad Wijaya',
      position: 'CEO & Pendiri',
      bio: 'PhD Environmental Engineering dari MIT dengan 20+ tahun pengalaman dalam manajemen lingkungan.',
      image: '/team/ceo.jpg'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      position: 'Direktur Operasional',
      bio: 'MBA Harvard Business School dengan 15+ tahun pengalaman di manajemen operasional perusahaan multinasional.',
      image: '/team/coo.jpg'
    },
    {
      id: 3,
      name: 'Budi Santoso',
      position: 'Direktur Teknologi',
      bio: 'MS Chemical Engineering Stanford dengan keahlian dalam inovasi teknologi pengolahan limbah.',
      image: '/team/cto.jpg'
    },
    {
      id: 4,
      name: 'Dr. Maria Rodriguez',
      position: 'Direktur Keberlanjutan',
      bio: 'PhD Sustainable Development Oxford dengan 18+ tahun pengalaman di bidang keberlanjutan korporat.',
      image: '/team/cso.jpg'
    }
  ]

  const achievements = [
    { id: 1, title: 'ISO 14001:2015', description: 'Sistem Manajemen Lingkungan' },
    { id: 2, title: 'ISO 45001:2018', description: 'Kesehatan & Keselamatan Kerja' },
    { id: 3, title: 'ISO 9001:2015', description: 'Sistem Manajemen Mutu' },
    { id: 4, title: 'Green Industry Award', description: 'Kementerian Perindustrian Indonesia' },
    { id: 5, title: 'Best ESG Partner', description: 'Corporate ESG Awards 2023' },
    { id: 6, title: 'Keunggulan Inovasi', description: 'Forum Keberlanjutan Indonesia' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center transform transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Profil Perusahaan
            </h1>
            <p className="text-xl md:text-2xl text-green-100 max-w-3xl mx-auto">
              Memimpin transformasi industri dengan solusi pengelolaan sampah berkelanjutan sejak 2008
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Tentang <span className="text-green-600">EcoWaste</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                EcoWaste adalah perusahaan pengelolaan sampah terkemuka di Indonesia yang didirikan pada tahun 2008. 
                Dengan pengalaman lebih dari 15 tahun, kami telah menjadi mitra strategis bagi ratusan perusahaan 
                dalam mencapai target keberlanjutan dan ESG mereka.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Kami menggabungkan teknologi canggih, keahlian industri yang mendalam, dan komitmen terhadap 
                keberlanjutan untuk memberikan solusi pengelolaan sampah yang efisien, ramah lingkungan, dan 
                menguntungkan secara ekonomi.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Misi kami adalah menciptakan ekonomi sirkular di mana limbah dilihat sebagai sumber daya berharga, 
                bukan masalah yang harus dibuang. Kami membantu klien kami mengubah limbah menjadi nilai ekonomi 
                sambil mengurangi dampak lingkungan mereka.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-3xl font-bold text-green-600 mb-2">500+</div>
                  <div className="text-sm text-gray-600">Klien Korporat</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-3xl font-bold text-green-600 mb-2">500K+</div>
                  <div className="text-sm text-gray-600">Ton Diproses/Tahun</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-3xl font-bold text-green-600 mb-2">98%</div>
                  <div className="text-sm text-gray-600">Kepuasan Klien</div>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-3xl font-bold text-green-600 mb-2">15+</div>
                  <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-8 shadow-xl">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Visi Kami</h3>
                <p className="text-gray-600 mb-6">
                  Menjadi perusahaan pengelolaan sampah paling inovatif dan berkelanjutan di Asia Tenggara, 
                  memimpin transformasi menuju ekonomi sirkular.
                </p>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Misi Kami</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 text-sm">Memberikan solusi pengelolaan sampah terbaik dengan teknologi terdepan</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 text-sm">Membantu klien mencapai target ESG dan keberlanjutan mereka</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 text-sm">Mendorong adopsi ekonomi sirkular di Indonesia</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-gray-600 text-sm">Berkontribusi positif terhadap lingkungan dan masyarakat</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai <span className="text-green-600">Inti Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nilai-nilai fundamental yang memandu setiap keputusan dan tindakan kami
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => (
              <div
                key={value.id}
                className="bg-gray-50 rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Perjalanan <span className="text-green-600">Kami</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Perjalanan kami dalam membangun perusahaan pengelolaan sampah terkemuka di Indonesia
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-green-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex items-center ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                      <div className="text-2xl font-bold text-green-600 mb-2">{milestone.year}</div>
                      <p className="text-gray-600">{milestone.event}</p>
                    </div>
                  </div>
                  <div className="w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-green-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tim <span className="text-green-600">Kepemimpinan</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tim eksekutif berpengalaman yang memimpin EcoWaste menuju kesuksesan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={member.id}
                className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48 bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                  <div className="text-white text-5xl font-bold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-green-600 font-medium mb-3">{member.position}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Sertifikasi & Penghargaan
            </h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto">
              Pengakuan atas komitmen kami terhadap kualitas, keselamatan, dan keberlanjutan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={achievement.id}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">{achievement.title}</h3>
                <p className="text-green-100 text-sm">{achievement.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Unduh Profil Perusahaan PDF
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default TentangPage
