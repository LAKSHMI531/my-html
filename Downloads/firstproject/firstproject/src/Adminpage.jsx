import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Adminpage.css';

const AdminMatchResult = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    studentId: '',
    opponentId: '',
    sport: '',
    result: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/students')
      .then(res => setStudents(res.data))
      .catch(err => console.error('Failed to load students', err));
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/match/result', formData);
      alert('Match result submitted successfully!');
      console.log('Server response:', res.data);
    } catch (err) {
      alert('Error submitting match result');
      console.error(err);
    }
  };

  return (
    <div className="admin-form">
      <h2>Submit Match Result</h2>
      <form onSubmit={handleSubmit}>
        <label>Student</label>
        <select name="studentId" onChange={handleChange} required>
          <option value="">-- Select Student --</option>
          {students.map(stu => (
            <option key={stu._id} value={stu._id}>{stu.name}</option>
          ))}
        </select>

        <label>Opponent (optional)</label>
        <select name="opponentId" onChange={handleChange}>
          <option value="">-- Select Opponent --</option>
          {students.map(stu => (
            <option key={stu._id} value={stu._id}>{stu.name}</option>
          ))}
        </select>

        <label>Sport</label>
        <input type="text" name="sport" onChange={handleChange} required />

        <label>Result</label>
        <select name="result" onChange={handleChange} required>
          <option value="">-- Win or Loss --</option>
          <option value="win">Win</option>
          <option value="loss">Loss</option>
        </select>

        <label>Date</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AdminMatchResult;
