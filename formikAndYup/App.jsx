import { ScrollView, StyleSheet, View, Text } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Basic from './components/Basic';

const App = () => {
  return (
    <SafeAreaView>
      <Basic />
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({

});
