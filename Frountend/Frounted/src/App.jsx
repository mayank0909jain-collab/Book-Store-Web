


import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from './home/Home';
import Course from "./component/Course";
import Coursese from "./couserf/Coursese";
import Login from "./component/Login";
import Singup from "./component/Singup";
import Book from "./component/Book";
import About from "./component/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to='/login'/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/course" element={<Coursese />} />
        <Route path="/home" element={<Home />} />
        
        <Route path="/signup" element={<Singup />} />
        <Route path="/book" element={<Book />} />
        <Route path="/About" element={<About />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

