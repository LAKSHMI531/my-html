import React from "react";
import styles from "./s.module.css";
const MyTeams = () => {
  return (
    <div className={styles.content}>
      <h2>My Teams</h2>
      <ul>
        <li>Cricket - Captain</li>
        <li>Football - Player</li>
      </ul>
    </div>
  );
};

export default MyTeams;
