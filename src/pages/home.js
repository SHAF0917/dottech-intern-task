import { useEffect, useState } from "react";
import ProductCard from "../components/Productcard";
import { Link } from "react-router-dom";
import '../App.css';
export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=8")
      .then(res => res.json())
      .then(data => {
        // Sort products from latest to oldest by id (assuming higher id is newer)
        const sorted = [...data].sort((a, b) => b.id - a.id);
        setProducts(sorted);
      });
  }, []);

  return (
    <div className="p-6">
  {/* Flash Sale Section */}
  <h2 className="text-xl font-bold mb-4">Flash Sale</h2>
  <div className="grid grid-cols-4 gap-6">
        {products.slice(0, 4).map(p => (
          <ProductCard key={p.id} product={p} small />
        ))}
      </div>

      {/* Categories */}
    <center>  <h2 className="text-xl font-bold mt-8 mb-4">Categories</h2></center>
      <div className="flex gap-6">
       <center> <Link to="/mens-clothing" className="category-card bg-teal-400 text-white font-semibold">
          Men’s Clothing
        </Link>
        <Link to="/womens-clothing" className="category-card bg-pink-400 text-white font-semibold">
          Women’s Clothing
        </Link></center>
      </div>
    </div>
  );
}