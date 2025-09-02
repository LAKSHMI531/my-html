import React, { useState } from 'react';
import axios from 'axios';
import styles from './Menter.module.css';

const Menter = () => {
  const [name, setName] = useState('');
  const [groundName, setGroundName] = useState('');
  const [eventStart, setEventStart] = useState('');
  const [eventEnd, setEventEnd] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      name,
      groundName,
      eventStart,
      eventEnd,
    };

    try {
      await axios.post('http://localhost:5000/api/events', data);
      alert('✅ Event added successfully');
      setName('');
      setGroundName('');
      setEventStart('');
      setEventEnd('');
    } catch (err) {
      console.error('❌ Failed to add event:', err);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Add Upcoming Event</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label>Event Name:</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className={styles.inputGroup}>
          <label>Ground Name:</label>
          <input value={groundName} onChange={(e) => setGroundName(e.target.value)} required />
        </div>
        <div className={styles.inputGroup}>
          <label>Event Start (DD-MM-YYYY or "Coming Soon"):</label>
          <input value={eventStart} onChange={(e) => setEventStart(e.target.value)} />
        </div>
        <div className={styles.inputGroup}>
          <label>Event End (DD-MM-YYYY or "Coming Soon"):</label>
          <input value={eventEnd} onChange={(e) => setEventEnd(e.target.value)} />
        </div>
        <button type="submit" className={styles.submitBtn}>Add Event</button>
      </form>
    </div>
  );
};

export default Menter;
