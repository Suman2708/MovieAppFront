import React from "react";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center py-16 shadow-lg">
      <h2 className="text-4xl font-bold mb-4">🎬 Welcome to Cinema Manager</h2>
      <p className="text-lg max-w-2xl mx-auto">
        Manage movies, theaters, halls, shows, and bookings seamlessly.  
        Your one-stop dashboard for cinema management.
      </p>
    </header>
  );
}

