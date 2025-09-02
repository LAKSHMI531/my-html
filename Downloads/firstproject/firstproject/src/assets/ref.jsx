import React from 'react';
import styles from './ref.module.css';

const grounds = [
  {
    title: 'Cricket Ground',
    description:
      'A full-sized grass field featuring a turf wicket, professional practice nets, a pavilion, and changing rooms.',
    image: '/cricket2.jpg',  // Replace with actual image
  },
  {
    title: 'Volleyball Courts',
    description:
      'Two outdoor sand courts equipped with professional-grade nets and night-time floodlighting for extended play.',
    image: '/vollyball2.jpg',
  },
  {
    title: 'Kabaddi & Kho-Kho Fields',
    description:
      'Traditional sand courts dedicated to university-level tournaments and rural sports development programs.',
    image: 'kabaddi2.jpg',
  },
  {
    title: '400m Athletics Track',
    description:
      'An 8-lane synthetic track designed for all standard track and field events. The central green area supports multiple sporting activities.',
    image: 'atleticks2.jpg',
  },
  {
    title: 'Basketball Court',
    description:
      'High-performance concrete court with acrylic surfacing, movable hoops, and advanced floodlighting for night games.',
    image: '/basket2.jpg',
  },
  {
    title: 'Badminton Arena',
    description:
      'Both outdoor clay courts and indoor wooden courts available, equipped with wind-resistant net systems.',
    image: 'badminton3.jpg',
  },
  {
    title: 'Football Field',
    description:
      'Natural turf field with regulation-sized goalposts and perimeter netting. Ideal for competitive matches and training.',
    image: 'football2.jpg',
  },
];

const GroundsInfrastructure = () => {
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
<img src={ground.image} alt={ground.title} className={styles.image}/>
            <div className={styles.content}>
              <h2 className={styles.cardTitle}>{ground.title}</h2>
              <p className={styles.cardDescription}>{ground.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GroundsInfrastructure;
