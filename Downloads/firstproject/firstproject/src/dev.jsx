import React from 'react';
import styles from './dev.module.css';
import { FaSearch, FaChartBar, FaChartLine } from 'react-icons/fa';
import { IoIosNotifications } from 'react-icons/io';
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { name: '19', value: 40 },
  { name: '20', value: 25 },
  { name: '21', value: 18 },
  { name: '22', value: 60 },
  { name: '23', value: 40 },
  { name: '24', value: 90 },
  { name: '25', value: 30 },
  { name: '26', value: 65 },
  { name: '27', value: 55 },
  { name: '28', value: 75 },
];

const Dashboard = () => {
  return (
    <div className={styles.dashboard}>
      {/* Header */}
      <div className={styles.header}>
 <div className={styles.searchBar}>
  <FaSearch className={styles.searchIcon} />
  <input type="text" placeholder="Search" />
</div>
  <div className={styles.rightIcons}>
    <IoIosNotifications className={styles.bellIcon} />
  </div>
</div>

      {/* ✅ Updated Player Profile */}
     {/* Player Profile */}
<div className={styles.playerCard}>
  <div className={styles.playerImage}>
    <img src="public/cricket2.jpg" alt="avatar" />
  </div>
  <div className={styles.playerInfo}>
    <div className={styles.playerHeader}>
      <div>
        <h2 className={styles.playerName}>Player name</h2>
        <p className={styles.college}>Central State College</p>
      </div>
      <div className={styles.playerPosition}>
        <span className={styles.positionIcon}></span>
        <span className={styles.positionText}>FORWARD RIGHT WINGER</span>
      </div>
    </div>
    <div className={styles.detailsRow}>
      <div className={styles.detail}>
        <span className={styles.detailLabel}>WEIGHT</span>
        <span className={styles.detailValue}>73KG</span>
      </div>
      <div className={styles.detail}>
        <span className={styles.detailLabel}>HEIGHT</span>
        <span className={styles.detailValue}>178CM</span>
      </div>
      <div className={styles.detail}>
        <span className={styles.detailLabel}>CLUB</span>
        <span className={styles.detailValue}>HOUSTAN TEXANS</span>
      </div>
      <div className={styles.detail}>
        <span className={styles.detailLabel}>NATIONALITY</span>
        <span className={styles.detailValue}>AMERICAN</span>
      </div>
    </div>
  </div>
  <div className={styles.jerseyNumber}>66</div>
</div>

      {/* Bottom Section */}
      <div className={styles.bottomSection}>
        {/* Left Column */}
        <div className={styles.leftColumn}>
          <div className={styles.offensiveCard}>
            <div className={styles.label}>Offensive Line Overall</div>
            <div className={styles.subLabel}>Tackle</div>
            <button className={styles.viewStats}>View Stats</button>
            <div className={styles.greenLine}></div>
          </div>

          <div className={styles.chartCard}>
            <div className={styles.rankSection}>
              <h3>3rd</h3>
              <p>Rank in team</p>
              <p>November, 24</p>
            </div>
            <div className={styles.chartWrapper}>
             <ResponsiveContainer width="100%" height="100%">
  <AreaChart data={chartData}>
    <defs>
      <linearGradient id="colorGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
        <stop offset="95%" stopColor="#ef4444" stopOpacity={0.05} />
      </linearGradient>

      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ef4444" />
      </filter>
    </defs>

    <XAxis dataKey="name" stroke="#ffffff" />
    <Tooltip />
    <Area
      type="monotone"
      dataKey="value"
      stroke="#ef4444"
      strokeWidth={2}
      fill="url(#colorGlow)"
      filter="url(#glow)"
      dot={false}
      animationDuration={1000}
    />
  </AreaChart>
</ResponsiveContainer>
            </div>
            <div className={styles.percent}>89.47%</div>
          </div>
        </div>

        {/* Right Column - Position Stats */}
        <div className={styles.positionStats}>
          <h3>Position Stats</h3>
          {[...Array(5)].map((_, i) => (
            <div className={styles.statRow} key={i}>
              <FaChartLine className={styles.statIcon} />
              <div className={styles.statLabel}>Accuracy</div>
              <div className={styles.barContainer}>
                <div className={styles.barFill}></div>
              </div>
              <div className={styles.statValue}>09</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;