import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/header";
import Footer from "../components/footer";

export default function HomePage() {
  const cards = [
    { 
      title: "Movies", 
      desc: "Add and manage movies in your database", 
      link: "/movies", 
      icon: "🎬",
      color: "bg-gradient-to-r from-red-500 to-pink-500",
      hoverColor: "hover:from-red-600 hover:to-pink-600"
    },
    { 
      title: "Theaters", 
      desc: "Manage theater locations and details", 
      link: "/theaters", 
      icon: "🏛️",
      color: "bg-gradient-to-r from-green-500 to-teal-500",
      hoverColor: "hover:from-green-600 hover:to-teal-600"
    },
    { 
      title: "Halls", 
      desc: "Define hall layouts and seating arrangements", 
      link: "/halls", 
      icon: "📽️",
      color: "bg-gradient-to-r from-blue-500 to-indigo-500",
      hoverColor: "hover:from-blue-600 hover:to-indigo-600"
    },
    { 
      title: "Shows", 
      desc: "Schedule movie showtimes and manage screenings", 
      link: "/shows", 
      icon: "🎭",
      color: "bg-gradient-to-r from-purple-500 to-blue-500",
      hoverColor: "hover:from-purple-600 hover:to-blue-600"
    },
    { 
      title: "Bookings", 
      desc: "Handle ticket reservations and customer bookings", 
      link: "/bookings", 
      icon: "🎫",
      color: "bg-gradient-to-r from-yellow-500 to-orange-500",
      hoverColor: "hover:from-yellow-600 hover:to-orange-600"
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-16 md:py-24">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Cinema Management System</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
            Streamline your theater operations with our comprehensive management solution
          </p>
          <div className="flex justify-center space-x-4">
            <Link 
              to="/movies" 
              className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold rounded-lg transition duration-300"
            >
              Get Started
            </Link>
            <Link 
              to="/about" 
              className="px-6 py-3 border-2 border-white hover:bg-white hover:text-blue-900 font-semibold rounded-lg transition duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Dashboard Section */}
      <main className="flex-1 container mx-auto px-6 py-12 md:py-16">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Management Dashboard</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Quickly access all the tools you need to manage your cinema operations efficiently
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className={`${card.color} ${card.hoverColor} text-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group`}
            >
              <div className="p-6 md:p-8 flex flex-col h-full">
                <div className="mb-4 text-4xl transform group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-2">{card.title}</h3>
                <p className="mb-4 opacity-90 flex-grow">{card.desc}</p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm font-medium">Manage →</span>
                  <div className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Stats Section */}
      <section className="bg-gray-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-yellow-400">50+</div>
              <div className="text-xl">Movies Managed</div>
            </div>
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-yellow-400">12</div>
              <div className="text-xl">Theater Locations</div>
            </div>
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2 text-yellow-400">10K+</div>
              <div className="text-xl">Tickets Booked</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}