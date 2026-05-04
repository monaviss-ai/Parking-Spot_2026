import { useState } from 'react';
import './App.css';

const walkingLevels = ['low', 'medium', 'high'];

const parkingSpots = [
  {
    id: 1,
    name: 'Downtown Garage A',
    level: 'low',
    price: '$8.00',
    walkingTime: '6 min',
    mapLink: 'https://maps.google.com/?q=Downtown+Garage+A',
  },
  {
    id: 2,
    name: 'City Center Lot B',
    level: 'medium',
    price: '$6.50',
    walkingTime: '9 min',
    mapLink: 'https://maps.google.com/?q=City+Center+Lot+B',
  },
  {
    id: 3,
    name: 'Riverside Parking C',
    level: 'high',
    price: '$5.00',
    walkingTime: '12 min',
    mapLink: 'https://maps.google.com/?q=Riverside+Parking+C',
  },
];

function App() {
  const [destination, setDestination] = useState('');
  const [walkingLevel, setWalkingLevel] = useState('medium');
  const [destinationError, setDestinationError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!destination.trim()) {
      setDestinationError('Please enter a final destination.');
      return;
    }

    setDestinationError('');
  };

  const levelFilteredSpots = parkingSpots.filter((spot) => {
    if (walkingLevel === 'high') {
      return true;
    }

    if (walkingLevel === 'medium') {
      return spot.level === 'low' || spot.level === 'medium';
    }

    return spot.level === 'low';
  });
  const filteredSpots =
    levelFilteredSpots.length < 3 ? parkingSpots.slice(0, 3) : levelFilteredSpots;

  return (
    <div className="app">
      <main className="card">
        <h1>Parking Spot Finder</h1>

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="destination">Final destination</label>
          <input
            id="destination"
            type="text"
            placeholder="e.g. Central Mall"
            value={destination}
            onChange={(event) => {
              setDestination(event.target.value);
              if (destinationError) {
                setDestinationError('');
              }
            }}
          />
          {destinationError && <p className="error">{destinationError}</p>}

          <label htmlFor="date">Date</label>
          <input id="date" type="date" />

          <label htmlFor="walkingLevel">Walking level</label>
          <select
            id="walkingLevel"
            value={walkingLevel}
            onChange={(event) => setWalkingLevel(event.target.value)}
          >
            {walkingLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
          <p className="helper-text">
            Low (1-5 minutes), Medium (6-10 minutes), High (11-20 minutes)
          </p>

          <button type="submit">Find Spots</button>
        </form>

        <section className="results">
          <h2>Available Spots</h2>
          <ul>
            {filteredSpots.map((spot) => (
              <li key={spot.id} className="spot">
                <p className="spot-name">{spot.name}</p>
                <p>Price: {spot.price} per hour</p>
                <p>Walking time: {spot.walkingTime}</p>
                <a href={spot.mapLink} target="_blank" rel="noreferrer">
                  View on Google Maps
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;
