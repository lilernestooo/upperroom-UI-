import React from "react";
import heroImage from "../assets/images/pic2.jpg";
import ContactForm from "../components/forms/ContactForms";;

export default function Contact() {
  const contactInfo = [
    {
      icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z",
      title: "Visit Us",
      details: ["123 Cafe Street", "Your City, Philippines", "Rooftop Level"],
      color: "text-[#c89968]"
    },
    {
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
      title: "Call Us",
      details: ["+63 (123) 456-7890", "+63 (987) 654-3210", "Mon-Sun: 8AM - 10PM"],
      color: "text-[#c89968]"
    },
    {
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      title: "Email Us",
      details: ["info@upperroom.cafe", "reservations@upperroom.cafe", "We reply within 24hrs"],
      color: "text-[#c89968]"
    },
    {
      icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
      title: "Opening Hours",
      details: ["Monday - Friday: 8AM - 10PM", "Saturday - Sunday: 8AM - 11PM", "Holidays: 9AM - 9PM"],
      color: "text-[#c89968]"
    }
  ];

  const socialLinks = [
    { name: "Facebook", icon: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z", url: "#" },
    { name: "Instagram", icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z", url: "#" },
    { name: "Twitter", icon: "M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z", url: "#" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-white font-serif">

      {/* Hero Section */}
      <section 
        className="relative h-[500px] flex items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80"></div>
        <div className="relative z-10 max-w-4xl px-4">
          <span className="text-[#c89968] uppercase tracking-[0.5em] text-sm mb-6 block font-semibold">
            Get In Touch
          </span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#c89968] drop-shadow-2xl">
            Contact Us
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-20 h-0.5 bg-[#c89968]"></div>
            <svg className="w-8 h-8 text-[#c89968]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <div className="w-20 h-0.5 bg-[#c89968]"></div>
          </div>
          <p className="text-white text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto drop-shadow-lg">
            We'd love to hear from you. Reach out for reservations, inquiries, or just to say hello!
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="group bg-[#3a3a3a] rounded-2xl p-6 hover:bg-gradient-to-br hover:from-[#c89968] hover:to-[#e8b887] transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border border-[#c89968]/20"
            >
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-[#c89968]/20 group-hover:bg-[#2a2a2a]/20 rounded-2xl transition-colors duration-500">
                  <svg
                    className={`w-8 h-8 ${info.color} group-hover:text-[#2a2a2a]`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={info.icon} />
                  </svg>
                </div>
              </div>
              <h3 className="text-xl font-bold text-[#c89968] group-hover:text-[#2a2a2a] mb-3 text-center">
                {info.title}
              </h3>
              <div className="space-y-1 text-center">
                {info.details.map((detail, i) => (
                  <p key={i} className="text-gray-300 group-hover:text-[#2a2a2a] text-sm">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <ContactForm />

          {/* Map & Social Links */}
          <div className="space-y-8">
            {/* Map */}
            <div className="bg-[#3a3a3a] rounded-2xl p-4 border border-[#c89968]/20 h-[400px] overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3861.3168555046687!2d121.0437!3d14.5995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTTCsDM1JzU4LjIiTiAxMjHCsDAyJzM3LjMiRQ!5e0!3m2!1sen!2sph!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Upperroom Cafe Location"
              ></iframe>
            </div>

            {/* Social Media */}
            <div className="bg-[#3a3a3a] rounded-2xl p-8 border border-[#c89968]/20">
              <h3 className="text-2xl font-bold text-[#c89968] mb-6 text-center">Follow Us</h3>
              <div className="flex justify-center gap-6">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="w-14 h-14 rounded-full bg-[#c89968]/20 hover:bg-[#c89968] flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group"
                    aria-label={social.name}
                  >
                    <svg className="w-6 h-6 text-[#c89968] group-hover:text-[#2a2a2a]" fill="currentColor" viewBox="0 0 24 24">
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
              <p className="text-center text-gray-300 mt-6 text-sm">
                Stay updated with our latest offerings and events
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
