import React, { useState } from "react";
import { createProduct } from "../api";

export default function AddProduct({ onNew }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [images, setImages] = useState(null);

  // For demo, store a token in localStorage after manual login
  const token = localStorage.getItem("token");

  const submit = async (e) => {
    e.preventDefault();
    if (!token) return alert("For demo: set token in localStorage after login");

    const fd = new FormData();
    fd.append("title", title);
    fd.append("description", desc);
    fd.append("price", Number(price));
    if (images) {
      Array.from(images).forEach(f => fd.append("images", f));
    }

    const created = await createProduct(fd, token);
    if (created._id) {
      onNew(created);
      setTitle(""); setDesc(""); setPrice(""); setImages(null);
      alert("Product created");
    } else {
      alert(created.msg || "Error");
    }
  };

  return (
    <form onSubmit={submit} style={{ marginBottom: 20, padding: 12, border: "1px solid #eee", borderRadius: 8 }}>
      <h3>Add Product (demo)</h3>
      <input required placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
      <textarea placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} /><br/>
      <input required placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} /><br/>
      <input type="file" multiple accept="image/*" onChange={e=>setImages(e.target.files)} /><br/>
      <button type="submit" style={{ marginTop: 8 }}>Create</button>
    </form>
  );
}
