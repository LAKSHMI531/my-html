import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [sportName, setSportName] = useState('');
  const [registrations, setRegistrations] = useState([]);

  const addSport = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/sports', { name: sportName });
    setSportName('');
    alert('Sport added');
  };

  const fetchRegistrations = async () => {
    const res = await axios.get('http://localhost:5000/registrations');
    setRegistrations(res.data);
  };

  useEffect(() => {
    fetchRegistrations();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      <form onSubmit={addSport}>
        <input
          type="text"
          value={sportName}
          onChange={(e) => setSportName(e.target.value)}
          placeholder="Enter sport name"
          required
        />
        <button type="submit">Add Sport</button>
      </form>

      <h3>Student Registrations:</h3>
      <ul>
        {registrations.map((r, i) => (
          <li key={i}>
            {r.studentName} registered for {r.sport?.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminPanel;