import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

export default function Intro1({ navigation }: any) {
  return (
    <View style={styles.container}>

    
      <Image
        source={require('../image/Page3.png')}   // 🔁 apna image name daalo
        style={styles.image}
      />


      <View style={styles.indicatorContainer}>
        <View style={[styles.line,styles.active]}/>
          <View style={styles.line}/>
          <View style={styles.line}></View>


        

      </View>

      
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Intro2')}
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center'
  },

  image: {
    width: 300,
    height: 250,
    resizeMode: 'contain'
  },

  indicatorContainer:{
    flexDirection:'row',
    marginTop:20,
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
    textAlign:'center',
    width:100,
    fontSize: 16,
    color: '#000'
  }
});