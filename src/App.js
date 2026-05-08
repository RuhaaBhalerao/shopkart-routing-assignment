import React from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import { BrowserRouter } from "react-router-dom";
// TODO: Import About
// TODO: Import Contact
// TODO: Import React Router
import About from "./pages/About";
import Contact from "./pages/Contact";
import { ReactRouter } from "react-router-dom";
import {Routes} from "react-router-dom";
import {Route} from "react-router-dom";

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
      
      
      {/* TODO: Implement Routing Here */}
      
      <Routes>
<Route path="/" element={<Home/>} />
<Route path="/about" element={<About/>}/>
<Route path="/contact" element={<Contact/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
