import { StyleSheet, View, Modal } from 'react-native'
import React, { useState } from 'react'
import LottieView from 'lottie-react-native'

type Props = {
  visible: boolean
}

const AnimationLoading = ({ visible }: Props) => {

  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.container}>

        <LottieView 
        source={require('../assets/food.json')}
        autoPlay
        loop
        style={{ width: 180, height: 180 }}
        />

      </View>
    </Modal>
  )
}

export default AnimationLoading


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },

  video: {
    width: 150,
    height: 150,
  },

})
