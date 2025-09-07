import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-10">
      <p>© {new Date().getFullYear()} Cinema Manager. All rights reserved.</p>
      <p className="text-sm">Built with ❤️ using React & FastAPI</p>
    </footer>
  );
}
