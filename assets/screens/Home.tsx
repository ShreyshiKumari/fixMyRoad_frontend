import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  TextInput,
  SafeAreaView
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Home({ navigation }: any) {

  const [activeTab, setActiveTab] = useState('Home');

  return (
    <SafeAreaView style={styles.safe}>

      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <Image
            source={require('../image/Logo1.jpg')}
            style={styles.logo}
          />
          <Text style={styles.headerText}>🔔 Notification</Text>
        </View>

        
        <TextInput
          placeholder="Search..."
          style={styles.search}
        />

        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Map Preview</Text>

          <Image
            source={require('../image/Map.png')}
            style={styles.map}
          />

          <TouchableOpacity
            style={styles.mapBtn}
            onPress={() => navigation.navigate('Map')}
          >
            <Text style={styles.mapBtnText}>View Full Map</Text>
          </TouchableOpacity>
        </View>

        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Actions</Text>

          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: '#ef4444' }]}
              onPress={() => navigation.navigate('Report')}
            >
              <Text style={styles.actionText}>Report Damage</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: '#3b82f6' }]}
              onPress={() => navigation.navigate('Track')}
            >
              <Text style={styles.actionText}>Track Complaint</Text>
            </TouchableOpacity>
          </View>
        </View>

        
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Statistics</Text>

          <View style={styles.row}>
            <Text>Complaints: 24</Text>
            <Text>Resolved: 18</Text>
          </View>
        </View>

      </View>

  
      <View style={styles.bottomNav}>

        
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Home');
            navigation.navigate('Home');
          }}
        >
          <Icon
            name="home"
            size={24}
            color={activeTab === 'Home' ? '#3b82f6' : 'gray'}
          />
          <Text style={activeTab === 'Home' ? styles.activeText : styles.text}>
            Home
          </Text>
        </TouchableOpacity>

      
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => {
            setActiveTab('Map');
            navigation.navigate('Map');
          }}
        >
          <Icon
            name="location-on"
            size={24}
            color={activeTab === 'Map' ? '#3b82f6' : 'gray'}
          />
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
          <Icon
            name="report"
            size={24}
            color={activeTab === 'Report' ? '#3b82f6' : 'gray'}
          />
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
          <Icon
            name="person"
            size={24}
            color={activeTab === 'Profile' ? '#3b82f6' : 'gray'}
          />
          <Text style={activeTab === 'Profile' ? styles.activeText : styles.text}>
            Profile
          </Text>
        </TouchableOpacity>

      </View>

    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },

  container: {
    flex: 1,
    padding: 40,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 35,
  },

  logo: {
    width: 40,
    height: 40,
  },

  headerText: {
    fontSize: 16,
    fontWeight: '500',
  },

  search: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 35,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 35,
    elevation: 2,
  },

  cardTitle: {
    fontWeight: '600',
    marginBottom: 20,
  },

  map: {
    width: '100%',
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },

  mapBtn: {
    backgroundColor: '#3b82f6',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  mapBtnText: {
    color: '#fff',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  actionBtn: {
    padding: 12,
    borderRadius: 8,
    width: '48%',
    alignItems: 'center',
  },

  actionText: {
    color: '#fff',
    fontWeight: '500',
  },

  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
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