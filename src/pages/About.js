import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/images/pic3.jpg";
import pic1 from "../assets/images/pic1.jpg";
import pic2 from "../assets/images/pic2.jpg";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState("story");

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const highlights = [
    {
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      title: "Freshly Brewed",
      description: "Premium coffee beans sourced from the finest regions, expertly roasted to perfection.",
      stat: "50+",
      statLabel: "Coffee Varieties"
    },
    {
      icon: "M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z",
      title: "Artisan Pastries",
      description: "Freshly baked daily using traditional recipes and the finest ingredients.",
      stat: "30+",
      statLabel: "Daily Fresh Items"
    },
    {
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
      title: "Rooftop Ambiance",
      description: "Experience breathtaking views from our exclusive rooftop setting.",
      stat: "360°",
      statLabel: "City Views"
    },
    {
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Open Late",
      description: "From sunrise to starlight, we're here to serve you daily from 8AM to 10PM.",
      stat: "14h",
      statLabel: "Open Daily"
    }
  ];

  const timeline = [
    { year: "2020", title: "The Vision", description: "Founded with a dream to create a coffee sanctuary above the city" },
    { year: "2021", title: "Grand Opening", description: "Opened our doors to the community with 20+ signature drinks" },
    { year: "2022", title: "Expansion", description: "Added gourmet meals and extended rooftop seating area" },
    { year: "2024", title: "Award Winner", description: "Recognized as Best Rooftop Cafe in the region" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white font-serif">
      
      {/* Hero Section */}
      <section 
        className="relative h-[700px] flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
        
        <div className="relative z-10 max-w-5xl px-4">
          <div className="animate-fade-in">
            <span className="text-[#c89968] uppercase tracking-[0.5em] text-sm mb-6 block font-semibold">
              Our Story
            </span>
            <h1 className="text-6xl md:text-8xl font-bold mb-8 text-[#c89968] drop-shadow-2xl">
              About Upperroom
            </h1>
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
              <svg className="w-8 h-8 text-[#c89968]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
            </div>
            <p className="text-white text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto drop-shadow-lg">
              A sanctuary above the bustle—where premium coffee meets breathtaking views and unforgettable moments.
            </p>
          </div>
        </div>
      </section>

      {/* Tabbed Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <button
            onClick={() => setActiveTab("story")}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "story"
                ? "bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] shadow-lg"
                : "bg-[#3a3a3a] text-[#c89968] hover:bg-[#4a4a4a]"
            }`}
          >
            Our Story
          </button>
          <button
            onClick={() => setActiveTab("mission")}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "mission"
                ? "bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] shadow-lg"
                : "bg-[#3a3a3a] text-[#c89968] hover:bg-[#4a4a4a]"
            }`}
          >
            Our Mission
          </button>
          <button
            onClick={() => setActiveTab("timeline")}
            className={`px-8 py-3 rounded-xl font-semibold transition-all duration-300 ${
              activeTab === "timeline"
                ? "bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] shadow-lg"
                : "bg-[#3a3a3a] text-[#c89968] hover:bg-[#4a4a4a]"
            }`}
          >
            Timeline
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-[#3a3a3a]/50 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-[#c89968]/20">
          {activeTab === "story" && (
            <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">
              <div>
                <img 
                  src={pic1} 
                  alt="Upperroom Story" 
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-[#c89968]">Our Story</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Upperroom Cafe began with a simple vision: to create an elevated space where coffee culture meets community. Founded in 2020, we transformed a rooftop location into a vibrant sanctuary where people gather to connect, work, and unwind.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  What started as a dream has blossomed into a beloved neighborhood destination. Every day, we craft exceptional experiences through our carefully sourced beans, artisan pastries, and breathtaking panoramic views.
                </p>
              </div>
            </div>
          )}

          {activeTab === "mission" && (
            <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-in">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold text-[#c89968]">Our Mission</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  To elevate your daily coffee ritual by providing exceptional quality, outstanding service, and an inspiring atmosphere that lifts your perspective—literally and figuratively.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    'Ethically sourced beans from sustainable farms',
                    'Hand-crafted artisan pastries made daily',
                    'Creating memorable experiences for every guest',
                    'Supporting local community initiatives'
                  ].map((point, i) => (
                    <li key={i} className="flex items-start">
                      <svg className="w-6 h-6 text-[#c89968] mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <img 
                  src={pic2} 
                  alt="Upperroom Mission" 
                  className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          )}

          {activeTab === "timeline" && (
            <div className="animate-fade-in">
              <h2 className="text-4xl font-bold text-[#c89968] mb-12 text-center">Our Journey</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {timeline.map((item, index) => (
                  <div key={index} className="relative">
                    <div className="bg-[#2a2a2a] rounded-2xl p-6 hover:bg-[#c89968] transition-all duration-300 group border border-[#c89968]/20 hover:border-[#c89968] transform hover:scale-105">
                      <div className="text-5xl font-bold text-[#c89968] group-hover:text-[#2a2a2a] mb-4">
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold text-white group-hover:text-[#2a2a2a] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-[#2a2a2a]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-24 bg-[#2a2a2a] border-y border-[#c89968]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#c89968] mb-4">
              Why Choose Upperroom
            </h2>
            <div className="flex items-center justify-center gap-4">
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
              <svg className="w-6 h-6 text-[#c89968]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="w-20 h-0.5 bg-[#c89968]"></div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group bg-[#3a3a3a] rounded-2xl p-8 hover:bg-gradient-to-br hover:from-[#c89968] hover:to-[#e8b887] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#c89968]/30 border border-[#c89968]/20"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-4 bg-[#c89968]/20 group-hover:bg-[#2a2a2a]/20 rounded-2xl transition-colors duration-500">
                    <svg
                      className="w-12 h-12 text-[#c89968] group-hover:text-[#2a2a2a]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                </div>
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold text-[#c89968] group-hover:text-[#2a2a2a]">
                    {item.stat}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-[#2a2a2a]/80">
                    {item.statLabel}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#2a2a2a] text-center">
                  {item.title}
                </h3>
                <p className="text-gray-300 group-hover:text-[#2a2a2a] text-center leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#c89968] to-[#e8b887]"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#2a2a2a] rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2a2a2a] rounded-full translate-x-48 translate-y-48"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-[#2a2a2a] mb-6">
            Experience the Upperroom Difference
          </h2>
          <p className="text-xl md:text-2xl text-[#2a2a2a]/80 mb-10">
            Visit us today and discover why we're more than just a cafe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="inline-block px-10 py-4 bg-[#2a2a2a] text-[#c89968] font-bold text-lg rounded-xl hover:bg-[#1a1a1a] transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              View Our Menu
            </Link>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-transparent text-[#2a2a2a] border-2 border-[#2a2a2a] font-bold text-lg rounded-xl hover:bg-[#2a2a2a] hover:text-[#c89968] transition-all duration-300 transform hover:scale-105"
            >
              Visit Us Today
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}