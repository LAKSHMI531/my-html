import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentPanel = () => {
  const [sports, setSports] = useState([]);
  const [selectedSport, setSelectedSport] = useState('');
  const [studentName, setStudentName] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/sports').then((res) => {
      setSports(res.data);
      if (res.data.length) setSelectedSport(res.data[0]._id);
    });
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/register', {
      studentName,
      sport: selectedSport,
    });
    alert('Registered successfully');
    setStudentName('');
  };

  return (
    <div>
      <h2>Student Panel</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Your name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          required
        />
        <select
          value={selectedSport}
          onChange={(e) => setSelectedSport(e.target.value)}
        >
          {sports.map((sport) => (
            <option key={sport._id} value={sport._id}>
              {sport.name}
            </option>
          ))}
        </select>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default StudentPanel;