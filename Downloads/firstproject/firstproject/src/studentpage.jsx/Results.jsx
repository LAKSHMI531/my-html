import React from "react";
import styles from "./s.module.css";
const Results = () => {
  return (
    <div className={styles.content}>
      <h2>Match Results</h2>
      <ul>
        <li>Cricket: Team A won against Team B</li>
        <li>Football: Team C won against Team D</li>
      </ul>
    </div>
  );
};

export default Results;
