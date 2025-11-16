import React, { useState, useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaYoutube,
  FaBars,
  FaTimes,
} from "react-icons/fa";

// ================= Homepage Component =================
export default function Homepage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  // Hero Section Slides
  const slides = [
    {
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
      description: "Discover hidden gems and untouched beaches",
    },
    {
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80",
      description: "Conquer majestic peaks and breathtaking views",
    },
    {
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80",
      description: "Immerse yourself in pristine natural landscapes",
    },
  ];

  // Destinations Data
  const destinations = [
    {
      image: "/images/peru.jpg",
      country: "Peru",
      category: "Low Budget",
      path: "/Peru",
    },
    {
      image: "/images/brazil.jpg",
      country: "Brazil",
      category: "Beaches / Photography",
      path: "/Brazil",
    },
    {
      image: "/images/serbia.avif",
      country: "Serbia",
      category: "Dog-Friendly / Drinks",
    },
    {
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
      country: "India",
      category: "Beaches / Flights / Guides",
    },
  ];

  // Essentials Data
  const essentials = [
    {
      name: "Handbag",
      img: "/images/purse.png",
    },
    {
      name: "Sandals",
      img: "/images/sandals.png",
    },
    {
      name: "Camera",
      img: "/images/camera.png",
    },
    {
      name: "Luggage",
      img: "/images/bag.png",
    },
    {
      name: "Sunglasses",
      img: "/images/sunglasses.png",
    },
  ];

  // Auto slide change for hero section
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // ================= MapTiler Map Component =================
  function MapTilerMap() {
    const mapContainer = useRef(null);

    useEffect(() => {
      const map = new maplibregl.Map({
        container: mapContainer.current,
        style: `https://api.maptiler.com/maps/streets/style.json?key=Ot1uBnw6SDNjKIx3hADu`,
        center: [0, 20],
        zoom: 1.5,
      });

      const destinationsCoords = [
        { name: "New York, USA", coords: [-74.006, 40.7128] },
        { name: "Rio de Janeiro, Brazil", coords: [-43.1729, -22.9068] },
        { name: "Paris, France", coords: [2.3522, 48.8566] },
        { name: "Dubai, UAE", coords: [55.2708, 25.2048] },
        { name: "Beijing, China", coords: [116.4074, 39.9042] },
        { name: "Sydney, Australia", coords: [151.2093, -33.8688] },
        { name: "Moscow, Russia", coords: [37.6173, 55.7558] },
        { name: "Mumbai, India", coords: [72.8777, 19.076] },
      ];

      destinationsCoords.forEach((place) => {
        const popup = new maplibregl.Popup({ offset: 25 }).setText(
          place.name
        );

        new maplibregl.Marker({ color: "#e63946" })
          .setLngLat(place.coords)
          .setPopup(popup)
          .addTo(map);
      });

      return () => map.remove();
    }, []);

    return (
      <div
        ref={mapContainer}
        className="w-full h-full rounded-2xl overflow-hidden shadow-md"
      />
    );
  }

  // ================= Travel Guides Component =================
  const TravelGuides = () => {
    const books = [
      {
        title: "Almost Fearless",
        author: "by Christine Gilbert",
        image: "/images/fearless img.png",
        tag: "Sale",
      },
      {
        title: "501 Places",
        author: "by Andy Jarosz",
        image: "/images/501 places.png",
      },
      {
        title: "New York Explorer",
        author: "by John Reynolds",
        image: "/images/new york.png",
        tag: "New",
      },
      {
        title: "Life Cruiser",
        author: "by Annika Strandberg",
        image: "/images/life cruiser.png",
      },
      {
        title: "Wandering Educators",
        author: "by Jessie Voigts",
        image: "/images/wandering educator.png",
      },
      {
        title: "France in Six Days",
        author: "by Michael Roberts",
        image: "/images/france.png",
      },
    ];

    return (
      <section className="bg-[#f9f6f2] py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-wide mb-3">
            OUR TRAVEL GUIDES
          </h2>
          <p className="text-gray-600 text-lg">
            Discover inspiring travel books written by passionate explorers
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 px-6 md:px-16">
          {books.map((book, index) => (
            <div
              key={index}
              className="group cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-3 flex items-center justify-center h-56 md:h-64">
                <img
                  src={book.image}
                  alt={book.title}
                  className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
                {book.tag && (
                  <div
                    className={`absolute top-2 left-2 px-2 py-1 rounded text-xs font-bold text-white ${
                      book.tag === "New" ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    {book.tag}
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-center text-center">
                <h3 className="font-semibold text-gray-800 text-sm leading-tight mb-1 line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-xs italic">{book.author}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };

  // ================= Recent Stories Component =================
  const RecentStories = () => {
    const sideLinks = [
      "46 Amazing Travel Pictures",
      "7 Great Books You Must Read",
      "People, Nature, & Everyday Life",
      "What to Eat for Breakfast",
      "The Best Cities in Europe",
      "The Most Beautiful River Cities",
    ];

    return (
      <section className="py-20 bg-white text-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-wide text-gray-900 uppercase">
              Recent Stories From
            </h2>
            <h3 className="text-2xl md:text-3xl font-light text-rose-500 tracking-wider uppercase mt-1">
              Different Cities
            </h3>
            <p className="text-gray-500 max-w-2xl mx-auto mt-4 text-sm md:text-base leading-relaxed">
              Altera theophrastus his in, case ceteros mentitum no vim, causae
              offendit id vix. Eum ut utroque omittam commune, ei mel stet
              dissentiunt. Vim cu ignota contentiones. Eos cu commodo percipitur,
              ea vix eleifend torquatos rationibus.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Left main card */}
            <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                alt="India"
                className="w-full h-64 object-cover rounded-t-xl"
              />
              <div className="p-6">
                <p className="text-sm italic text-gray-500">India</p>
                <h3 className="text-xl font-semibold mt-2 mb-2">
                  7 Perfect Day Trips
                </h3>
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">
                  World
                </p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Version of{" "}
                  <span className="text-rose-500">Lorem Ipsum</span>. Proin
                  gravida nibh vel velit auctor aliquet. Aenean sollicitudin
                  bibendum auctor, nisi elit consequat ipsum, nec sagittis sem
                  nibh id elit.{" "}
                  <a
                    href="#"
                    className="text-rose-500 hover:underline font-medium"
                  >
                    Duis sed odio sit amet nibh vulputate cursus a sit amet
                    mauris.
                  </a>
                </p>
                <button className="text-sm font-semibold tracking-wide text-gray-800 hover:text-rose-500 transition">
                  KEEP READING...
                </button>
                <div className="flex space-x-4 mt-5 text-gray-500">
                  <FaFacebookF className="cursor-pointer hover:text-rose-500" />
                  <FaTwitter className="cursor-pointer hover:text-rose-500" />
                  <FaPinterestP className="cursor-pointer hover:text-rose-500" />
                </div>
              </div>
            </div>

            {/* Middle images */}
            <div className="flex flex-col gap-6">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1505761671935-60b3a7427bad"
                  alt="Italy"
                  className="w-full h-72 object-cover rounded-xl"
                />
                <div className="absolute bottom-5 left-5 bg-white/90 px-4 py-2 rounded">
                  <h4 className="text-gray-900 italic text-sm">
                    Murano de Napoli
                  </h4>
                  <p className="text-gray-700 text-xs uppercase tracking-wider">
                    Beautiful Italy
                  </p>
                  <span className="text-gray-400 text-[11px] uppercase">
                    Travel Guides
                  </span>
                </div>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
                  alt="Coffee"
                  className="w-full h-52 object-cover rounded-xl"
                />
                <div className="absolute bottom-4 left-5 bg-white/90 px-3 py-1.5 rounded">
                  <h4 className="text-gray-900 italic text-sm">Italy</h4>
                  <p className="text-gray-700 text-xs uppercase tracking-wider">
                    Travel Books
                  </p>
                  <span className="text-gray-400 text-[11px] uppercase">
                    Travel Guides
                  </span>
                </div>
              </div>
            </div>

            {/* Right side links */}
            <div className="flex flex-col justify-between">
              {sideLinks.map((item, i) => (
                <div
                  key={i}
                  className="border-b py-3 hover:text-rose-500 cursor-pointer transition"
                >
                  <h4 className="text-sm font-medium">{item}</h4>
                  <span className="text-xs uppercase text-gray-400">
                    Vacation
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ================= JSX RETURN =================
  return (
    <HelmetProvider>
      <>
        {/* ================= Navbar ================= */}
        <div className="min-h-screen font-sans bg-white text-gray-800">
          <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 border-b">
            <div className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🌐</span>
                <h1 className="uppercase text-sm tracking-widest font-semibold">
                  Destinations
                </h1>
              </div>

              <nav className="hidden md:flex items-center space-x-8 text-sm tracking-widest">
                <a href="#" className="hover:text-orange-500">
                  Home
                </a>
                <a href="#" className="hover:text-orange-500">
                  Pages
                </a>
                <a href="#" className="hover:text-orange-500">
                  Travel ✦
                </a>
                <span className="font-signature text-2xl text-gray-900">
                  Backpack Traveler
                </span>
                <a href="#" className="hover:text-orange-500">
                  Blog
                </a>
                <a href="#" className="hover:text-orange-500">
                  Shop
                </a>
                <a href="#" className="hover:text-orange-500">
                  Elements
                </a>
              </nav>

              <div className="hidden md:flex space-x-4 text-gray-500 text-lg">
                <FaInstagram className="hover:text-orange-500 cursor-pointer" />
                <FaTwitter className="hover:text-orange-500 cursor-pointer" />
                <FaFacebookF className="hover:text-orange-500 cursor-pointer" />
                <FaPinterestP className="hover:text-orange-500 cursor-pointer" />
                <FaYoutube className="hover:text-orange-500 cursor-pointer" />
              </div>

              <div
                className="md:hidden text-2xl cursor-pointer"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </div>
            </div>

            {menuOpen && (
              <div className="md:hidden bg-white shadow-lg border-t">
                <nav className="flex flex-col items-center space-y-4 py-6 text-sm tracking-widest">
                  {[
                    "Home",
                    "Pages",
                    "Travel ✦",
                    "Blog",
                    "Shop",
                    "Elements",
                  ].map((link) => (
                    <a
                      key={link}
                      href="#"
                      className="hover:text-orange-500"
                      onClick={() => setMenuOpen(false)}
                    >
                      {link}
                    </a>
                  ))}
                  <div className="flex space-x-4 text-gray-500 text-lg pt-2">
                    <FaInstagram className="hover:text-orange-500" />
                    <FaTwitter className="hover:text-orange-500" />
                    <FaFacebookF className="hover:text-orange-500" />
                    <FaPinterestP className="hover:text-orange-500" />
                    <FaYoutube className="hover:text-orange-500" />
                  </div>
                </nav>
              </div>
            )}
          </header>

          {/* ================= Hero Section ================= */}
          <section className="relative h-screen overflow-hidden mt-16">
            {/* Background Images */}
            <div
              className="flex transition-transform duration-700 ease-in-out h-full"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="w-full h-full flex-shrink-0 relative">
                  <img
                    src={slide.image}
                    alt={`Slide ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40"></div>
                </div>
              ))}
            </div>

            {/* Hero Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
                <span className="block bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                  Sessile
                </span>
                <span className="block">Adventure</span>
              </h1>

              <p className="text-lg md:text-xl mt-6 mb-8 max-w-2xl mx-auto text-gray-200">
                {slides[currentSlide].description}
              </p>

              <div className="flex gap-4 justify-center">
                <button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                  Start Journey
                </button>
                <button className="border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 backdrop-blur-sm">
                  Learn More
                </button>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-5 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-5 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            {/* Slide Indicators */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? "bg-amber-400 scale-125"
                      : "bg-white/50 hover:bg-white/70"
                  }`}
                />
              ))}
            </div>
          </section>

          {/* ================= Destinations Section ================= */}
          <section className="py-16 px-6 text-center bg-white">
            <h2 className="text-3xl font-semibold tracking-widest mb-3">
              DESTINATIONS
            </h2>
            <p className="text-gray-500 mb-10">
              We are the Backpack Traveler, your favorite travel assistants!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
              {destinations.map((dest, index) => (
                <div
                  key={index}
                  onClick={() => dest.path && navigate(dest.path)}
                  className="border rounded-md shadow-sm overflow-hidden bg-white hover:shadow-lg transition cursor-pointer"
                >
                  <img
                    src={dest.image}
                    alt={dest.country}
                    className="w-full h-56 object-cover"
                  />
                  <div className="flex flex-col items-center p-6 space-y-4">
                    <h3 className="font-serif text-xl">{dest.country}</h3>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">
                      {dest.category}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ================= Travel Guides Section ================= */}
          <TravelGuides />

          {/* ================= Recent Stories Section ================= */}
          <RecentStories />

          {/* ================= Map Section ================= */}
          <section className="w-full h-[400px]">
            <MapTilerMap />
          </section>

          {/* ================= Travel Around Section ================= */}
          <section className="py-20 px-6 bg-white flex flex-col lg:flex-row items-start justify-between gap-16 relative overflow-visible">
            {/* Left Text Section */}
            <div className="lg:w-1/2 text-left">
              <h2 className="text-4xl font-light tracking-widest uppercase mb-8 leading-snug">
                BACKPACK TRAVELLER
              </h2>

              <div className="space-y-5 text-gray-700 leading-relaxed font-light">
                <p>
                  Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt
                  auctor a ornare odio. Sed non mauris vitae erat consequat
                  auctor eu in elit.
                </p>
              </div>

              <a
                href="#"
                className="inline-block mt-10 py-3 px-8 border-2 border-black text-black bg-white font-medium tracking-wider uppercase hover:bg-black hover:text-white transition-colors"
              >
                View More
              </a>

              <div className="flex space-x-4 mt-10">
                <div className="bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600 transition">
                  <i className="fab fa-facebook-f"></i>
                </div>
                <div className="bg-red-600 text-white p-2 rounded-full hover:bg-red-500 transition">
                  <i className="fab fa-pinterest-p"></i>
                </div>
                <div className="bg-sky-400 text-white p-2 rounded-full hover:bg-sky-300 transition">
                  <i className="fab fa-twitter"></i>
                </div>
              </div>
            </div>

            {/* Right Image Section */}
            <div className="lg:w-1/2 relative flex items-start justify-center">
              <img
                src="/images/backpack_traveller_images (1).jpg"
                alt="Traveler"
                className="rounded-lg shadow-xl w-[70%] object-cover relative z-10 translate-x-16"
              />

              <img
                src="/images/backpack_traveller_images (5).jpg"
                alt="Beach"
                className="rounded-lg shadow-xl w-[55%] object-cover absolute -bottom-16 left-10 z-20"
              />
            </div>
          </section>

          {/* ================= Travel Essentials ================= */}
          <section className="text-center py-20 bg-[#faf7f5]">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-[0.2em] text-gray-900 mb-4">
              MY TRAVEL ESSENTIALS
            </h2>
            <p className="text-gray-500 text-lg mb-16">
              A useful travel essentials you should add to your packing list
            </p>

            <div className="flex justify-center items-center gap-14 flex-wrap">
              {essentials.map((item, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-36 h-36 object-contain mb-4"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* ================= Footer ================= */}
          <footer className="py-12 bg-white text-center border-t">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 px-4">
              <div>
                <h4 className="text-gray-700 font-semibold">WHERE WE ARE NOW</h4>
                <p className="text-sm text-gray-500">Rio de Janeiro, Brazil</p>
              </div>
              <div>
                <h4 className="text-gray-700 font-semibold mb-2">FOLLOW US</h4>
                <div className="flex justify-center gap-4 text-gray-600">
                  <FaInstagram />
                  <FaFacebookF />
                  <FaTwitter />
                  <FaYoutube />
                </div>
              </div>
              <div>
                <h4 className="text-gray-700 font-semibold mb-2">NEWSLETTER</h4>
                <div className="flex border border-gray-300 rounded overflow-hidden">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="px-4 py-2 text-sm w-48 outline-none"
                  />
                  <button className="bg-black text-white px-4 text-sm">
                    SUBSCRIBE
                  </button>
                </div>
              </div>
            </div>
          </footer>

          {/* Scroll-to-Top Button */}
          <div
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 bg-white shadow-md w-14 h-14 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-100 transition z-50"
          >
            <span className="text-black italic text-lg">Top</span>
          </div>
        </div>
      </>
    </HelmetProvider>
  );
}
