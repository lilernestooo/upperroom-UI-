import React, { useState } from "react";

// Sample barista images
const baristas = [
  {
    id: 1,
    name: "Alex",
    role: "Head Barista",
    image: "https://images.unsplash.com/photo-1606788075761-0f987d4b2b2b?crop=entropy&cs=tinysrgb&fit=max&h=200&w=200",
    bio: "Hi! I love crafting unique coffee experiences for every guest. Ask me anything about our menu!"
  },
  {
    id: 2,
    name: "Sam",
    role: "Latte Artist",
    image: "https://images.unsplash.com/photo-1617196031934-1b02d6f04737?crop=entropy&cs=tinysrgb&fit=max&h=200&w=200",
    bio: "Hello there! I can make your latte dreams come true ☕. Let’s find your perfect drink!"
  },
  {
    id: 3,
    name: "Jamie",
    role: "Pastry Specialist",
    image: "https://images.unsplash.com/photo-1603046891257-3c5d7e10a8f7?crop=entropy&cs=tinysrgb&fit=max&h=200&w=200",
    bio: "Hi, I handle our pastries and sweet treats. I can suggest the perfect pairing with your coffee!"
  },
];

export default function Barista() {
  const [selectedBarista, setSelectedBarista] = useState(baristas[0]);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");

  const handleSend = () => {
    if (!inputMessage.trim()) return;

    // Add customer's message
    setMessages([...messages, { sender: "customer", text: inputMessage }]);

    // Add barista's response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "barista",
          text: `Hi! ${selectedBarista.name} suggests trying our signature Cappuccino or Blueberry Muffin today!`
        }
      ]);
    }, 1000);

    setInputMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] via-[#2a2a2a] to-[#1a1a1a] text-[#c89968] relative">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#c89968] to-[#e8b887] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#2a2a2a] mb-4 animate-fade-in-down">
            Meet Our Baristas
          </h1>
          <p className="text-xl md:text-2xl text-[#2a2a2a]/80 font-serif max-w-2xl mx-auto animate-fade-in-up">
            Click on a barista to chat and get your perfect coffee recommendation!
          </p>
        </div>
      </div>

      {/* Barista Selection Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8">
        {baristas.map((barista) => (
          <div
            key={barista.id}
            className={`cursor-pointer bg-[#3a3a3a]/90 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center text-center transition-transform transform hover:scale-105 hover:shadow-2xl`}
            onClick={() => {
              setSelectedBarista(barista);
              setMessages([{ sender: "barista", text: barista.bio }]);
            }}
          >
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-[#c89968] mb-4 animate-bounce-slow">
              <img
                src={barista.image}
                alt={barista.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-1">{barista.name}</h3>
            <p className="text-[#c89968]/80 mb-2">{barista.role}</p>

            {/* Chat Icon Button */}
            <button
              onClick={() => setChatOpen(true)}
              className="mt-2 w-12 h-12 flex items-center justify-center bg-[#c89968] rounded-full text-[#2a2a2a] text-2xl hover:bg-[#e8b887] transition-all duration-300 shadow-lg"
              title={`Chat with ${barista.name}`}
            >
              💬
            </button>
          </div>
        ))}
      </div>

      {/* Floating Chat Icon */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-[#c89968] hover:bg-[#e8b887] text-[#2a2a2a] flex items-center justify-center shadow-2xl animate-bounce transition-all duration-300 z-50 text-3xl"
        >
          💬
        </button>
      )}

      {/* Chat Modal */}
      {chatOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-end z-50">
          <div className="w-full max-w-md bg-[#2a2a2a]/95 backdrop-blur-sm rounded-t-3xl shadow-2xl p-6 flex flex-col animate-slide-up">
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-serif font-bold text-[#c89968]">
                Chat with {selectedBarista.name}
              </h2>
              <button
                onClick={() => setChatOpen(false)}
                className="text-[#c89968] hover:text-[#e8b887] font-bold"
              >
                ✖
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto h-64 space-y-3 mb-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-xl max-w-xs break-words shadow ${
                    msg.sender === "barista"
                      ? "bg-[#c89968]/20 text-[#2a2a2a]"
                      : "bg-[#2a2a2a]/80 text-[#c89968] self-end"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl bg-[#3a3a3a]/80 border border-[#c89968]/30 focus:border-[#c89968] focus:outline-none placeholder-[#c89968]/50 font-serif transition-all duration-300"
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button
                onClick={handleSend}
                className="px-6 py-3 bg-gradient-to-r from-[#c89968] to-[#e8b887] text-[#2a2a2a] font-serif font-bold rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-[#c89968] to-[#e8b887] py-16 mt-12 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2a2a2a] mb-4">
          Have a Custom Drink in Mind?
        </h2>
        <p className="text-lg text-[#2a2a2a]/80 mb-8">
          Our baristas are ready to make your coffee dreams come true!
        </p>
        <a
          href="/menu"
          className="px-8 py-4 bg-[#2a2a2a] text-[#c89968] font-serif font-bold text-lg rounded-xl hover:bg-[#1a1a1a] transition-all duration-300 transform hover:scale-105 shadow-xl"
        >
          See Our Menu
        </a>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes fade-in-down {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in-down { animation: fade-in-down 0.8s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
        .animate-bounce-slow { animation: bounce-slow 2s infinite; }
        .animate-slide-up { animation: slide-up 0.5s ease-out forwards; }
      `}</style>
    </div>
  );
}
