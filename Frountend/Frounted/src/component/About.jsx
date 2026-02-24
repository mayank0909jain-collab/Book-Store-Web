import React from "react";

const About = () => {
  return (
    <div className="min-h-screen w-full bg-black text-white flex flex-col items-center px-10 py-20">

      {/* Heading Section */}
      <h1 className="text-5xl font-extrabold mb-6 text-green-400">About Us</h1>
      <p className="text-gray-400 text-center max-w-2xl mb-12">
        We are a modern tech company focused on Providing Books For Reading Parpose , Also for seeling..
      </p>

      {/* Image + Content Section */}
      <div className="flex flex-col md:flex-row items-center gap-10 max-w-6xl">

        {/* Image */}
        <img
          src="https://i.pinimg.com/736x/23/ac/9b/23ac9b000c96fb423052e0c5b07b9aa9.jpg"
          alt="Company"
          className="w-[350px] h-[350px] object-cover rounded-2xl shadow-lg border-2 border-green-500"
        />

        {/* Company Info */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-green-300">Who We Are</h2>
          <p className="text-gray-300 leading-relaxed">
            We are a passionate team dedicated to selling books for learning and knowledge. 
            We provide books for students, readers, and resellers who want quality educational 
            and knowledge-based content.
          </p>

          <h2 className="text-3xl font-bold text-green-300">Our Dream</h2>
          <p className="text-gray-300 leading-relaxed">
            Our dream is to become the biggest book selling company in the world and make 
            learning accessible to everyone. We believe books can change lives and help 
            people achieve their goals.
          </p>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mt-16 text-center">
        <div className="bg-white/10 p-6 rounded-xl shadow-md hover:scale-105 transition">
          <h3 className="text-3xl font-bold text-green-400">50+</h3>
          <p className="text-gray-400">Books</p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl shadow-md hover:scale-105 transition">
          <h3 className="text-3xl font-bold text-green-400">600+</h3>
          <p className="text-gray-400">Clients</p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl shadow-md hover:scale-105 transition">
          <h3 className="text-3xl font-bold text-green-400">10+</h3>
          <p className="text-gray-400">Shop Kepper</p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl shadow-md hover:scale-105 transition">
          <h3 className="text-3xl font-bold text-green-400">4.5+</h3>
          <p className="text-gray-400">Rating</p>
        </div>
      </div>

      {/* Services Section */}
      <div className="mt-20 text-center max-w-5xl">
        <h2 className="text-4xl font-bold text-green-400 mb-6">What We Do</h2>
        <p className="text-gray-400 mb-10">
          We provide complete digital Book For Learning .
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/10 p-6 rounded-xl hover:bg-green-600 transition">
            <h3 className="text-xl font-bold">Alll Books</h3>
            <p className="text-gray-300 text-sm mt-2">
              We Have those Books also which are curretly now avilab.. in Market
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-xl hover:bg-green-600 transition">
            <h3 className="text-xl font-bold">provied Free books</h3>
            <p className="text-gray-300 text-sm mt-2">
              provied free book for reading
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-xl hover:bg-green-600 transition">
            <h3 className="text-xl font-bold">Paid Novels</h3>
            <p className="text-gray-300 text-sm mt-2">
              Paid Novel at very Lowest Price
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-20 text-gray-500 text-sm">
        © 2026 bookstore. All rights reserved.
      </p>

    </div>
  );
};

export default About;