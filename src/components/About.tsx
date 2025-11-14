'use client'

import { useEffect, useState } from 'react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('about-section')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const companyStats = [
    { 
      id: 1, 
      value: '2008', 
      label: 'Tahun Didirikan',
      description: 'More than 15 years of excellence'
    },
    { 
      id: 2, 
      value: '500+', 
      label: 'Corporate Clients',
      description: 'Including Fortune 500 companies'
    },
    { 
      id: 3, 
      value: '500K+', 
      label: 'Tons Waste Processed',
      description: 'Annually across Indonesia'
    },
    { 
      id: 4, 
      value: '98%', 
      label: 'Client Satisfaction',
      description: 'Based on annual surveys'
    }
  ]

  const leadership = [
    {
      id: 1,
      name: 'Dr. Ahmad Wijaya',
      position: 'CEO & Founder',
      experience: '20+ years experience in environmental management',
      education: 'PhD Environmental Engineering, MIT'
    },
    {
      id: 2,
      name: 'Sarah Chen',
      position: 'Chief Operating Officer',
      experience: '15+ years in operations management',
      education: 'MBA Harvard Business School'
    },
    {
      id: 3,
      name: 'Budi Santoso',
      position: 'Chief Technology Officer',
      experience: '12+ years in waste technology innovation',
      education: 'MS Chemical Engineering, Stanford'
    },
    {
      id: 4,
      name: 'Dr. Maria Rodriguez',
      position: 'Chief Sustainability Officer',
      experience: '18+ years in corporate sustainability',
      education: 'PhD Sustainable development, Oxford'
    }
  ]

  const certifications = [
    { id: 1, name: 'ISO 14001:2015', description: 'Environmental Management System' },
    { id: 2, name: 'ISO 45001:2018', description: 'Occupational Health & Safety' },
    { id: 3, name: 'ISO 9001:2015', description: 'Quality Management System' },
    { id: 4, name: 'Green Industry Award', description: 'Ministry of Industry Indonesia' }
  ]

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-green-600">EcoWaste</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Leading the revolution in sustainable waste management across Indonesia
            since 2008, transforming environmental challenges into business opportunities.
          </p>
        </div>

        {/* Company Overview */}
        <div id="about-section" className={`bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-16 transform transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Pioneering Sustainable Solutions
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                EcoWaste has emerged as Indonesia's premier waste management company, 
                combining cutting-edge technology with deep industry expertise to deliver 
                comprehensive environmental solutions.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our mission extends beyond waste management – we're creating a circular 
                economy where resources are valued, processes are optimized, and environmental 
                impact is minimized while maximizing economic returns for our clients.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Mission</h4>
                    <p className="text-sm text-gray-600">Sustainable Future</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Vision</h4>
                    <p className="text-sm text-gray-600">Industry Leader</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {companyStats.map((stat, index) => (
                <div
                  key={stat.id}
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-green-600">{stat.value}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{stat.label}</h4>
                    <p className="text-sm text-gray-600">{stat.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Leadership Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadership.map((member, index) => (
              <div
                key={member.id}
                className="bg-white rounded-xl shadow-lg p-6 text-center transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{member.name}</h4>
                <p className="text-green-600 font-medium text-sm mb-2">{member.position}</p>
                <p className="text-gray-600 text-xs mb-2">{member.experience}</p>
                <p className="text-gray-500 text-xs">{member.education}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-3xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Certifications & Recognition
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={cert.id}
                className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-xl"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-white/20 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-semibold mb-1">{cert.name}</h4>
                <p className="text-sm text-white/80">{cert.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-md">
              Download Certificate
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
