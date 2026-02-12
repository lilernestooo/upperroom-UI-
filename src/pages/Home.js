import React, { useState, useEffect } from "react";
import Button from "../components/Button";
import pic1 from "../assets/images/pic1.jpg";
import pic2 from "../assets/images/pic2.jpg";
import pic3 from "../assets/images/pic3.jpg";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [pic1, pic2, pic3];

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(timer);
  }, [images.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      {/* Hero Section with Carousel Background */}
      <div className="relative h-screen overflow-hidden">
        {/* Carousel Images */}
        <div className="absolute inset-0">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={image}
                alt={`Upperroom Cafe ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
          {/* Dark Overlay for better text contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-20 bg-[#c89968]/20 hover:bg-[#c89968]/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
          aria-label="Previous slide"
        >
          <svg
            className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-20 bg-[#c89968]/20 hover:bg-[#c89968]/40 backdrop-blur-sm p-3 rounded-full transition-all duration-300 group"
          aria-label="Next slide"
        >
          <svg
            className="w-6 h-6 text-white group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
          <div className="text-center space-y-6 animate-fade-in">
            {/* Main Heading */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold text-[#c89968] tracking-[0.2em] drop-shadow-2xl">
              UPPERROOM
            </h1>
            <p className="text-4xl md:text-6xl lg:text-7xl font-serif tracking-[0.5em] text-white drop-shadow-2xl">
              COFFEE
            </p>

            {/* Decorative Line */}
            <div className="flex items-center justify-center gap-4 py-4">
              <div className="w-16 h-0.5 bg-[#c89968]"></div>
              <svg
                className="w-6 h-6 text-[#c89968]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <div className="w-16 h-0.5 bg-[#c89968]"></div>
            </div>

           {/* Tagline */}
            <div className="flex flex-col items-center justify-center text-center space-y-2 md:space-y-3">
            <p className="text-2xl md:text-3xl text-white font-light tracking-wide drop-shadow-lg">
                Elevate Your Coffee Experience
            </p>
            <p className="text-xl md:text-2xl text-[#c89968] italic font-serif drop-shadow-lg">
                Sip. Relax. Repeat.
            </p>
            </div>


            {/* Call to Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Button to="/menu" className="shadow-2xl hover:shadow-[#c89968]/50">
                Explore Menu
              </Button>
              <Button
                to="/contact"
                className="bg-transparent border-2 border-[#c89968] hover:bg-[#c89968] hover:border-[#c89968] text-white hover:text-[#2a2a2a]"
              >
                Reserve a Table
              </Button>
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentSlide
                    ? "w-12 h-3 bg-[#c89968]"
                    : "w-3 h-3 bg-white/50 hover:bg-white/80"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg
              className="w-6 h-6 text-[#c89968]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Statistics Bar */}
      <section className="bg-[#c89968] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#2a2a2a]">
                500+
              </div>
              <p className="text-[#2a2a2a]/80 font-serif">Happy Customers</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#2a2a2a]">
                50+
              </div>
              <p className="text-[#2a2a2a]/80 font-serif">Coffee Varieties</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#2a2a2a]">
                14h
              </div>
              <p className="text-[#2a2a2a]/80 font-serif">Open Daily</p>
            </div>
            <div className="space-y-2">
              <div className="text-4xl md:text-5xl font-serif font-bold text-[#2a2a2a]">
                100%
              </div>
              <p className="text-[#2a2a2a]/80 font-serif">Premium Quality</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-[#2a2a2a] to-[#1a1a1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#c89968] mb-4">
              Why Choose Us
            </h2>
            <div className="w-24 h-1 bg-[#c89968] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group bg-[#3a3a3a] rounded-2xl p-8 hover:bg-[#c89968] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#c89968]/20">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#c89968] group-hover:bg-[#2a2a2a] rounded-full flex items-center justify-center transition-colors duration-500">
                  <svg
                    className="w-8 h-8 text-[#2a2a2a] group-hover:text-[#c89968]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#c89968] group-hover:text-[#2a2a2a] mb-4 text-center transition-colors duration-500">
                Premium Coffee
              </h3>
              <p className="text-gray-300 group-hover:text-[#2a2a2a] text-center transition-colors duration-500">
                Carefully sourced beans from the finest coffee regions, expertly
                roasted to perfection.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group bg-[#3a3a3a] rounded-2xl p-8 hover:bg-[#c89968] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#c89968]/20">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#c89968] group-hover:bg-[#2a2a2a] rounded-full flex items-center justify-center transition-colors duration-500">
                  <svg
                    className="w-8 h-8 text-[#2a2a2a] group-hover:text-[#c89968]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#c89968] group-hover:text-[#2a2a2a] mb-4 text-center transition-colors duration-500">
                Rooftop Ambiance
              </h3>
              <p className="text-gray-300 group-hover:text-[#2a2a2a] text-center transition-colors duration-500">
                Experience breathtaking views from our exclusive rooftop setting,
                perfect for any occasion.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group bg-[#3a3a3a] rounded-2xl p-8 hover:bg-[#c89968] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl hover:shadow-[#c89968]/20">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-[#c89968] group-hover:bg-[#2a2a2a] rounded-full flex items-center justify-center transition-colors duration-500">
                  <svg
                    className="w-8 h-8 text-[#2a2a2a] group-hover:text-[#c89968]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#c89968] group-hover:text-[#2a2a2a] mb-4 text-center transition-colors duration-500">
                Open Late
              </h3>
              <p className="text-gray-300 group-hover:text-[#2a2a2a] text-center transition-colors duration-500">
                From morning sunrise to evening starlight, we're here to serve
                you daily from 8AM to 10PM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#c89968] to-[#e8b887]"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-[#2a2a2a] rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#2a2a2a] rounded-full translate-x-48 translate-y-48"></div>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#2a2a2a] mb-6">
            Ready to Elevate Your Day?
          </h2>
          <p className="text-xl md:text-2xl text-[#2a2a2a]/80 mb-10">
            Visit us today and discover why Upperroom is more than just a cafe
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/menu" className="shadow-2xl hover:shadow-[#c89968]/50">
              View Our Menu
            </Button>
            <Button
              to="/about"
              className="bg-transparent text-[#2a2a2a] border-2 border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-[#c89968]"
            >
              Learn Our Story
            </Button>
          </div>
        </div>
      </section>

      {/* Add custom animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
}