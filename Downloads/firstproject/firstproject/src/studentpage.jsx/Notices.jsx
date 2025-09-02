import React from "react";
import styles from "./s.module.css";

const Notices = () => {
  const notices = [
    "Cricket finals on June 15th",
    "Badminton entries closing soon",
    "Football practice at 5 PM daily"
  ];

  return (
    <div className={styles.content}>
      <h2>Notices</h2>
      <ul>
        {notices.map((notice, index) => (
          <li key={index}>{notice}</li>
        ))}
      </ul>
    </div>
  );
};

export default Notices;
