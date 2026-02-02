import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../Home/Home";
import About from "../About/About";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import NotFound from "../NotFound/NotFound";
import PokemonContext from "../../context/PokemonContext";
import PokemonDetails from "../PokemonDetails/PokemonDetails";
// Programatic Navigation
// Dynamic Routes + Url Params
function App() {
  return (
    <BrowserRouter>
      <PokemonContext>
        <Navbar />
        <main className="content">
          <Routes>
            {/* 
          Path:  "/" typically refers to the landing page 
          It's the url without anything after the ".com"
          "/" -> tripleten.com
          "/"  -> amazon.com
          "/" -> localhost:3000 
        */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/details/:name" element={<PokemonDetails />} />
            {/* 
            At the end of the routes we can declare the 404 page
          */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </PokemonContext>
    </BrowserRouter>
  );
}

export default App;
