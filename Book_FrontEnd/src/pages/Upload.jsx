import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDocuments } from "../context/DocumentContext";
import api from "../lib/axios";
import "./Upload.css";

const Upload = () => {
  const navigate = useNavigate();
  const { addDocument } = useDocuments();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !author || !description || !file) {
      alert("Please fill all fields and choose a file before submitting!");
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    if (!currentUser?.id) {
      alert("Please login before uploading.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("author", author);
      formData.append("description", description);
      formData.append("uploaderId", currentUser.id);
      formData.append("file", file);

      const { data } = await api.post("/api/documents/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      addDocument(data);
      alert(`"${title}" uploaded successfully ✅`);

      setTitle("");
      setAuthor("");
      setDescription("");
      setFile(null);

      navigate("/");
    } catch (err) {
      alert(err?.response?.data || "Upload failed");
    }
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">Upload a Document</h2>
      <form onSubmit={handleSubmit} className="upload-form">
        <label className="upload-label">
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter document title..."
            className="upload-input"
          />
        </label>

        <label className="upload-label">
          Author
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Enter author name..."
            className="upload-input"
          />
        </label>

        <label className="upload-label">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the document..."
            className="upload-input"
          />
        </label>

        <label className="upload-label">
          Choose File
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            className="upload-file"
            accept=".pdf,.doc,.docx,.txt,.ppt,.pptx"
          />
        </label>

        <button type="submit" className="upload-btn">
          Upload Document
        </button>
      </form>
    </div>
  );
};

export default Upload;