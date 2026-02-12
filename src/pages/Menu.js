import React, { useState } from "react";
import { Link } from "react-router-dom";
import Card from "../components/Card";
import { menuItems } from "../utils/data";
import biscoffImg from "../assets/images/biscoff.jpg";

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const [sortBy, setSortBy] = useState("default"); // default, price-low, price-high, name

  // Get unique categories from menu items
  const categories = ["All", ...new Set(menuItems.map(item => item.category))];

  // Category icons mapping
  const categoryIcons = {
    "Coffee": "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    "Meals": "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
    "Pastries": "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z",
    "Drinks": "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
  };

  // Filter and sort menu items
  let filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort items
  if (sortBy === "price-low") {
    filteredItems = [...filteredItems].sort((a, b) => parseFloat(a.price.replace(/[^0-9.-]+/g,"")) - parseFloat(b.price.replace(/[^0-9.-]+/g,"")));
  } else if (sortBy === "price-high") {
    filteredItems = [...filteredItems].sort((a, b) => parseFloat(b.price.replace(/[^0-9.-]+/g,"")) - parseFloat(a.price.replace(/[^0-9.-]+/g,"")));
  } else if (sortBy === "name") {
    filteredItems = [...filteredItems].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white font-serif">
      
      {/* Hero Section with Parallax Effect */}
      <section 
        className="relative h-[500px] md:h-[600px] overflow-hidden"
        style={{
          backgroundImage: `url(${biscoffImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-center h-full text-center">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-2xl text-[#c89968]">
              Our Menu
            </h1>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
              <svg className="w-8 h-8 text-[#c89968]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
            </div>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-lg text-white/90 mb-8">
              Discover our carefully crafted selection of premium beverages and treats
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#c89968]">{menuItems.length}+</div>
                <p className="text-sm text-white/80 mt-1">Menu Items</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#c89968]">{categories.length - 1}</div>
                <p className="text-sm text-white/80 mt-1">Categories</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#c89968]">100%</div>
                <p className="text-sm text-white/80 mt-1">Fresh Daily</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Icons Section */}
      <section className="bg-[#2a2a2a] py-12 border-y border-[#c89968]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.filter(cat => cat !== "All").map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`group p-6 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category
                    ? "bg-gradient-to-br from-[#c89968] to-[#e8b887] shadow-xl shadow-[#c89968]/30"
                    : "bg-[#3a3a3a] hover:bg-[#4a4a4a]"
                }`}
              >
                <svg
                  className={`w-12 h-12 mx-auto mb-3 ${
                    selectedCategory === category ? "text-[#2a2a2a]" : "text-[#c89968]"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={categoryIcons[category]} />
                </svg>
                <h3 className={`text-lg font-bold ${
                  selectedCategory === category ? "text-[#2a2a2a]" : "text-[#c89968]"
                }`}>
                  {category}
                </h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sticky top-20 z-40 bg-gradient-to-b from-[#2a2a2a] to-transparent">
        <div className="bg-[#3a3a3a]/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl border border-[#c89968]/20">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {/* Search Bar */}
            <div className="md:col-span-2 relative">
              <input
                type="text"
                placeholder="Search for your favorite coffee or treat..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 pl-14 bg-[#2a2a2a] text-[#c89968] placeholder-[#c89968]/50 rounded-xl border-2 border-[#c89968]/30 focus:border-[#c89968] focus:outline-none font-serif transition-all duration-300"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-[#c89968]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#c89968] hover:text-[#e8b887]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-6 py-4 bg-[#2a2a2a] text-[#c89968] rounded-xl border-2 border-[#c89968]/30 focus:border-[#c89968] focus:outline-none font-serif cursor-pointer"
            >
              <option value="default">Sort: Default</option>
              <option value="name">Sort: A-Z</option>
              <option value="price-low">Sort: Price Low-High</option>
              <option value="price-high">Sort: Price High-Low</option>
            </select>
          </div>

          {/* Category Pills & View Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 text-sm ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] shadow-lg"
                      : "bg-[#2a2a2a] text-[#c89968] border border-[#c89968]/30 hover:border-[#c89968]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2 bg-[#2a2a2a] p-1 rounded-lg">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded transition-colors ${viewMode === "grid" ? "bg-[#c89968] text-[#2a2a2a]" : "text-[#c89968]"}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded transition-colors ${viewMode === "list" ? "bg-[#c89968] text-[#2a2a2a]" : "text-[#c89968]"}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Results Info */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-[#c89968] font-serif text-lg">
            Showing <span className="font-bold text-[#e8b887]">{filteredItems.length}</span> {filteredItems.length === 1 ? 'item' : 'items'}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
          {selectedCategory !== "All" && (
            <button
              onClick={() => setSelectedCategory("All")}
              className="text-sm text-[#2a2a2a] hover:text-[#e8b887] underline"
            >
              Clear Category
            </button>
          )}
        </div>

        {/* Grid/List View */}
        {filteredItems.length > 0 ? (
          <div className={viewMode === "grid" 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            : "space-y-4"
          }>
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <Card
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  image={item.image || "https://via.placeholder.com/300x200?text=Menu+Item"}
                  category={item.category}
                  viewMode={viewMode}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg className="w-24 h-24 text-[#c89968]/30 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-2xl font-bold text-[#c89968] mb-2">No items found</h3>
            <p className="text-[#c89968]/60 mb-6">Try adjusting your search or filter</p>
            <button
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="px-6 py-3 bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] font-semibold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#c89968] to-[#e8b887] py-16 mt-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#2a2a2a] mb-4">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-lg text-[#2a2a2a]/80 mb-8">
            Our baristas can create custom drinks tailored to your preferences
          </p>
          <Link
            to="/Barista"
            className="inline-block px-8 py-4 bg-[#2a2a2a] text-[#c89968] font-bold text-lg rounded-xl hover:bg-[#1a1a1a] transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            Ask Our Barista
          </Link>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}