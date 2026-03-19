import React, { useEffect } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function Splash1({ navigation }: any) {

  
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Splash2');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={() => navigation.replace('Splash2')}>
        <Image
          source={require('../image/Logo1.jpg')}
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
    width: 150,
    height: 150,
    resizeMode: 'contain'
  }
});