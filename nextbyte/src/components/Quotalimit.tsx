import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

const LimitView = ({ limit }: { limit: boolean }) => {
  return (
    <View style={styles.container}>
      {limit && (
        <View style={styles.card}>
          <LottieView
            source={require('../assets/quotalimit.json')}
            autoPlay
            loop
            style={styles.animation}
          />

          <Text style={styles.title}>Daily Limit Reached</Text>

          <Text style={styles.subtitle}>
            You’ve used all available requests for today.
            {"\n"}
            Please try again later 🙂
          </Text>
        </View>
      )}
    </View>
  );
};

export default LimitView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
  },

  card: {
    alignItems: 'center',
    padding: 20,
    borderRadius: 16,
    display : 'flex',
  },

  animation: {
    width: 300,
    height: 300,
    marginBottom: 10,
  },

  title: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    opacity: 0.7,
  },
});