import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const FlightSearchScreen = ({ navigation }) => {
  const [departureAirport, setDepartureAirport] = useState('');
  const [arrivalAirport, setArrivalAirport] = useState('');
  const [departureDate, setDepartureDate] = useState('');

  const handleSearch = () => {
    // Navigate to the flight results screen, passing the search criteria
    navigation.navigate('FlightResults', {
      departureAirport,
      arrivalAirport,
      departureDate,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Departure Airport</Text>
      <TextInput
        style={styles.input}
        value={departureAirport}
        onChangeText={setDepartureAirport}
        placeholder="e.g., LHR"
      />
      <Text style={styles.label}>Arrival Airport</Text>
      <TextInput
        style={styles.input}
        value={arrivalAirport}
        onChangeText={setArrivalAirport}
        placeholder="e.g., JFK"
      />
      <Text style={styles.label}>Departure Date</Text>
      <TextInput
        style={styles.input}
        value={departureDate}
        onChangeText={setDepartureDate}
        placeholder="YYYY-MM-DD"
      />
      <Button title="Search Flights" onPress={handleSearch} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});

export default FlightSearchScreen;
