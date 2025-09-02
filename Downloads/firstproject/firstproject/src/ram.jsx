import React from 'react';
import styles from './ram.module.css';

const achievementsData = [
  {
    title: "State-Level Kickboxing Champion",
    event: "National Kickboxing Championship",
    date: "May 2025",
    position: "Gold Medal",
    description: "Knockout win in final round.",
    victoryPhoto: "/victory/with_trophy1.jpg"
  },
  {
    title: " State-Level Vollyball Champion",
    event: "National Volliyball Championship",
    date: "May 2025",
    position: "1st Place",
    description: "Won 3 consecutive matches by decision.",
    victoryPhoto: "/OIP.jpeg"
  }
];
const Achievements = () => {
  return (
    <div className={styles.container}>
      
      {/* 🏆 Congratulatory Message */}
      <div className={styles.congratsBox}>
        <h2>🏆 Congratulations, Ramana!</h2>
        <p>
          We're proud of your outstanding achievements in sports.
          Your dedication and fighting spirit inspire everyone at Aditya University.
          Best wishes for even greater victories in your future competitions!
        </p>
      </div>

      {/* 🧍 Profile Section */}
      <header className={styles.header}>
        <div className={styles.profilePicContainer}>
          <img src="public/atleticks2.jpg" alt="Student" className={styles.profilePic} />
        </div>

        <div className={styles.profileInfo}>
          <h1>Ramana Kumar</h1>
          <p>Sport: Kickboxing</p>
          <p>College: Aditya University</p>
        </div>

        <div className={styles.academicBox}>
          <p><strong>Course:</strong> MCA</p>
          <p><strong>Year:</strong> 2nd Year</p>
          <p><strong>Roll No:</strong> SPT2345</p>
        </div>
      </header>
      {/* 🏅 Achievements */}
      <h2 className={styles.sectionTitle}> My Achievements</h2>
      <div className={styles.cardGrid}>
        {achievementsData.map((item, index) => (
          <div className={styles.achievementCard} key={index}>
            <div className={styles.details}>
              <h3>{item.title}</h3>
              <p><strong>Event:</strong> {item.event}</p>
              <p><strong>Date:</strong> {item.date}</p>
              <p><strong>Position:</strong> {item.position}</p>
              <p>{item.description}</p>
            </div>
            <div className={styles.imageContainer}>
              <img
                src={item.victoryPhoto}
                alt="Victory Moment"
                className={styles.victoryImageLarge}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default Achievements;