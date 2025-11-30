import React, { useEffect, useState } from "react";
import { fetchProducts } from "./api";
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";

function App(){
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(data => setProducts(data));
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h1>Handmade Marketplace (Demo)</h1>
      <AddProduct onNew={p => setProducts(prev => [p, ...prev])} />
      <ProductList products={products} />
    </div>
  );
}

export default App;
