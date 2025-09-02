import React from "react";
import styles from "./s.module.css";
const MatchSchedule = () => {
  const matches = [
    { date: "2025-06-10", teamA: "Team A", teamB: "Team B" },
    { date: "2025-06-12", teamA: "Team C", teamB: "Team D" }
  ];

  return (
    <div className={styles.content}>
      <h2>Upcoming Matches</h2>
      <table>
        <thead>
          <tr><th>Date</th><th>Team A</th><th>Team B</th></tr>
        </thead>
        <tbody>
          {matches.map((match, index) => (
            <tr key={index}>
              <td>{match.date}</td>
              <td>{match.teamA}</td>
              <td>{match.teamB}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MatchSchedule;
