import React, { useState, useEffect } from "react";
import IceCreamForm from "./components/IceCreamForm";
import IceCreamList from "./components/IceCreamList";

export default function App() {
  const [iceCreams, setIceCreams] = useState([]); // products from server
  const [editingProduct, setEditingProduct] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch products from server on mount
  useEffect(() => {
    fetch("http://localhost:3001/jäätelöt") // replace with your API endpoint
      .then((res) => res.json())
      .then((data) => setIceCreams(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  // Add a new product
  const handleAdd = (product) => setIceCreams([...iceCreams, product]);

  // Update an existing product
  const handleUpdate = (updated) => {
    setIceCreams(iceCreams.map((p) => (p.id === updated.id ? updated : p)));
    setEditingProduct(null);
  };

  // Delete a product
  const handleDelete = (product) =>
    setIceCreams(iceCreams.filter((p) => p.id !== product.id));

  // Filter products by search input
  const filteredProducts = iceCreams.filter(
    (p) =>
      p.id.toString().includes(search) ||
      p.nimi.toLowerCase().includes(search.toLowerCase()) ||
      p.hinta.toString().includes(search)
  );

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Ice Cream Products</h1>

      <input
        type="text"
        placeholder="Search by id, name, price..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "1rem", padding: "0.5rem", width: "200px" }}
      />

      <IceCreamForm
        onSubmit={editingProduct ? handleUpdate : handleAdd}
        initialData={editingProduct}
        onCancel={() => setEditingProduct(null)}
      />

      <IceCreamList
        products={filteredProducts}
        onEdit={setEditingProduct}
        onDelete={handleDelete}
      />

      <h2>All Products from Server</h2>
      <ul>
        {iceCreams.map((p) => (
          <li key={p.id} style={{ margin: "1rem 0" }}>
            <strong>{p.nimi}</strong> - ${p.hinta} <br />
            <img
              src={`http://localhost:3001/jäätelöt/kuvat?nimi=${p.kuva}`}
              alt={p.nimi}
              width="100"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
