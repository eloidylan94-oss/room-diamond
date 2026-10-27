import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { HomeScreen } from './src/screens/HomeScreen';
import { ProjectsScreen } from './src/screens/ProjectsScreen';
import { ScanScreen } from './src/screens/ScanScreen';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { ShopScreen } from './src/screens/ShopScreen';

export type RootTabParamList = {
  Accueil: undefined;
  Projets: undefined;
  Scanner: undefined;
  Favoris: undefined;
  Boutique: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Accueil"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#121212',
            borderTopColor: '#1F1F1F',
            borderTopWidth: 1,
            height: 74,
            paddingBottom: 10,
            paddingTop: 8,
          },
          tabBarActiveTintColor: '#D9B56D',
          tabBarInactiveTintColor: '#8A8A8A',
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            marginTop: 2,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';

            if (route.name === 'Accueil') iconName = 'home';
            if (route.name === 'Projets') iconName = 'folder';
            if (route.name === 'Scanner') iconName = 'scan';
            if (route.name === 'Favoris') iconName = 'heart';
            if (route.name === 'Boutique') iconName = 'bag';

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Accueil" component={HomeScreen} />
        <Tab.Screen name="Projets" component={ProjectsScreen} />
        <Tab.Screen name="Scanner" component={ScanScreen} />
        <Tab.Screen name="Favoris" component={FavoritesScreen} />
        <Tab.Screen name="Boutique" component={ShopScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
