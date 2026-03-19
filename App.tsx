import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import all screens (FIXED PATH)
import Splash1 from './assets/screens/Splash1';
import Splash2 from './assets/screens/Splash2';

import Intro1 from './assets/screens/Intro1';
import Intro2 from './assets/screens/Intro2';
import Intro3 from './assets/screens/Intro3';

import RoleSelect from './assets/screens/RoleSelect';
import Login from './assets/screens/Login';
import PhoneLogin from './assets/screens/PhoneLogin';
import OTP from './assets/screens/OTP';
import ProfileSetup from './assets/screens/ProfileSetup';

import Home from './assets/screens/Home';
import Map from './assets/screens/Map';
import Report from './assets/screens/Report';
import Detection from './assets/screens/Detection';
import Track from './assets/screens/Track';

import Notification from './assets/screens/Notification';
import Profile from './assets/screens/Profile';

const Stack = createNativeStackNavigator();


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash1"
        screenOptions={{ headerShown: false }}
      >

        {/* Splash Screens */}
        <Stack.Screen name="Splash1" component={Splash1} />
        <Stack.Screen name="Splash2" component={Splash2} />

        {/* Onboarding */}
        <Stack.Screen name="Intro1" component={Intro1} />
        <Stack.Screen name="Intro2" component={Intro2} />
        <Stack.Screen name="Intro3" component={Intro3} />

        {/* Auth */}
        <Stack.Screen name="RoleSelect" component={RoleSelect} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="PhoneLogin" component={PhoneLogin} />
        <Stack.Screen name="OTP" component={OTP} />
        <Stack.Screen name="ProfileSetup" component={ProfileSetup} />

        {/* Main App */}
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Map" component={Map} />
        <Stack.Screen name="Report" component={Report} />
        <Stack.Screen name="Detection" component={Detection} />
        
        <Stack.Screen name="Track" component={Track} />
        
        <Stack.Screen name="Notification" component={Notification} />
        <Stack.Screen name="Profile" component={Profile} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}





















































































































