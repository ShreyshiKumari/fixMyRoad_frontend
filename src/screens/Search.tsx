import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

const App = () => {
  const [screen, setScreen] = useState('splash1');

  useEffect(() => {
    if (screen === 'splash1') {
      setTimeout(() => setScreen('splash2'), 2000);
    } else if (screen === 'splash2') {
      setTimeout(() => setScreen('onboarding1'), 2000);
    }
  }, [screen]);

  const next = () => {
    if (screen === 'onboarding1') setScreen('onboarding2');
    else if (screen === 'onboarding2') setScreen('onboarding3');
  };

  if (screen === 'splash1') {
    return (
      <View style={styles.container}>
        <Image source={require('./assets/logo1.png')} style={styles.logo} />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (screen === 'splash2') {
    return (
      <View style={styles.container}>
        <Image source={require('./assets/logo2.png')} style={styles.logo} />
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (screen === 'onboarding1') {
    return (
      <View style={styles.container}>
        <Image source={require('./assets/onboarding1.png')} style={styles.image} />
        <TouchableOpacity style={styles.button} onPress={next}>
          <Text>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'onboarding2') {
    return (
      <View style={styles.container}>
        <Image source={require('./assets/onboarding2.png')} style={styles.image} />
        <TouchableOpacity style={styles.button} onPress={next}>
          <Text>Next</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'onboarding3') {
    return (
      <View style={styles.container}>
        <Image source={require('./assets/onboarding3.png')} style={styles.image} />
        <TouchableOpacity style={styles.button}>
          <Text>Get Started</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
  },
  image: {
    width: 300,
    height: 250,
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#ddd',
    padding: 12,
    borderRadius: 20,
  },
});