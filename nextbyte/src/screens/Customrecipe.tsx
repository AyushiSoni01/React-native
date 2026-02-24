import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { Picker } from '@react-native-picker/picker';
import { vegetables } from '../recipeList';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { recipeDdata } from '../api/nvidiaapi';
import Skeletonloading from '../components/Skeletonloading';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RecipeStackParamList } from '../components/Stacknavigation';
import AnimationLoading from '../components/AnimationLoading';

const Customrecipe = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RecipeStackParamList>>();
  // const {width, height} = useWindowDimensions()
  const [loading, setLoading] = useState(false);
  const [cards, setCards] = useState([
    { id: Date.now(), item: 'Tomato', qty: 1 },
  ]);

  // Add new card
  const addCard = () => {
    setCards(prev => [...prev, { id: Date.now(), item: 'Tomato', qty: 1 }]);
  };

  // Update item
  const updateItem = (id: any, value: any) => {
    setCards(prev => prev.map(c => (c.id === id ? { ...c, item: value } : c)));
  };

  // Update quantity
  const changeQty = (id: any, delta: any) => {
    setCards(prev =>
      prev.map(c =>
        c.id === id ? { ...c, qty: Math.max(0, c.qty + delta) } : c,
      ),
    );
  };

  // Delete a Card
  const dltCard = (id: any) => {
    setCards(prev => {
      if (prev.length <= 1) return prev;
      return prev.slice(0, -1);
    });
  };

  // Fetch recipe from api
  const getRecipe = async () => {
    setLoading(true);
    const ingredients = cards.map(card => ({
      vegetable: card.item,
      quantity: card.qty,
    }));
    const recipe = await recipeDdata(ingredients);
    // console.log(recipe);

    // setTimeout(() => {
    //   setLoading(false)
    // }, 5000)
    setLoading(false);

    // const arr = ['tomato bharta', 'aloo tamatar']
    // return arr
    return recipe;
  };

  return (
    <ScrollView style={{ paddingHorizontal: 15 }}>
      <View>
        {cards.map(card => (
          <View key={card.id} style={styles.card}>
            <Text style={styles.title}>Choose Ingredient</Text>

            <View style={styles.row}>
              <View style={styles.pickerWrapper}>
                <Picker
                  selectedValue={card.item}
                  onValueChange={val => updateItem(card.id, val)}
                  style={{ color: '#0e751a' }}
                >
                  {vegetables.map(veg => (
                    <Picker.Item
                      key={veg.id}
                      label={veg.label}
                      value={veg.value}
                    />
                  ))}
                </Picker>
              </View>

              <View style={styles.container}>
                <Pressable
                  onPress={() => changeQty(card.id, -1)}
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons name="remove" size={20} color="#fff" />
                </Pressable>

                <View style={styles.valueBox}>
                  <Text style={styles.valueText}>{card.qty}</Text>
                </View>

                <Pressable
                  onPress={() => changeQty(card.id, 1)}
                  style={({ pressed }) => [
                    styles.button,
                    pressed && styles.pressed,
                  ]}
                >
                  <Ionicons name="add" size={20} color="#fff" />
                </Pressable>
              </View>
            </View>
          </View>
        ))}

        {/* ADD CARD BUTTON */}
        <Pressable
          onPress={addCard}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
        >
          <Ionicons name="add-circle" size={26} color="#58CC02" />
          <Text style={styles.addText}>Add Ingredient</Text>
        </Pressable>

        {/* DELETE CARD BUTTON */}
        {cards.length > 1 && (
          <Pressable
            onPress={dltCard}
            style={({ pressed }) => [
              styles.dltButton,
              pressed && styles.pressed,
            ]}
          >
            <Ionicons name="remove-circle-outline" size={26} color="#FF4B4B" />
            <Text style={styles.dltText}>Remove Ingredient</Text>
          </Pressable>
        )}

        {/* FETCH RECIPE BUTTON */}
        <Pressable
          onPress={() => {
            setLoading(true);
            setTimeout(async () => {
              const response = await getRecipe();
              setLoading(false);
              navigation.navigate('RecipeResult', {
                screen: 'Videos',
                params: { response },
              });
            }, 2000);
          }}
          style={({ pressed }) => [
            styles.entrButton,
            pressed && styles.pressed,
          ]}
        >
          <Ionicons name="send" size={22} color="#4b6cff" />
          <Text style={styles.entrText}>Get Recipe</Text>
        </Pressable>
      </View>

      <View>{loading && <AnimationLoading visible={loading} />}</View>
    </ScrollView>
  );
};

export default Customrecipe;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#E8FAD7',
    borderRadius: 18,
    padding: 16,
    borderWidth: 3,
    borderColor: '#58CC02',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    width: '100%',
    marginBottom: 12,
  },

  title: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2B7A0B',
    marginBottom: 10,
  },

  /* Row layout */
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },

  /* Picker takes remaining space */
  pickerWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#A7E163',
    overflow: 'hidden',
    marginRight: 10,
    color: 'green',
  },

  /* Counter auto-sizes */
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  button: {
    backgroundColor: '#58CC02',
    padding: 10,
    borderRadius: 14,
    elevation: 4,
  },

  pressed: {
    transform: [{ scale: 0.92 }],
    opacity: 0.8,
  },

  valueBox: {
    backgroundColor: '#E8FAD7',
    marginHorizontal: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#58CC02',
    minWidth: 36,
    alignItems: 'center',
  },

  valueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0b7a0b',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#58CC02',
    backgroundColor: '#F5FFE9',
  },

  dltButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#FF4B4B',
    backgroundColor: '#ffe9e9',
  },

  entrButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: '#4b54ff',
    backgroundColor: '#e9edff',
  },

  addText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#2B7A0B',
    fontSize: 16,
  },

  dltText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#FF4B4B',
    fontSize: 16,
  },

  entrText: {
    marginLeft: 8,
    fontWeight: 'bold',
    color: '#4b6cff',
    fontSize: 16,
  },
});
