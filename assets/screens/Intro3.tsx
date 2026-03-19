import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function Intro2({ navigation }: any) {
  return (
    <View style={styles.container}>
    

      <Image
        source={require('../image/Page5.png')}   
        style={styles.image}
      />

      <View style={styles.indicatorContainer}>
        
          <View style={styles.line}/>
          <View style={styles.line}/>
            <View style={[styles.line,styles.active]}/>
          


        

      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.replace('RoleSelect')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>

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
  image: {
    width: 300,
    height: 250,
    resizeMode: 'contain'
  },
  indicatorContainer:{
    flexDirection:'row',
    marginTop:20,
    justifyContent:'center',
    alignItems:'center'
  },
  line:{
    width:20,
    height:4,
    borderRadius:2,
    backgroundColor:"#ccc",
    marginHorizontal:4,
  },
  active:{
    width:30,
    backgroundColor:"#000"
  },

  button: {
    marginTop: 30,
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 40
  },
  buttonText: {
    fontSize: 16,
    color: '#000'
  }
});