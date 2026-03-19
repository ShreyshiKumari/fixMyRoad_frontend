import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'


export default function FancyCards() {
  return (
    <View>
      <Text style={styles.headingText}>Trending places</Text>
        <View style={[styles.card,styles.cardElevator]}></View>
    <Image></Image>
    </View>
  )
}

const styles = StyleSheet.create({
    headingText:{},
    card:{},
    cardElevator:{}
})