import React, { useState, useEffect } from "react";
import ProductList from "./ProductList";

export default function App() {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProduct(data.products);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <div className="app">
      <h1>Product Listing-2500032702</h1>
      {product.length === 0 ? (
        <p>No Products available</p>
      ) : (
        <ProductList products={product} />
      )}
    </div>
  );
}
