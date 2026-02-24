import React from 'react'

const Fotterco = () => {
  return (
    <footer className="bg-black text-white py-10 px-16 mt-10 h-full">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h1 className="text-2xl font-bold mb-3">Paid Book</h1>
          <p className="text-gray-400">
            Best online Books Platform.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2">
            <li className="cursor-pointer hover:text-gray-300">Home</li>
            <li className="cursor-pointer hover:text-gray-300">Course</li>
            <li className="cursor-pointer hover:text-gray-300">About</li>
            <li className="cursor-pointer hover:text-gray-300">Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Categories</h2>
          <ul className="space-y-2">
            <li className="hover:text-gray-300">Programming</li>
            <li className="hover:text-gray-300">Data Science</li>
            <li className="hover:text-gray-300">Fiction</li>
            <li className="hover:text-gray-300">Self Help</li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Follow Us</h2>
          <div className="flex space-x-4 text-xl">
            <span className="hover:text-blue-500 cursor-pointer">🌐</span>
            <span className="hover:text-blue-400 cursor-pointer">🐦</span>
            <span className="hover:text-pink-500 cursor-pointer">📸</span>
            <span className="hover:text-red-600 cursor-pointer">▶️</span>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400">
        © 2026 BookStore | All Rights Reserved
      </div>
    </footer>
  )
}

export default Fotterco