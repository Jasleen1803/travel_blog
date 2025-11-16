import React, { useState } from 'react'

const Brazil = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-coral rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"/>
                </svg>
              </div>
              <span className="text-xl font-semibold text-gray-900">Backpack Traveler</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-coral transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-coral transition-colors">About</a>
              <a href="#destinations" className="text-gray-700 hover:text-coral transition-colors">Destinations</a>
              <a href="#blog" className="text-gray-700 hover:text-coral transition-colors">Blog</a>
              <a href="#contact" className="text-gray-700 hover:text-coral transition-colors">Contact</a>
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-coral transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button className="p-2 text-gray-600 hover:text-coral transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              
              {/* Mobile menu button */}
              <button 
                onClick={toggleMenu}
                className="md:hidden p-2 text-gray-600 hover:text-coral transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <nav className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-coral transition-colors">Home</a>
                <a href="#about" className="text-gray-700 hover:text-coral transition-colors">About</a>
                <a href="#destinations" className="text-gray-700 hover:text-coral transition-colors">Destinations</a>
                <a href="#blog" className="text-gray-700 hover:text-coral transition-colors">Blog</a>
                <a href="#contact" className="text-gray-700 hover:text-coral transition-colors">Contact</a>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-screen">
        <div className="absolute inset-0">
          <img 
            src="https://images.pexels.com/photos/34722367/pexels-photo-34722367.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
            width={1950}
            height={1300}
            alt="Serene beach with palm trees and clear skies at Porto Seguro, Brazil"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-30"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white px-4">
            <h1 className="text-5xl md:text-7xl font-script mb-6">Backpack Traveler</h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Discover the breathtaking beauty of Brazil's pristine beaches and vibrant culture
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              Start Your Journey
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">About</h2>
            <h3 className="text-2xl text-coral mb-8">WHAT CAN I EXPECT FROM BRAZIL?</h3>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Brazil offers an incredible diversity of experiences, from the pristine beaches of the northeast coast to the vibrant culture of Rio de Janeiro. 
              With its warm climate year-round, friendly locals, and stunning natural landscapes, Brazil provides the perfect backdrop for unforgettable adventures. 
              Whether you're seeking relaxation on world-class beaches, exploring the Amazon rainforest, or immersing yourself in the rich cultural heritage, 
              Brazil has something magical for every traveler.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">The right side</h4>
              <p className="text-gray-600 mb-4">
                Brazil's coastline stretches for over 7,000 kilometers, offering some of the world's most beautiful beaches. 
                From the famous Copacabana and Ipanema in Rio to the hidden gems of Bahia and the Northeast.
              </p>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">The left side</h4>
              <p className="text-gray-600">
                Experience the Amazon rainforest, the Pantanal wetlands, and the dramatic landscapes of the interior. 
                Brazil's natural diversity is unmatched anywhere in the world.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.pexels.com/photos/34692752/pexels-photo-34692752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={434}
                height={650}
                alt="Silhouette of a woman standing on the beach during a vibrant orange sunset"
                className="w-full h-64 object-cover rounded-lg"
              />
              <img 
                src="https://images.pexels.com/photos/8632470/pexels-photo-8632470.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={433}
                height={650}
                alt="A mother and baby walking on a sandy beach during sunset, sharing a joyful moment"
                className="w-full h-64 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Travel Tips Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">TOP TIPS WHEN TRAVELING</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-teal rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Best</h3>
              <p className="text-gray-600">Plan your trip during Brazil's dry season (May to September) for the best weather and outdoor activities.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-coral rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Good</h3>
              <p className="text-gray-600">Learn basic Portuguese phrases - locals appreciate the effort and it enhances your travel experience.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Better</h3>
              <p className="text-gray-600">Always carry sunscreen and stay hydrated - the Brazilian sun can be intense, especially near the equator.</p>
            </div>
          </div>

          {/* Brazil Illustration */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-64 h-32 bg-gradient-to-r from-teal to-coral rounded-lg">
              <span className="text-4xl font-script text-white">Brasil</span>
            </div>
          </div>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">MY MUST HAVE GUIDES FOR TRAVELING</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/34708675/pexels-photo-34708675.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={433}
                height={650}
                alt="Waves crashing against rocky cliffs on a scenic beach in Pernambuco, Brazil"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 text-sm">Pernambuco Coast</h4>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/19130093/pexels-photo-19130093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={433}
                height={650}
                alt="A scenic view of a red beach house surrounded by palm trees and sand dunes in Itaúnas, Brazil"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 text-sm">Itaúnas Dunes</h4>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/16476790/pexels-photo-16476790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={520}
                height={650}
                alt="A woman in a flowing dress and sun hat enjoys a sunny day on a tropical beach"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 text-sm">Tropical Paradise</h4>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/17828657/pexels-photo-17828657.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={433}
                height={650}
                alt="Serene tropical beach in Ipojuca, Brazil under clear blue sky"
                className="w-full h-32 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 text-sm">Ipojuca Beach</h4>
              </div>
            </div>
          </div>

          <div className="text-center mb-16">
            <h3 className="text-2xl text-coral mb-8">WHAT CAN I EXPECT FROM BRAZIL?</h3>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
              Brazil is a country of contrasts and incredible diversity. From the bustling metropolis of São Paulo to the laid-back beach towns of the northeast, 
              every region offers unique experiences. The country's rich cultural heritage, influenced by Portuguese, African, and indigenous traditions, 
              creates a vibrant tapestry of music, dance, cuisine, and art that captivates visitors from around the world.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <img 
                src="https://images.pexels.com/photos/34692552/pexels-photo-34692552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                width={943}
                height={1300}
                alt="Stunning aerial view of Rio de Janeiro's coastline with city and mountains"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">RIO DE JANEIRO</h4>
              <p className="text-gray-600">Experience the marvelous city with its iconic beaches, Christ the Redeemer, and vibrant nightlife.</p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://images.pexels.com/photos/18160731/pexels-photo-18160731.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                width={867}
                height={1300}
                alt="Sunny day at Ipanema Beach, Rio, with vibrant umbrellas and picturesque mountains"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">IPANEMA BEACH</h4>
              <p className="text-gray-600">Relax on one of the world's most famous beaches, known for its golden sand and stunning sunsets.</p>
            </div>
            
            <div className="text-center">
              <img 
                src="https://images.pexels.com/photos/17459447/pexels-photo-17459447.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={439}
                height={650}
                alt="A captivating silhouette of a woman standing at the beach during a stunning sunset"
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
              <h4 className="text-xl font-semibold text-gray-900 mb-2">SUNSET VIEWS</h4>
              <p className="text-gray-600">Witness breathtaking sunsets along Brazil's extensive coastline, perfect for romantic moments.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest Travel Stories</h2>
            <p className="text-lg text-gray-600">Discover insider tips and hidden gems from our Brazil adventures</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/34692552/pexels-photo-34692552.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                width={943}
                height={1300}
                alt="Stunning aerial view of Rio de Janeiro's coastline with city and mountains"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Rio's Hidden Beaches</h3>
                <p className="text-gray-600 mb-4">Discover the secret beaches of Rio that locals don't want tourists to know about.</p>
                <a href="#" className="text-coral hover:text-coral/80 font-medium">Read More →</a>
              </div>
            </article>

            <article className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/19130093/pexels-photo-19130093.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={433}
                height={650}
                alt="A scenic view of a red beach house surrounded by palm trees and sand dunes in Itaúnas, Brazil"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Northeast Adventures</h3>
                <p className="text-gray-600 mb-4">Explore the stunning sand dunes and pristine beaches of Brazil's northeast coast.</p>
                <a href="#" className="text-coral hover:text-coral/80 font-medium">Read More →</a>
              </div>
            </article>

            <article className="bg-white rounded-lg shadow-md overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/16476790/pexels-photo-16476790.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                width={520}
                height={650}
                alt="A woman in a flowing dress and sun hat enjoys a sunny day on a tropical beach"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Solo Travel Tips</h3>
                <p className="text-gray-600 mb-4">Essential advice for solo female travelers exploring Brazil safely and confidently.</p>
                <a href="#" className="text-coral hover:text-coral/80 font-medium">Read More →</a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-coral">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Stay Connected</h2>
          <p className="text-xl text-white/90 mb-8">
            Get the latest travel tips, destination guides, and exclusive content delivered to your inbox
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-full border-0 focus:ring-2 focus:ring-white/50 outline-none"
            />
            <button className="bg-white text-coral px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-coral rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11a2 2 0 002 2h10a2 2 0 002-2V7l-7-5z"/>
                  </svg>
                </div>
                <span className="text-xl font-semibold">Backpack Traveler</span>
              </div>
              <p className="text-gray-400">
                Your trusted companion for discovering the wonders of Brazil and beyond.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#destinations" className="hover:text-white transition-colors">Destinations</a></li>
                <li><a href="#blog" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Destinations</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Rio de Janeiro</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Salvador</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Florianópolis</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Amazon</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Backpack Traveler. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Brazil;
