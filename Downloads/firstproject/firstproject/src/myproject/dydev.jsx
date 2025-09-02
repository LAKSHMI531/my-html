import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './dev.module.css';
import { FaSearch, FaChartLine } from 'react-icons/fa';
import { IoIosNotifications } from 'react-icons/io';
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const Dashboard = () => {
  const [playerProfile, setPlayerProfile] = useState({});
  const [chartData, setChartData] = useState([]);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/player/profile')
      .then(res => setPlayerProfile(res.data))
      .catch(err => console.error('Profile Error:', err));

    axios.get('http://localhost:5000/api/player/chart')
      .then(res => setChartData(res.data))
      .catch(err => console.error('Chart Error:', err));

    axios.get('http://localhost:5000/api/player/stats')
      .then(res => setStats(res.data))
      .catch(err => console.error('Stats Error:', err));
  }, []);

  return (
    <>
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

      {/* Player Profile */}
      <div className={styles.playerCard}>
        <div className={styles.playerImage}>
          <img src={playerProfile.avatar || '/cricket2.jpg'} alt="avatar" />
        </div>
        <div className={styles.playerInfo}>
          <div className={styles.playerHeader}>
            <div>
              <h2 className={styles.playerName}>{playerProfile.name || 'Player Name'}</h2>
              <p className={styles.college}>{playerProfile.college || 'College Name'}</p>
            </div>
            <div className={styles.playerPosition}>
              <span className={styles.positionText}>
                {playerProfile.position || 'POSITION'}
              </span>
            </div>
          </div>
          <div className={styles.detailsRow}>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>WEIGHT</span>
              <span className={styles.detailValue}>{playerProfile.weight || '-'}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>HEIGHT</span>
              <span className={styles.detailValue}>{playerProfile.height || '-'}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>CLUB</span>
              <span className={styles.detailValue}>{playerProfile.club || '-'}</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>NATIONALITY</span>
              <span className={styles.detailValue}>{playerProfile.nationality || '-'}</span>
            </div>
          </div>
        </div>
        <div className={styles.jerseyNumber}>{playerProfile.jerseyNumber || '--'}</div>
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
              <h3>{playerProfile.rank || '3rd'}</h3>
              <p>Rank in team</p>
              <p>{playerProfile.rankDate || 'November, 24'}</p>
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
            <div className={styles.percent}>{playerProfile.performance || '89.47%'}</div>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.positionStats}>
          <h3>Position Stats</h3>
          {stats.map((stat, i) => (
            <div className={styles.statRow} key={i}>
              <FaChartLine className={styles.statIcon} />
              <div className={styles.statLabel}>{stat.label}</div>
              <div className={styles.barContainer}>
                <div className={styles.barFill} style={{ width: `${stat.percentage || 0}%` }}></div>
              </div>
              <div className={styles.statValue}>{stat.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default Dashboard;
