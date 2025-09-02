// MentorAddSport.jsx
import React, { useState } from "react";
import axios from "axios";
import styles from "./s.module.css";

const MentorAddSport = () => {
  const [name, setName] = useState('');
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/sports", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Sport added successfully!");
      setName('');
      setImage(null);
    } catch (error) {
      console.error("Error adding sport:", error);
      alert("Failed to add sport.");
    }
  };

  return (
    <div className={styles.box}>
      <h2 className={styles.heading}>Add New Sport</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Sport Name</label>
          <input
            type="text"
            placeholder="e.g. Football"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Sport Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className={styles.fileInput}
            required
          />
        </div>

        <button type="submit" className={styles.button}>Add Sport</button>
      </form>
    </div>
  );
};

export default MentorAddSport;// MentorAddSport.jsx

      