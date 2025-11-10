import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FlightSearchScreen from './screens/FlightSearchScreen';
import FlightResultsScreen from './screens/FlightResultsScreen';
import FlightBookingScreen from './screens/FlightBookingScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Search Flights" component={FlightSearchScreen} />
        <Stack.Screen name="FlightResults" component={FlightResultsScreen} />
        <Stack.Screen name="FlightBooking" component={FlightBookingScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
