import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Map({ navigation }: any) {

  const [activeTab, setActiveTab] = useState('Map');

  return (
    <View style={styles.container}>

    
      <Image
        source={require('../image/Map.png')}
        style={styles.map}
        resizeMode="cover"
      />

    
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.title}>Road Damage Map</Text>

        <View style={{ width: 24 }} />
      </View>

      
      <View style={styles.floatContainer}>

        <TouchableOpacity style={styles.locationBtn}>
          <Icon name="my-location" size={22} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reportBtn}
          onPress={() => navigation.navigate('Report')}
        >
          <Icon name="add" size={28} color="#fff" />
        </TouchableOpacity>

      </View>

      
      <View style={styles.bottomNav}>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Home');
            navigation.navigate('Home');
          }}
        >
          <Icon name="home" size={24}
            color={activeTab === 'Home' ? '#3b82f6' : 'gray'} />
          <Text style={activeTab === 'Home' ? styles.activeText : styles.text}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Map');
          }}
        >
          <Icon name="location-on" size={24}
            color={activeTab === 'Map' ? '#3b82f6' : 'gray'} />
          <Text style={activeTab === 'Map' ? styles.activeText : styles.text}>
            Map
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Report');
            navigation.navigate('Report');
          }}
        >
          <Icon name="report" size={24}
            color={activeTab === 'Report' ? '#3b82f6' : 'gray'} />
          <Text style={activeTab === 'Report' ? styles.activeText : styles.text}>
            Report
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Profile');
            navigation.navigate('Profile');
          }}
        >
          <Icon name="person" size={24}
            color={activeTab === 'Profile' ? '#3b82f6' : 'gray'} />
          <Text style={activeTab === 'Profile' ? styles.activeText : styles.text}>
            Profile
          </Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  map: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },

  /* HEADER (overlay) */
  header: {
    position: 'absolute',
    top: 50,
    left: 15,
    right: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    elevation: 5,
  },

  title: {
    fontWeight: '600',
  },

  /* FLOAT BUTTONS */
  floatContainer: {
    position: 'absolute',
    right: 20,
    bottom: 100,
    alignItems: 'center',
  },

  locationBtn: {
    backgroundColor: '#3b82f6',
    padding: 14,
    borderRadius: 50,
    marginBottom: 12,
    elevation: 5,
  },

  reportBtn: {
    backgroundColor: '#ef4444',
    padding: 18,
    borderRadius: 50,
    elevation: 5,
  },

  /* BOTTOM NAV */
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
  },

  navItem: {
    alignItems: 'center',
  },

  text: {
    fontSize: 12,
    color: 'gray',
  },

  activeText: {
    fontSize: 12,
    color: '#3b82f6',
  },
});