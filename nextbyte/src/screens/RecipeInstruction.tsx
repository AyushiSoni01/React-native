import { StyleSheet, Text, View, Pressable } from 'react-native';
import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Stackparams } from '../components/RecipeResnavigation';

type Props = NativeStackScreenProps<Stackparams, 'Instructions'>;

const RecipeInstruction = ({ navigation }: Props) => {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => navigation.navigate('Videos', {response : []})}
        style={({ pressed }) => [
          styles.instructions,
          pressed && styles.btnpress,
        ]}
      >
        <Text style={styles.text}>Videos</Text>
      </Pressable>
    </View>
  );
};

export default RecipeInstruction;

const styles = StyleSheet.create({
    container : {
        paddingHorizontal : 20,
    },

  instructions: {
    height: 50,
    width: 200,
    backgroundColor: '#088d1c',
    padding: 10,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    marginTop : 20,
  },

  btnpress: {
    transform: [{ scale: 0.92 }],
    opacity: 0.8,
  },

  text: {
    fontSize: 17,
    fontWeight: 'bold',
    color: 'white',
  },
});
