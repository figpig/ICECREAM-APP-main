import { useState } from "react";

function IceCreamApp() {
  // <-- Add your useState hooks here
  const [iceCreams, setIceCreams] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [editableId, setEditableId] = useState(null);

  return (
    <div>
      <h1>Ice Cream App</h1>
      {/* Form and list will go here */}
    </div>
  );
}

export default IceCreamApp;
