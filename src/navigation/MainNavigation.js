import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@expo/vector-icons';
import NoteScreen from '../screens/NoteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { THEME_COLOR } from '../lib/Constants';

const Tab = createBottomTabNavigator();
export default function MainNavigation() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: THEME_COLOR,
      tabBarInactiveTintColor: 'lightgray',
      tabBarIcon: ({ color, size }) => (
        <FontAwesome name={route.name === 'Session' ? 'calendar' : 'user'} size={size} color={color} />
      )
    })}>
      <Tab.Screen name="Session" component={NoteScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
