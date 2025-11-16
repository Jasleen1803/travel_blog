import React from "react";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaYoutube,
  FaBars,
  FaTimes,
} from "react-icons/fa";

// --- Header Component ---
const Header = () => {
  return (
    <header className="border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
        {/* Logo */}
        <div className="text-3xl font-bold font-serif tracking-wide text-gray-800">
          Backpack Traveler
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            Home
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            Destinations
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            Travel Tips
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            Shop
          </a>
          <a href="#" className="text-gray-600 hover:text-gray-900 font-medium">
            About
          </a>
        </div>

        {/* Social & Search (using FontAwesome only) */}
        <div className="flex items-center space-x-4">
          <a href="#" className="text-gray-500 hover:text-gray-800">
            <FaFacebookF size={18} />
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-800">
            <FaTwitter size={18} />
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-800">
            <FaInstagram size={18} />
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-800">
            <FaPinterestP size={18} />
          </a>
          {/* Fake search icon using text (or replace with your own SVG/icon later) */}
          <button className="text-gray-500 hover:text-gray-800 text-sm font-semibold">
            Search
          </button>
        </div>
      </nav>
    </header>
  );
};

// --- Hero Images Component ---
const HeroImages = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      <img
        src="/images/peru.jpg"
        alt="Hiker on a mountain in Peru"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />
      <img
        src="/images/traveler.jpg"
        alt="Traveler with backpacks and a dog"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />
      <img
        src="/images/backpack_traveller_images.jpg"
        alt="Person on a motorcycle on a dirt road"
        className="w-full h-64 object-cover rounded-lg shadow-md"
      />
    </div>
  );
};

// --- Quick Facts Component ---
const QuickFacts = () => {
  const facts = [
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="location">
          📍
        </span>
      ),
      label: "Capital:",
      value: "Lima",
    },
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="calendar">
          📅
        </span>
      ),
      label: "Best Time to Visit:",
      value: "May - Sept",
    },
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="language">
          💬
        </span>
      ),
      label: "Language:",
      value: "Spanish, Quechua",
    },
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="people">
          👥
        </span>
      ),
      label: "Population:",
      value: "~33 Million",
    },
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="money">
          💲
        </span>
      ),
      label: "Currency:",
      value: "Sol (PEN)",
    },
    {
      icon: (
        <span className="text-indigo-600 text-lg" role="img" aria-label="plug">
          🔌
        </span>
      ),
      label: "Socket Type:",
      value: "Type A & C",
    },
  ];

  return (
    <div className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-200 mt-10">
      <h3 className="text-xl font-semibold font-serif text-gray-900 mb-4">
        Quick Facts
      </h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
        {facts.map((fact) => (
          <li key={fact.label} className="flex items-center space-x-3">
            <span className="flex-shrink-0">{fact.icon}</span>
            <div>
              <span className="font-semibold text-gray-800">{fact.label}</span>
              <span className="text-gray-600 ml-1">{fact.value}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- Related Articles Component ---
const RelatedArticles = () => {
  const articles = [
    {
      img: "/images/backpack tips.jpg",
      category: "TIPS & TRICKS",
      title: "10 Things I Wish I Knew Before Backpacking",
      description:
        "Don't make the same mistakes I did! Here are 10 tips to save you time, money, and stress on your next big trip.",
    },
    {
      img: "/images/hiker.jpg",
      category: "TRAVEL",
      title: "A Hiker's Guide to Patagonia",
      description:
        "From the towering peaks of Fitz Roy to the glaciers of Perito Moreno, here is the ultimate guide to hiking in Patagonia.",
    },
    {
      img: "/images/paris.avif",
      category: "INSPIRATION",
      title: "Finding Magic in the Streets of Paris",
      description:
        "Why the City of Light never fails to inspire, and how to find its hidden gems beyond the Eiffel Tower.",
    },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold font-serif text-gray-900 mb-6">
        Related Articles
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed mb-6">
        If you enjoyed this post, here are a few other articles from the blog
        that you might find helpful or inspiring for your next adventure.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((article) => (
          <div
            key={article.title}
            className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col"
          >
            <img
              src={article.img}
              alt={article.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 flex flex-col flex-grow">
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
                {article.category}
              </p>
              <h3 className="text-xl font-semibold font-serif text-gray-900 mb-3">
                {article.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                {article.description}
              </p>
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm"
              >
                Read More →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// --- Author Bio Component ---
const AuthorBio = () => {
  return (
    <section className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-200 flex flex-col md:flex-row items-center gap-8">
      <img
        src="/images/author.jpg"
        alt="Author Allysha"
        className="w-32 h-32 rounded-full object-cover flex-shrink-0 shadow-md"
      />
      <div className="text-center md:text-left">
        <h3 className="text-2xl font-bold font-serif text-gray-900 mb-2">
          ABOUT ALLYSHA
        </h3>
        <div className="flex justify-center md:justify-start space-x-4 mb-4">
          <a href="#" className="text-gray-500 hover:text-indigo-600">
            <FaFacebookF size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600">
            <FaTwitter size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600">
            <FaInstagram size={20} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600">
            <FaPinterestP size={20} />
          </a>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Hi! I'm Allysha, the full-time traveler and creator behind Backpack
          Traveler. I left my corporate job in 2018 to explore the world and
          haven't looked back. This blog is where I share my travel guides,
          tips, and stories to help you plan your own adventure.
        </p>
        <a
          href="#"
          className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center justify-center md:justify-start"
        >
          Read More →
        </a>
      </div>
    </section>
  );
};

// --- Comment Form Component ---
const CommentForm = () => {
  return (
    <section className="bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-2xl font-bold font-serif text-gray-900 mb-6">
        Leave a Reply
      </h3>
      <p className="text-gray-600 mb-6">
        Your email address will not be published. Required fields are marked *
      </p>
      <form className="space-y-6">
        <div>
          <label
            htmlFor="comment"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Comment *
          </label>
          <textarea
            id="comment"
            name="comment"
            rows="6"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Write your comment here..."
          ></textarea>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label
              htmlFor="website"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Website
            </label>
            <input
              type="url"
              id="website"
              name="website"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>
        <div>
          <button
            type="submit"
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Post Comment
          </button>
        </div>
      </form>
    </section>
  );
};

// --- Main Content Component ---
const MainContent = () => {
  return (
    <main className="lg:col-span-2 space-y-12">
      {/* Article Header */}
      <section>
        <div className="text-sm text-gray-500 mb-2">
          <span>Home</span> / <span>Destinations</span> /{" "}
          <span>South America</span> /{" "}
          <span className="text-gray-800 font-medium">Peru</span>
        </div>
        <h1 className="text-5xl font-bold font-serif text-gray-900 leading-tight">
          WELCOME TO BEAUTIFUL PERU
        </h1>
        <p className="text-xl text-gray-700 leading-relaxed mt-6">
          Peru is a country of vibrant cultures, ancient history, and
          mind-blowing landscapes. From the misty peaks of the Andes and the
          ruins of Machu Picchu to the dense Amazon rainforest and the stark
          beauty of the coastal desert, Peru is a backpacker's dream.
        </p>
      </section>

      {/* Quick Facts */}
      <QuickFacts />

      {/* Main Article Content */}
      <section className="article-content space-y-6">
        <h2 className="text-3xl font-bold font-serif text-gray-900">
          What You Need to Know Before You Go
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Planning a trip to Peru can be overwhelming. It's a vast country with
          so much to see. The altitude is no joke, especially in Cusco (3,399m)
          and Lake Titicaca (3,812m). Give yourself at least 2-3 days to
          acclimatize before any strenuous hikes. Drink coca tea, rest, and take
          it easy.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          While Spanish is the main language, you'll hear Quechua spoken widely
          in the highlands. Learning a few basic phrases in both will go a long
          way. "Sumajp'unchaw" (Good day in Quechua) and "Gracias" (Thank you in
          Spanish) are great places to start.
        </p>

        <h2 className="text-3xl font-bold font-serif text-gray-900">
          Transportation: Getting Around Peru
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          Long-distance buses are the most common way to travel between cities.
          Companies like Cruz del Sur offer comfortable, safe, and reliable
          services (some even have full cama/bed seats!). For shorter distances,
          "colectivos" (shared taxis) are a cheap and fast option, though often
          crowded. Domestic flights can save you a lot of time (e.g., Lima to
          Cusco is 1.5 hours flying vs. 22+ hours by bus).
        </p>

        {/* Featured Image */}
        <img
          src="/images/machu.jpeg"
          alt="Machu Picchu in Peru"
          className="w-1/2 rounded-lg mx-auto shadow-md my-8"
        />

        {/* Info Box */}
        <div className="bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800 p-6 rounded-r-lg shadow-sm">
          <h4 className="font-bold mb-2">A Quick Note on Safety</h4>
          <p className="text-yellow-700">
            Overall, Peru is safe for travelers, but always be aware of your
            surroundings. Petty theft is common in crowded areas and bus
            stations. Keep your valuables secure, don't flash expensive items,
            and avoid walking alone at night in unfamiliar areas.
          </p>
        </div>

        <h2 className="text-3xl font-bold font-serif text-gray-900">
          Tips for Your Trip
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
          <ul className="text-lg text-gray-700 leading-relaxed list-disc list-inside space-y-3">
            <li>Pack layers! The weather can change in an instant.</li>
            <li>Always carry cash (Soles) for small shops and taxis.</li>
            <li>Book your Inca Trail permits 6+ months in advance.</li>
            <li>Don't drink the tap water. Ever.</li>
          </ul>
          <ul className="text-lg text-gray-700 leading-relaxed list-disc list-inside space-y-3">
            <li>Try the "menu del dia" for a cheap and filling lunch.</li>
            <li>Haggling is expected at local markets.</li>
            <li>Get a local SIM card (Claro or Movistar) for data.</li>
            <li>Be respectful when taking photos of local people.</li>
          </ul>
        </div>

        {/* Gear Section */}
        <h2 className="text-3xl font-bold font-serif text-gray-900">
  My Blogging & Travel Gear
</h2>

<div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
  <img
    src="/images/travel guide.jpg"
    alt="Travel guide book"
    className="w-full h-48 object-cover rounded-lg shadow-sm"
  />
  <img
    src="/images/guide.webp"
    alt="Camera guide book"
    className="w-full h-48 object-cover rounded-lg shadow-sm"
  />
  <img
    src="/images/gear.webp"
    alt="Hiking gear"
    className="w-full h-48 object-cover rounded-lg shadow-sm"
  />
  <img
    src="/images/journal.jpg"
    alt="Travel journal"
    className="w-full h-48 object-cover rounded-lg shadow-sm"
  />


        </div>
      </section>

      {/* Related Articles */}
      <RelatedArticles />

      {/* Author Bio */}
      <AuthorBio />

      {/* Comments */}
      <CommentForm />
    </main>
  );
};

// --- Sidebar Component ---
const Sidebar = () => {
  return (
    <aside className="lg:col-span-1 space-y-10 lg:sticky lg:top-10">
      {/* Map / Image Widget */}
      <div className="bg-gray-50 border border-gray-200 p-6 rounded-lg shadow-sm text-center">
        <img
          src="/images/llamas.jpeg"
          alt="Peru landscape with llama"
          className="w-full rounded-md object-cover h-48"
        />
        <p className="text-gray-600 mt-4">
          All my posts on traveling through beautiful Peru.
        </p>
      </div>

      {/* Follow Along Widget */}
      <div className="bg-gray-50 border border-gray-200 p-8 rounded-lg shadow-sm text-center">
        <h3 className="text-xl font-semibold font-serif text-gray-900 mb-6">
          Follow Along
        </h3>
        <div className="flex justify-around">
          <a href="#" className="text-gray-500 hover:text-indigo-600 p-2">
            <FaFacebookF size={24} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 p-2">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 p-2">
            <FaInstagram size={24} />
          </a>
          <a href="#" className="text-gray-500 hover:text-indigo-600 p-2">
            <FaPinterestP size={24} />
          </a>
        </div>
      </div>

      {/* Newsletter Widget */}
      <div className="bg-gray-50 border border-gray-200 p-8 rounded-lg shadow-sm text-center">
        <h3 className="text-xl font-semibold font-serif text-gray-900 mb-4">
          Join the Newsletter
        </h3>
        <p className="text-gray-600 mb-6">
          Get exclusive travel tips & updates sent straight to your inbox.
        </p>
        <form className="space-y-4">
          <input
            type="email"
            placeholder="Your email address"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            type="submit"
            className="w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Subscribe
          </button>
        </form>
      </div>
    </aside>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 py-16 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <div className="text-4xl font-bold font-serif tracking-wide text-white mb-6">
          Backpack Traveler
        </div>
        <img
          src="/images/world.jpg"
          alt="World map graphic"
          className="w-full max-w-md rounded-lg opacity-70 mb-8 object-cover"
        />
        <div className="flex space-x-6 mb-8">
          <a href="#" className="text-gray-300 hover:text-white">
            <FaFacebookF size={24} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <FaTwitter size={24} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <FaInstagram size={24} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <FaPinterestP size={24} />
          </a>
          <a href="#" className="text-gray-300 hover:text-white">
            <FaYoutube size={24} />
          </a>
        </div>
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Backpack Traveler. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// --- Main App Component ---
export default function App() {
  return (
    <div className="bg-white font-sans text-gray-700">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <HeroImages />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 lg:gap-12">
          {/* Main content takes 2/3 width on large screens */}
          <MainContent />

          {/* Sidebar takes 1/3 width on large screens */}
          <Sidebar />
        </div>
      </div>

      <Footer />
    </div>
  );
}
