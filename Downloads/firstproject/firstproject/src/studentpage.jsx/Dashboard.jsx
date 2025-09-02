// import React from "react";
// import styles from "./s.module.css"
// const Dashboard = () => {
//   return (
//     <div className={styles.content}>
//       <h2>Welcome Back</h2>
//       <p>Raghu Vemuluri!</p>
//     </div>
//   );
// };
// export default Dashboard;
//     import React, { useState } from 'react';
// import styles from './s.module.css';
// const sportsList = [
//   'Football', 'Cricket', 'Basketball',
//   'Volleyball', 'Tennis', 'Badminton',
//   'Hockey', 'Running'
// ];

// const Dashboard = () => {
//   const [search, setSearch] = useState('');

//   const filteredSports = sportsList.filter(sport =>
//     sport.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className={styles.dashboardContainer}>
//       <div className={styles.welcomeBox}>
//         <div className={styles.profilePic}>Profile</div>
//         <div>
//           <h2>Welcome back, Raghu!</h2>
//           <p>Manage and track your sports registrations effectively.</p>
//         </div>
//       </div>

//       <div className={styles.searchBar}>
//         <input
//           type="text"
//           placeholder="Search sports..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       <div className={styles.sportsGrid}>
//         {filteredSports.map((sport) => (
//           <div key={sport} className={styles.sportCard}>
//             {sport}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer,
//   Legend,
//   CartesianGrid,
// } from "recharts";
 import styles from "./s.module.css"

const playerStats = [
  { category: "Participated", count: 20 },
  { category: "Wins", count: 12 },
  { category: "Losses", count: 8 },
];

const Dashboard = () => {
  return (
    <div className={styles.dashboardWrapper}>
      {/* Header */}
      <div className={styles.headerCard}>
        <div>
          <h2 className={styles.greetingText}>Welcome to SportsHub</h2>
          <p className={styles.userName}>Raghu Vemuluri</p>
        </div>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="avatar"
          className={styles.profileImage}
        />
      </div>

      {/* Info Boxes */}
      <div className={styles.infoGrid}>
        <div className={styles.infoBox}>
          <h3>My Team</h3>
          <p>Cricket</p>
        </div>
        <div className={styles.infoBox}>
          <h3>Role</h3>
          <p>Captain</p>
        </div>
        <div className={styles.infoBox}>
          <h3>Status</h3>
          <p>Active</p>
        </div>
        <div className={styles.infoBox}>
          <h3>Matches Played</h3>
          <p>12</p>
        </div>
        <div className={styles.infoBox}>
          <h3>Attendance</h3>
          <p>85.94%</p>
        </div>
        <div className={styles.infoBox}>
          <h3>Badges</h3>
          <p>3</p>
        </div>
      </div>

      {/* Player Stats Graph */}
      <div className={styles.chartWrapper}>
        <h3 className={styles.chartTitle}>Player Stats</h3>
        {/* <ResponsiveContainer width="100%" height={300}>
          <BarChart data={playerStats} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="count" fill="#4A90E2" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer> */}
      </div>
    </div>
  );
};

export default Dashboard;