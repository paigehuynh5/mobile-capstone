import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import AddTaskScreen from './src/screens/AddTaskScreen';
import TaskStackNavigator from './src/screens/TaskStackNavigator';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Paige's Planner" }}
        />
        <Stack.Screen name="AddTask" component={AddTaskScreen} />
        
        {/* Nested Task Stack */}
        <Stack.Screen
          name="Tasks"
          component={TaskStackNavigator} // <-- this is your nested stack
          options={{ headerShown: false }} // hides the main stack header
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}