import React, { useEffect, useState } from 'react';
import axios from 'axios';

const EventRegistration = () => {
  const [sports, setSports] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/sports')
      .then(res => setSports(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Available Sports</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {sports.map((sport) => (
          <div key={sport._id} style={{
            border: '1px solid #ccc',
            borderRadius: '10px',
            padding: '10px',
            width: '150px',
            textAlign: 'center',
            boxShadow: '0 0 6px rgba(0,0,0,0.1)'
          }}>
            {sport.image && (
              <img
                src={`http://localhost:5000${sport.image}`}
                alt={sport.name}
                style={{ width: '100%', borderRadius: '8px' }}
              />
            )}
            <p>{sport.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EventRegistration;