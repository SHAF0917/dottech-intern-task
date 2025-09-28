import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/home";
import MenClothing from "./pages/menclothing";
import WomenClothing from "./pages/womenclothing";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mens-clothing" element={<MenClothing />} />
        <Route path="/womens-clothing" element={<WomenClothing />} />
      </Routes>
    </Router>
  );
}

export default App;