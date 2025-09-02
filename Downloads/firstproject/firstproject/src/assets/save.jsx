import React from 'react';
import styles from './ref.module.css';

const GroundsInfrastructure = () => {
  const grounds = [
    {
      title: 'Cricket Ground',
      description:
        'A full-sized grass field featuring a turf wicket, professional practice nets, a pavilion, and changing rooms. Hosts intercollegiate and league-level matches.',
    },
    {
      title: 'Volleyball Courts',
      description:
        'Two outdoor sand courts equipped with professional-grade nets and night-time floodlighting for extended play.',
    },
    {
      title: 'Kabaddi & Kho-Kho Fields',
      description:
        'Traditional sand courts dedicated to university-level tournaments and rural sports development programs.',
    },
    {
      title: '400m Athletics Track',
      description:
        'An 8-lane synthetic track designed for all standard track and field events. The central green area supports multiple sporting activities.',
    },
    {
      title: 'Basketball Court',
      description:
        'High-performance concrete court with acrylic surfacing, movable hoops, and advanced floodlighting for night games.',
    },
    {
      title: 'Badminton Arena',
      description:
        'Both outdoor clay courts and indoor wooden courts available, equipped with wind-resistant net systems for optimal play.',
    },
    {
      title: 'Football Field',
      description:
        'Natural turf field with regulation-sized goalposts and perimeter netting. Ideal for competitive matches and training sessions.',
    },
  ];

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Aditya University Sports Infrastructure</h1>
        <p className={styles.subtitle}>
          Empowering athletes with world-class facilities for a comprehensive sports and fitness experience.
        </p>
      </header>
      <div className={styles.grid}>
        {grounds.map((ground, index) => (
          <div className={styles.card} key={index}>
            {/* Optional: Add an icon or image representing each sport */}
            <h2 className={styles.cardTitle}>{ground.title}</h2>
            <p className={styles.cardDescription}>{ground.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GroundsInfrastructure;
.container {
  padding: 2rem;
  background-color: #f9f9f9;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  color: #003366;
}

.subtitle {
  font-size: 1.1rem;
  color: #555;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card {
  background: #ffffff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.cardTitle {
  font-size: 1.25rem;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.cardDescription {
  font-size: 1rem;
  color: #444;
}