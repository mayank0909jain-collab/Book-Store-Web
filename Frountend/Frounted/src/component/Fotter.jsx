import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-10 px-16 mt-10  ">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold mb-3">🔥 BookStore</h1>
          <p className="text-gray-400">
            Learn something new everyday with the best books and resources.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Course</li>
            <li className="hover:text-white cursor-pointer">About</li>
            <li className="hover:text-white cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Categories</h2>
          <ul className="space-y-2 text-gray-400">
            <li>Programming</li>
            <li>Data Science</li>
            <li>Fiction</li>
            <li>Self Help</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Follow Us</h2>
          <div className="flex flex-col space-x-4 text-xl">
            <span className="hover:text-blue-500 cursor-pointer">🌐@bookstore.tiwwiter </span> 
            <span className="hover:text-blue-400 cursor-pointer">🐦@bookstorein chidiya </span>
            <span className="hover:text-pink-500 cursor-pointer">📸 @bookstore.insta </span>
            <span className="hover:text-red-600 cursor-pointer">▶️ @bookstore.facebook </span>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
        © 2026 BookStore | All Rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
