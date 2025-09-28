import { Link } from "react-router-dom";
import '../App.css';
export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between">
  <Link to="/" className="text-xl font-bold text-gray-700 hover:text-blue-600 transition-colors">Modern Walk</Link>
      <div className="space-x-4">
        <Link to="/" className="text-blue-500">Home</Link>
  <Link to="/mens-clothing" className="text-blue-500">Men’s Clothing</Link>
  <Link to="/womens-clothing" className="text-pink-500">Women’s Clothing</Link>
      </div>
    </nav>
  );
}