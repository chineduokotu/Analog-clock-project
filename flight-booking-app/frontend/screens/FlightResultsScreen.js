import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import axios from 'axios';

const FlightResultsScreen = ({ route, navigation }) => {
  const { departureAirport, arrivalAirport, departureDate } = route.params;
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    // IMPORTANT: Replace YOUR_LOCAL_IP with the local IP address of the machine running the backend server.
    axios.get('http://YOUR_LOCAL_IP:5000/flights', {
      params: {
        departureAirport,
        arrivalAirport,
        departureDate,
      },
    })
      .then(response => {
        setFlights(response.data);
      })
      .catch(error => {
        console.error('Error fetching flights:', error);
      });
  }, [departureAirport, arrivalAirport, departureDate]);

  const renderFlightItem = ({ item }) => (
    <TouchableOpacity
      style={styles.flightItem}
      onPress={() => navigation.navigate('FlightBooking', { flightId: item._id })}
    >
      <Text>{item.airline} - {item.flightNumber}</Text>
      <Text>{item.departureAirport} to {item.arrivalAirport}</Text>
      <Text>Price: ${item.price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Flight Results</Text>
      <FlatList
        data={flights}
        renderItem={renderFlightItem}
        keyExtractor={item => item._id}
      />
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
  flightItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

export default FlightResultsScreen;
