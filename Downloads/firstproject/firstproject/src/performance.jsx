
import React from "react";
import styles from "./performance.module.css";
import {
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ArrowUpRight } from "lucide-react";

// Sample performance data
const data = [
  { day: "19", value: 100 },
  { day: "20", value: 25 },
  { day: "21", value: 90 },
  { day: "22", value: 55 },
  { day: "23", value: 10 },
  { day: "24", value: 100 },
  { day: "25", value: 10 },
  { day: "26", value: 30 },
  { day: "27", value: 80 },
  { day: "28", value: 10 },
];

const getMembershipTier = (avg) => {
  if (avg >= 90) return { tier: "Diamond", color: "#FF0000" };
  if (avg >= 75) return { tier: "Gold", color: "#FFD700" };
  if (avg >= 50) return { tier: "Silver", color: "#C0C0C0" };
  return { tier: "Bronze", color: "#CD7F32" };
};

const PerformanceTracker = () => {
  const avg = data.reduce((acc, curr) => acc + curr.value, 0) / data.length;
  const performancePercent = avg.toFixed(2);
  const { tier, color } = getMembershipTier(avg);

  const topSport = "Cricket";
  const improvement = "+8.6% from last week";

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.rank}>3rd</h2>
          <p className={styles.rankLabel}>Rank in team</p>
        </div>
        <div className={styles.dateStats}>
          <p className={styles.date}>November, 24</p>
          <p className={styles.sub}>Overall Stats of this month</p>
        </div>
        <div className={styles.percentBox}>
          <ArrowUpRight size={18} color="#FF0000" />
          <span className={styles.percent}>{performancePercent}%</span>
        </div>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="redGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FF0000" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#FF0000" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" stroke="#aaa" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#FF0000"
              fillOpacity={1}
              fill="url(#redGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.membershipBox}>
        <p>Membership Level:</p>
        <h3 style={{ color }}>{tier} Member</h3>
      </div>

      <div className={styles.extraInfo}>
        <div className={styles.infoItem}>
          <p className={styles.label}>Top Performing Sport</p>
          <h4>{topSport}</h4>
        </div>
        <div className={styles.infoItem}>
          <p className={styles.label}>Weekly Improvement</p>
          <h4 style={{ color: "#FF0000" }}>{improvement}</h4>
        </div>
      </div>

      <div className={styles.positionInfo}>
        <div>
          <p className={styles.positionTitle}>Offensive Line Overall</p>
          <p className={styles.subPosition}>Tackle</p>
        </div>
        <button className={styles.statsButton}>View Stats</button>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.fillBar}></div>
      </div>
    </div>
  );
};

export default PerformanceTracker;
