import React, { useEffect } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function Splash2({ navigation }: any) {

  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Intro1');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => navigation.replace('Intro1')}>
        <Image
          source={require('../image/Logo2.jpg')}
          style={styles.logo}
        />
      </TouchableOpacity>

      
      <ActivityIndicator size="large" color="#555" style={{ marginTop: 20 }} />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff'
  },
  logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain'
  }
});