import React from "react";
import styles from "./galery.module.css";

const images = [
 "public/atleticks2.jpg",
  "public/badminton3.jpg",
  "public/basket2.jpg",
  "public/football2.jpg",
  "public/kabaddi2.jpg",
  "public/vollyball2.jpg",
  "public/cricket2.jpg",
];

const FixedGridGallery = () => {
  return (
    <div className={styles.container}>
      {images.map((src, i) => (
        <div key={i} className={`${styles.item} ${styles[`box${i + 1}`]}`}>
          <img src={src} alt={`img-${i}`} />
        </div>
      ))}
    </div>
  );
};

export default FixedGridGallery;
// "public/atleticks2.jpg",
//   "public/badminton3.jpg",
//   "public/basket2.jpg",
//   "public/football2.jpg",
//   "public/kabaddi2.jpg",
//   "public/vollyball2.jpg",
//   "public/cricket2.jpg",