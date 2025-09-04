import React from "react";

export default function IceCreamItem({ product, onEdit, onDelete }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "1rem", padding: "1rem" }}>
      <p>Name: {product.nimi} | Price: {product.hinta}</p>
      <img src={`/${product.kuva}`} alt={product.nimi} width={100} />
      <div>
        <button onClick={() => onEdit(product)}>Edit</button>
        <button onClick={() => onDelete(product)}>Delete</button>
      </div>
    </div>
  );
}
