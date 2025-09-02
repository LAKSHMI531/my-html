import React from "react";
import { Link } from "react-router-dom";
import { FaTrophy, FaCalendarAlt, FaUsers, FaSignOutAlt, FaBullhorn, FaUser, FaFutbol } from "react-icons/fa";
import styles from "./s.module.css";
const Sidebar = () => {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}><img src="/logo.png" alt="logo" /></div>
      <ul className={styles.menu}>
        <li><Link to="/"><FaUser /> Dashboard</Link></li>
        <li><Link to="/event-registration"><FaTrophy /> Event Registration</Link></li>
        <li><Link to="/match-schedule"><FaCalendarAlt /> Match Schedule</Link></li>
        <li><Link to="/my-teams"><FaUsers /> My Teams</Link></li>
        <li><Link to="/results"><FaFutbol /> Results</Link></li>
        <li><Link to="/notices"><FaBullhorn /> Notices</Link></li>
        <li><Link to="/logout"><FaSignOutAlt /> Logout</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;

