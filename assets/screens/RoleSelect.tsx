import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

export default function RoleSelect({ navigation }: any) {
  return (
    <View style={styles.container}>


      <Image
        source={require('../image/Logo1.jpg')}
        style={styles.logo}
      />

      <Text style={styles.title}>Login as :</Text>

      
      <View style={styles.row}>

    
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Login')}
        >
          <Image
            source={require('../image/Page6.png')}
            style={styles.cardImage}
          />
          <Text style={styles.text}>Citizen</Text>
        </TouchableOpacity>

        
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Login')}
        >
          <Image
            source={require('../image/Page7.png')}
            style={styles.cardImage}
          />
          <Text style={styles.text}>Contractor</Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity style={styles.helpbox}>
         <Text style={styles.helpText}>Help / FAQs</Text>
      </TouchableOpacity>
     

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingTop: 60
  },

  logo: {
    backgroundColor:'#fff',
    width: 150,
    height: 150,
    resizeMode: 'contain',
    marginBottom: 50
  },

  title: {
    fontSize: 20,
    fontWeight:'bold',
    marginBottom: 50
  },

  row: {
    flexDirection: 'row'
  },

  card: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 15,
    marginHorizontal: 10,
    alignItems: 'center'
  },

  cardImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 10
  },

  text: {
    fontSize: 14
  },

  help: {
    marginTop: 80,
    color: 'rgb(0, 123, 255)'
  },
  helpbox:{
    marginTop:50,
    borderWidth:1,
    borderColor:'#ccc',
    borderRadius:8,
    paddingVertical:6,
    paddingHorizontal:15
  },
  helpText:{
    fontSize:20,
    color:'rgb(8, 24, 249)'
  }
});