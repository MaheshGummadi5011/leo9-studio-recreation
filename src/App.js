import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Play, Star, Users, Award, TrendingUp } from 'lucide-react';

const Leo9StudioRecreation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const services = [
    { title: 'Design', icon: '🎨', description: 'Beautiful UI/UX Design' },
    { title: 'Technology', icon: '⚡', description: 'Cutting-edge Solutions' },
    { title: 'Marketing', icon: '📈', description: 'Strategic Growth' }
  ];

  const stats = [
    { number: '260+', label: 'Projects Delivered' },
    { number: '100+', label: 'Happy Clients' },
    { number: '5+', label: 'Years Experience' },
    { number: '15+', label: 'Team Members' }
  ];

  const testimonials = [
    {
      quote: "Leo9 Studio transformed our digital presence completely. Outstanding work!",
      author: "Sarah Johnson",
      position: "CEO, TechStart"
    },
    {
      quote: "Their design expertise and technical skills are unmatched. Highly recommend!",
      author: "Mark Davis",
      position: "Founder, InnovateCorp"
    },
    {
      quote: "Professional, creative, and delivered beyond our expectations.",
      author: "Lisa Chen",
      position: "CMO, GrowthCo"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                Leo9 Studio
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-white hover:text-red-500 transition-colors duration-200">Services</a>
              <a href="#work" className="text-white hover:text-red-500 transition-colors duration-200">Work</a>
              <a href="#about" className="text-white hover:text-red-500 transition-colors duration-200">About</a>
              <a href="#blog" className="text-white hover:text-red-500 transition-colors duration-200">Blog</a>
              <a href="#contact" className="text-white hover:text-red-500 transition-colors duration-200">Contact</a>
              <button className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-2 rounded-full hover:scale-105 transition-transform duration-200">
                Get Started
              </button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden bg-black/95 backdrop-blur-md absolute top-full left-0 w-full border-t border-gray-800">
              <div className="flex flex-col space-y-4 p-6">
                <a href="#services" className="text-white hover:text-red-500 transition-colors">Services</a>
                <a href="#work" className="text-white hover:text-red-500 transition-colors">Work</a>
                <a href="#about" className="text-white hover:text-red-500 transition-colors">About</a>
                <a href="#blog" className="text-white hover:text-red-500 transition-colors">Blog</a>
                <a href="#contact" className="text-white hover:text-red-500 transition-colors">Contact</a>
                <button className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-2 rounded-full w-full">
                  Get Started
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="absolute inset-0 opacity-50">
            <div className="absolute top-1/4 left-10 w-4 h-4 bg-red-500 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute top-1/3 right-20 w-6 h-6 bg-orange-500 rounded-full animate-pulse opacity-40"></div>
            <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-yellow-500 rounded-full animate-bounce opacity-50"></div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-12 leading-tight">
              We are a{' '}
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
                global creative
              </span>{' '}
              agency
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              that combines design expertise with technology and intelligence to simplify, 
              strengthen, and transform businesses worldwide.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12 mt-8">
              {services.map((service, index) => (
                <div 
                  key={index}
                  className="flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 hover:scale-105 transition-transform duration-300"
                >
                  <span className="text-2xl mr-2">{service.icon}</span>
                  <span className="font-semibold">{service.title}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <button className="bg-gradient-to-r from-red-500 to-orange-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition-transform duration-200 flex items-center group">
                Start Your Project
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="flex items-center border border-white/20 px-8 py-4 rounded-full font-semibold hover:bg-white/10 transition-colors duration-200">
                <Play className="mr-2" size={20} />
                Watch Our Work
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-gray-400 text-sm mt-2">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black to-gray-900" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              As global leaders in UX UI, technology, and marketing solutions, we partner with clients to create exceptional experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="w-12 h-12 text-red-500" />,
                title: "UI/UX Design",
                description: "Creating intuitive and visually stunning user interfaces that drive engagement and conversions.",
                features: ["User Research", "Wireframing", "Prototyping", "Visual Design"]
              },
              {
                icon: <TrendingUp className="w-12 h-12 text-orange-500" />,
                title: "Web Development",
                description: "Building responsive, fast, and scalable web applications using cutting-edge technologies.",
                features: ["React/Vue Development", "Backend APIs", "Database Design", "Performance Optimization"]
              },
              {
                icon: <Users className="w-12 h-12 text-yellow-500" />,
                title: "Digital Marketing",
                description: "Strategic marketing campaigns that amplify your brand and drive measurable results.",
                features: ["SEO Strategy", "Content Marketing", "Social Media", "Analytics & Reporting"]
              }
            ].map((service, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-8 hover:scale-105 transition-all duration-300 border border-gray-700/50">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-400">
                      <Star className="w-4 h-4 text-red-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Our <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-xl text-gray-300">Real feedback from satisfied clients worldwide</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 p-12 text-center">
                    <div className="flex justify-center mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-2xl font-medium text-white mb-6">
                      "{testimonial.quote}"
                    </blockquote>
                    <div>
                      <div className="font-semibold text-red-500">{testimonial.author}</div>
                      <div className="text-gray-400">{testimonial.position}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                    index === currentSlide ? 'bg-red-500' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl p-12 border border-red-500/20">
              <h3 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Join 260+ satisfied clients and let us help you create something extraordinary.
              </p>
              <button className="bg-gradient-to-r from-red-500 to-orange-500 px-10 py-4 rounded-full font-semibold hover:scale-105 transition-transform duration-200 flex items-center mx-auto group">
                Start Your Project Today
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Leo9StudioRecreation;