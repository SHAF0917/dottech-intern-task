import { useEffect, useState } from "react";
import ProductCard from "../components/Productcard";
import '../App.css';
export default function WomenClothing() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products/category/women's clothing")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Women’s Clothing</h2>
      <div className="grid grid-cols-4 gap-6" style={{minHeight: '420px'}}>
        {[...Array(8)].map((_, i) => (
          products[i] ? <ProductCard key={products[i].id} product={products[i]} /> : <div key={i} />
        ))}
      </div>
    </div>
  );
}