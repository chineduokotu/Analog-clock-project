require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Flight = require('../models/flight.model');

const flights = [
  {
    flightNumber: 'BA2490',
    airline: 'British Airways',
    departureAirport: 'LHR',
    arrivalAirport: 'JFK',
    departureDateTime: new Date('2025-12-25T10:00:00Z'),
    arrivalDateTime: new Date('2025-12-25T13:00:00Z'),
    price: 500,
    seatsAvailable: 100,
  },
  {
    flightNumber: 'VS138',
    airline: 'Virgin Atlantic',
    departureAirport: 'LHR',
    arrivalAirport: 'JFK',
    departureDateTime: new Date('2025-12-25T12:30:00Z'),
    arrivalDateTime: new Date('2025-12-25T15:30:00Z'),
    price: 550,
    seatsAvailable: 80,
  },
  {
    flightNumber: 'AA101',
    airline: 'American Airlines',
    departureAirport: 'LHR',
    arrivalAirport: 'JFK',
    departureDateTime: new Date('2025-12-26T09:00:00Z'),
    arrivalDateTime: new Date('2025-12-26T12:00:00Z'),
    price: 480,
    seatsAvailable: 120,
  },
];

const seedDB = async () => {
  await mongoose.connect(process.env.ATLAS_URI);
  await Flight.deleteMany({});
  await Flight.insertMany(flights);
  console.log('Database seeded!');
  mongoose.connection.close();
};

seedDB();
