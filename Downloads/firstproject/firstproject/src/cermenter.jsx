import React, { useState } from "react";
import axios from "axios";
import styles from "./cer.module.css";

const AdminCertifications = () => {
  const [newCert, setNewCert] = useState({
    title: "",
    issuedBy: "",
    issuedDate: "",
    image: null,
  });

  const handleAddCertification = async () => {
    if (!newCert.title || !newCert.issuedBy || !newCert.issuedDate || !newCert.image) {
      alert("Please fill all fields and upload an image.");
      return;
    }

    const formData = new FormData();
    formData.append("title", newCert.title);
    formData.append("issuedBy", newCert.issuedBy);
    formData.append("issuedDate", newCert.issuedDate);
    formData.append("image", newCert.image);

    try {
      await axios.post("http://localhost:5000/api/certifications", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("Certificate issued successfully!");
      setNewCert({ title: "", issuedBy: "", issuedDate: "", image: null });
    } catch (err) {
      console.error("Error uploading certification:", err);
    }
  };

  return (
    <div className={styles.adminContainer}>
      <h2>🎓 Issue Certification</h2>
      <div className={styles.form}>
        <input
          type="text"
          placeholder="Certificate Title"
          value={newCert.title}
          onChange={(e) => setNewCert({ ...newCert, title: e.target.value })}
          className={styles.input}
        />
        <input
          type="text"
          placeholder="Issued By"
          value={newCert.issuedBy}
          onChange={(e) => setNewCert({ ...newCert, issuedBy: e.target.value })}
          className={styles.input}
        />
        <input
          type="date"
          value={newCert.issuedDate}
          onChange={(e) => setNewCert({ ...newCert, issuedDate: e.target.value })}
          className={styles.input}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setNewCert({ ...newCert, image: e.target.files[0] })}
          className={styles.input}
        />
        <button onClick={handleAddCertification} className={styles.addButton}>
          Issue Certificate
        </button>
      </div>
    </div>
  );
};

export default AdminCertifications;
