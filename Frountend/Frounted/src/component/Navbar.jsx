import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

  const [alertOpen, setAlertOpen] = useState(false);

  function showContact() {
    alert("Contact no - 1444144411");
  }

  

  return (
    <nav className="bg-black text-white px-6 py-3 mt-4 shadow-md fixed top-0 right-0 left-0">
      <div className="container mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold hover:scale-200 transition duration-300 origin-left origin-top">
          <Link to="/">📖 BookStore</Link>
        </h1>

        {/* Links */}
        <ul className="flex space-x-6 text-lg">
          <li><Link to="/home" className="hover:text-yellow-300">Home</Link></li>
          <li><Link to="/course" className="hover:text-yellow-300">Course</Link></li>
          <li><Link to="/about" className="hover:text-yellow-300">About</Link></li>

          {/* Contact Button */}
          <li>
            <button 
              onClick={showContact}
              className="hover:text-yellow-300"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Login Signup */}
        <div className="space-x-3">
          <Link to="/signup">
            <button className="bg-white text-blue-600 px-4 py-1 rounded">
              Logout
            </button>
          </Link>
        </div>

       
       

      </div>
    </nav>
  );
};

export default Navbar;
