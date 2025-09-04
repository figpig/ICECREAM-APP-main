import React from "react";
import IceCreamItem from "./IceCreamItem";

export default function IceCreamList({ products, onEdit, onDelete }) {
  return (
    <div>
      {products.map((p) => (
        <IceCreamItem key={p.id} product={p} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
