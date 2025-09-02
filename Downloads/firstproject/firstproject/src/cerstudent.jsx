import React, { useEffect, useState } from "react";
import axios from "axios";
import styles from "./cer.module.css"; // optional CSS module

const StudentCertifications = () => {
  const [certifications, setCertifications] = useState([]);

  useEffect(() => {
    const fetchCertifications = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/certifications");
        setCertifications(res.data);
      } catch (err) {
        console.error("Error fetching certifications:", err);
      }
    };

    fetchCertifications();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>My Certifications</h2>
      <div className={styles.grid}>
        {certifications.map((cert) => (
          <div key={cert._id} className={styles.card}>
            <img
              src={`http://localhost:5000${cert.image}`}
              alt={cert.title}
              className={styles.image}
            />
            <h3>{cert.title}</h3>
            <p>Issued by: {cert.issuedBy}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentCertifications;
