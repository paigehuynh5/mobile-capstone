import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CurrentTasksScreen from './CurrentTasksScreen';
import PastTasksScreen from './PastTasksScreen';

const TaskStack = createNativeStackNavigator();

export default function TaskStackNavigator() {
  return (
    <TaskStack.Navigator>
      <TaskStack.Screen
        name="CurrentTasks"
        component={CurrentTasksScreen}
        options={{ title: 'Current Tasks' }}
      />
      <TaskStack.Screen
        name="PastTasks"
        component={PastTasksScreen}
        options={{ title: 'Past Tasks' }}
      />
    </TaskStack.Navigator>
  );
}