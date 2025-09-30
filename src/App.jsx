// App.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar"; 
import Footer from "./components/Footer"; // Assure-toi que le chemin est correct
import HomePage from "./pages/HomePage";
import MarriageGalleryPage from "./pages/MarriageGalleryPage";

function App() {
  return (
    <BrowserRouter>
      {/* La navbar est ici pour s'afficher sur toutes les pages */}
      <Navbar /> 
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/marriage-gallery" element={<MarriageGalleryPage />} />
      </Routes>
      
      {/* Le footer est ici pour s'afficher sur toutes les pages */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;