import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import axios from 'axios';

const FlightBookingScreen = ({ route }) => {
  const { flightId } = route.params;
  const [flight, setFlight] = useState(null);

  useEffect(() => {
    // IMPORTANT: Replace YOUR_LOCAL_IP with the local IP address of the machine running the backend server.
    axios.get(`http://YOUR_LOCAL_IP:5000/flights/${flightId}`)
      .then(response => {
        setFlight(response.data);
      })
      .catch(error => {
        console.error('Error fetching flight details:', error);
      });
  }, [flightId]);

  const handleBooking = () => {
    // In a real app, you'd handle the booking logic here
    Alert.alert(
      'Booking Confirmed',
      `You have successfully booked a seat on ${flight.airline} flight ${flight.flightNumber}.`,
      [{ text: 'OK' }]
    );
  };

  if (!flight) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Flight Details</Text>
      <Text>{flight.airline} - {flight.flightNumber}</Text>
      <Text>{flight.departureAirport} to {flight.arrivalAirport}</Text>
      <Text>Departure: {new Date(flight.departureDateTime).toLocaleString()}</Text>
      <Text>Arrival: {new Date(flight.arrivalDateTime).toLocaleString()}</Text>
      <Text style={styles.price}>Price: ${flight.price}</Text>
      <Button title="Confirm Booking" onPress={handleBooking} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 20,
  }
});

export default FlightBookingScreen;
