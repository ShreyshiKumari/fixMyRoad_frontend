import { StyleSheet, Text, View,ScrollView } from 'react-native'
import React from 'react'

export default function ElevatorCards() {
  return (
    <View>
        
      <Text style={styles.headingText}>Elevator Cards</Text>
    <ScrollView horizontal={true} style={styles.container}>
        <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
         <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
         <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
         <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
         <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
         <View style={[styles.card,styles.cardElevator]}>
            <Text>
            hello
            </Text>
        </View>
    </ScrollView>
    
    </View>
  )
}

const styles = StyleSheet.create({
     headingText: {
        fontSize:24,
        fontWeight:'bold',
        paddingHorizontal: 8
    },
    card:{
        flex: 1,
        alignItems:'center',
        justifyContent:'center',
width:100,
height:100,
borderRadius:4,
margin:8
    },
    container:{
padding:8
    },
    cardElevator:{
        backgroundColor:'#99acc3',
        elevation:4,
        shadowOffset:{
            width: 1,
            height: 1
        },
        shadowColor:'#eb2334',
        shadowOpacity:0.2,
        shadowRadius:2
    }
})