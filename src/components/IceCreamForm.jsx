import React, { useState, useEffect } from "react";

export default function IceCreamForm({ onSubmit, initialData, onCancel }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (initialData) {
      setName(initialData.nimi);
      setPrice(initialData.hinta);
      setImageFile(null);
    } else {
      setName("");
      setPrice("");
      setImageFile(null);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !price || (!imageFile && !initialData)) {
      alert("Please fill all fields!");
      return;
    }

    setLoading(true);
    let uploadedImageName = initialData?.kuva || "";

    // Upload image if a new file was selected
    if (imageFile) {
      try {
        const uploadRes = await fetch(
          "http://localhost:3001/rest/jäätelöt/kuvat",
          {
            method: "POST",
            headers: {
              "Datapalvelin-Tiedosto-Nimi": `${Date.now()}-${imageFile.name}`, // prepend id/timestamp
              "Content-Type": imageFile.type,
            },
            body: imageFile,
          }
        );

        uploadedImageName = await uploadRes.text(); // server returns the filename
      } catch (err) {
        console.error("Image upload failed:", err);
        alert("Failed to upload image");
        setLoading(false);
        return;
      }
    }

    const product = {
      id: initialData ? initialData.id : Date.now(),
      nimi: name,
      hinta: Number(price),
      kuva: uploadedImageName,
    };

    onSubmit(product);

    // Clear form
    setName("");
    setPrice("");
    setImageFile(null);
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
      <div style={{ marginBottom: "0.5rem" }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={{ marginRight: "0.5rem" }}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files[0])}
        />
      </div>

      <div>
        <button type="submit" disabled={loading}>
          {loading
            ? "Uploading..."
            : initialData
            ? "Update Product"
            : "Add Product"}
        </button>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            style={{ marginLeft: "0.5rem" }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
