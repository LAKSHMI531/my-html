import React, { useEffect, useState } from 'react';
import axios from 'axios';
import styles from './ciraku.module.css';

const SportsEventTable = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/events');
        setEvents(res.data);
      } catch (err) {
        console.error('Failed to fetch events', err);
      }
    };
    fetchEvents();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr || dateStr.toLowerCase() === 'coming soon') return 'Coming Soon';
    if (/^\d{1,2}-\d{1,2}-\d{4}$/.test(dateStr)) return dateStr;

    const date = new Date(dateStr);
    if (isNaN(date)) return 'Invalid Date';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Strategic Sports Calender</h2>
      <table className={styles.eventTable}>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Event Name</th>
            <th>Ground</th>
            <th>Start</th>
            <th>End</th>
            <th>Register</th>
          </tr>
        </thead>
        <tbody>
          {events.map((event, index) => (
            <tr key={event._id}>
              <td>{index + 1}</td>
              <td>{event.name}</td>
              <td>{event.groundName}</td>
              <td>{formatDate(event.eventStart)}</td>
              <td>{formatDate(event.eventEnd)}</td>
              <td>
                <button className={styles.registerBtn}>Register</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SportsEventTable;
