import React from "react";
import styles from "./s.module.css";
const Topbar = () => {
  return (
    <div className={styles.topbar}>
      <input type="text" placeholder="Search..." className={styles.search} />
    </div>
  );
};

export default Topbar;
