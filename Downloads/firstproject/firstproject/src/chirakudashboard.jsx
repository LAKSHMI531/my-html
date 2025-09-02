// import React, { useEffect, useState } from 'react';
// import styles from './ciraku.module.css';
// import axios from 'axios';
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   Tooltip,
//   ResponsiveContainer
// } from 'recharts';

// const StudentDashboard = () => {
//   const [student, setStudent] = useState({
//     name: "John Doe",
//     email: "john@example.com",
//     roll: "12345",
//     age: 20
//   });

//   const [registeredSports, setRegisteredSports] = useState([]);
//   const [availableSports, setAvailableSports] = useState([]);

//   useEffect(() => {
//     fetchRegisteredSports();
//     fetchAvailableSports();
//   }, []);

//   const fetchRegisteredSports = async () => {
//     setRegisteredSports([
//       { id: 1, name: "Football", image: "/images/football.jpg" },
//       { id: 2, name: "Basketball", image: "/images/basketball.jpg" },
//       { id: 3, name: "Cricket", image: "/images/cricket.jpg" },
//       { id: 4, name: "Badminton", image: "/images/badminton.jpg" },
//       { id: 5, name: "Hockey", image: "/images/hockey.jpg" },
//       { id: 6, name: "Table Tennis", image: "/images/tabletennis.jpg" }
//     ]);
//   };

//   const fetchAvailableSports = async () => {
//     setAvailableSports([
//       { id: 7, name: "Volleyball", image: "/images/volleyball.jpg" },
//       { id: 8, name: "Tennis", image: "/images/tennis.jpg" }
//     ]);
//   };

//   const handleLogout = () => {
//     alert("Logged out!");
//   };

//   const progressData = [
//     { name: 'Registered', value: registeredSports.length },
//     { name: 'Won', value: 2 },
//     { name: 'Lost', value: 1 }
//   ];

//   return (
//     <div className={styles.dashboardContainer}>
//       <h2 className={styles.pageTitle}>Welcome, {student.name} 👋</h2>

//       <div className={styles.topGrid}>
//         <div className={styles.cardSection}>
//           <h3>👤 My Profile</h3>
//           <p><strong>Email:</strong> {student.email}</p>
//           <p><strong>Roll No:</strong> {student.roll}</p>
//           <p><strong>Age:</strong> {student.age}</p>
//         </div>

//         <div className={styles.cardSection}>
//           <h3>🏆 My Achievements</h3>
//           <ul className={styles.achievementsList}>
//             <li>Registered for {registeredSports.length} sports</li>
//             <li>Won 2 matches</li>
//             <li>Lost 1 match</li>
//             <li>Skill Level: Intermediate</li>
//           </ul>
//         </div>

//         <div className={styles.cardSectionFull}>
//           <h3>📊 Match Progress</h3>
//           <ResponsiveContainer width="100%" height={220}>
//             <BarChart
//               data={progressData}
//               margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
//               barCategoryGap="30%"
//               barGap={8}
//             >
//               <XAxis dataKey="name" stroke="#fff" />
//               <YAxis stroke="#fff" />
//               <Tooltip />
//               <Bar dataKey="value" fill="#ff2e2e" barSize={44} radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       <div className={styles.section}>
//         <h3>✅ My Registered Sports</h3>
//         <div className={styles.cardContainer}>
//           {registeredSports.map((sport) => (
//             <div key={sport.id} className={styles.card}>
//               <img src={sport.image} alt={sport.name} />
//               <p>{sport.name}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className={styles.section}>
//         <h3>📋 Available Sports</h3>
//         <div className={styles.cardContainer}>
//           {availableSports.map((sport) => (
//             <div key={sport.id} className={styles.card}>
//               <img src={sport.image} alt={sport.name} />
//               <p>{sport.name}</p>
//               <button className={styles.registerButton}>Register</button>
//             </div>
//           ))}
//         </div>
//       </div>

//       <button onClick={handleLogout} className={styles.logoutBtn}>🚪 Logout</button>
//     </div>
//   );
// };

// export default StudentDashboard;
import React, { useEffect, useState } from 'react';
import styles from './ciraku.module.css';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDashboard = () => {
  const [student, setStudent] = useState({
    name: "John Doe",
    email: "john@example.com",
    roll: "12345",
    age: 20,
  });

  const [registeredSports, setRegisteredSports] = useState([]);
  const [availableSports, setAvailableSports] = useState([]);
  const [matchStats, setMatchStats] = useState({ won: 0, loss: 0 });

  useEffect(() => {
    loadDashboardData();

    // Optional: Auto-refresh every 30s
    // const interval = setInterval(() => loadDashboardData(), 30000);
    // return () => clearInterval(interval);
  }, []);

  const loadDashboardData = () => {
    fetchRegisteredSports();
    fetchAvailableSports();
    fetchMatchStats();
  };

  const fetchRegisteredSports = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/student/${student.roll}/registrations`);
      setRegisteredSports(res.data);
    } catch (err) {
      console.error('Error fetching registered sports:', err);
    }
  };

  const fetchAvailableSports = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/sports');
      setAvailableSports(res.data);
    } catch (err) {
      console.error('Error fetching available sports:', err);
    }
  };

  const fetchMatchStats = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/student/${student.roll}/matches`);
      setMatchStats(res.data);
    } catch (err) {
      console.error('Error fetching match stats:', err);
    }
  };

  const chartData = [
    { name: 'Registered', value: registeredSports.length },
    { name: 'Won', value: matchStats.won },
    { name: 'Lost', value: matchStats.loss },
  ];

  const handleLogout = () => {
    alert("Logged out!");
  };

  const handleRefresh = () => {
    loadDashboardData();
  };

  const handleRegister = (sportId) => {
    alert(`Registering for sport: ${sportId}`);
    // Optionally call an API like:
    // await axios.post(`/api/student/${student.roll}/register`, { sportId });
    loadDashboardData();
  };

  return (
    <div className={styles.dashboardContainer}>
      <h2 className={styles.pageTitle}>Welcome, {student.name} 👋</h2>

      <div className={styles.topGrid}>
        <div className={styles.cardSection}>
          <h3>👤 My Profile</h3>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Roll No:</strong> {student.roll}</p>
          <p><strong>Age:</strong> {student.age}</p>
        </div>

        <div className={styles.cardSection}>
          <h3>🏆 My Achievements</h3>
          <ul className={styles.achievementsList}>
            <li>Registered Sports: {registeredSports.length}</li>
            <li>Won Matches: {matchStats.won}</li>
            <li>Lost Matches: {matchStats.loss}</li>
          </ul>
        </div>

        <div className={styles.cardSectionFull}>
          <h3>📊 Match Statistics</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar dataKey="value" fill="#ff2e2e" barSize={30} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={styles.section}>
        <h3>✅ My Registered Sports</h3>
        <div className={styles.cardContainer}>
          {registeredSports.map((sport) => (
            <div key={sport._id} className={styles.card}>
              <img src={`http://localhost:5000/uploads/${sport.image}`} alt={sport.name} />
              <p>{sport.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <h3>📋 Available Sports</h3>
        <div className={styles.cardContainer}>
          {availableSports.map((sport) => (
            <div key={sport._id} className={styles.card}>
              <img src={`http://localhost:5000/uploads/${sport.image}`} alt={sport.name} />
              <p>{sport.name}</p>
              <button
                className={styles.registerButton}
                onClick={() => handleRegister(sport._id)}
              >
                Register
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.actions}>
        <button onClick={handleLogout} className={styles.logoutBtn}>🚪 Logout</button>
        <button onClick={handleRefresh} className={styles.refreshBtn}>🔄 Refresh Dashboard</button>
      </div>
    </div>
  );
};

export default StudentDashboard;
