import React, { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      // Reset form after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "General Inquiry",
          message: ""
        });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="bg-[#3a3a3a] rounded-2xl p-8 md:p-10 border border-[#c89968]/20 shadow-2xl">
      <div className="mb-8">
        <h3 className="text-3xl md:text-4xl font-serif font-bold text-[#c89968] mb-3">
          Send Us a Message
        </h3>
        <p className="text-gray-300">
          Have questions or want to make a reservation? We'd love to hear from you!
        </p>
      </div>

      {submitted ? (
        <div className="text-center py-12 animate-fade-in">
          <div className="w-20 h-20 bg-[#c89968] rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#2a2a2a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h4 className="text-2xl font-bold text-[#c89968] mb-2">Message Sent!</h4>
          <p className="text-gray-300">We'll get back to you as soon as possible.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name & Email */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[#c89968] font-semibold mb-2">Your Name *</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#c89968]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full pl-12 pr-4 py-4 bg-[#2a2a2a] text-white border-2 border-[#c89968]/30 rounded-xl focus:border-[#c89968] focus:outline-none transition-all duration-300 font-serif"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#c89968] font-semibold mb-2">Email Address *</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#c89968]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full pl-12 pr-4 py-4 bg-[#2a2a2a] text-white border-2 border-[#c89968]/30 rounded-xl focus:border-[#c89968] focus:outline-none transition-all duration-300 font-serif"
                />
              </div>
            </div>
          </div>

          {/* Phone & Subject */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[#c89968] font-semibold mb-2">Phone Number</label>
              <div className="relative">
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#c89968]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+63 123 456 7890"
                  className="w-full pl-12 pr-4 py-4 bg-[#2a2a2a] text-white border-2 border-[#c89968]/30 rounded-xl focus:border-[#c89968] focus:outline-none transition-all duration-300 font-serif"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#c89968] font-semibold mb-2">Subject *</label>
              <div className="relative">
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 bg-[#2a2a2a] text-white border-2 border-[#c89968]/30 rounded-xl focus:border-[#c89968] focus:outline-none transition-all duration-300 font-serif appearance-none cursor-pointer"
                >
                  <option>General Inquiry</option>
                  <option>Reservation</option>
                  <option>Catering</option>
                  <option>Feedback</option>
                  <option>Other</option>
                </select>
                <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#c89968]/50 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-[#c89968] font-semibold mb-2">Your Message *</label>
            <div className="relative">
              <svg className="absolute left-4 top-4 w-5 h-5 text-[#c89968]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
              </svg>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="6"
                placeholder="Tell us how we can help you..."
                className="w-full pl-12 pr-4 py-4 bg-[#2a2a2a] text-white border-2 border-[#c89968]/30 rounded-xl focus:border-[#c89968] focus:outline-none transition-all duration-300 font-serif resize-none"
              ></textarea>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`group relative w-full px-8 py-4 bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] font-serif font-bold text-lg rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl overflow-hidden ${
              isSubmitting ? "opacity-75 cursor-not-allowed" : ""
            }`}
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </span>
          </button>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
        </form>
      )}
    </div>
  );
}
