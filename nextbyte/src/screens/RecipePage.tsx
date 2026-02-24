import { StyleSheet, Text, View, ScrollView, Pressable } from 'react-native';
import React, { useEffect, useState } from 'react';
import { RecipeStackParamList } from '../components/Stacknavigation';
import { RouteProp } from '@react-navigation/native';
import VideoComponent from '../components/VideoComponent';
import { fetchRecipeVideos } from '../api/youtubeapi';
import { RecipeVideo } from '../api/youtubeapi';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Skeletonloading from '../components/Skeletonloading';
import { SafeAreaView } from 'react-native-safe-area-context';
import Quotalimit from '../components/Quotalimit';
import { Stackparams } from '../components/RecipeResnavigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { mockVideos } from '../recipeList';

// type Props = {
//   route: NativeStackScreenProps<Stackparams, 'Videos'>;
// };

type Props = NativeStackScreenProps<Stackparams, 'Videos'>;

const RecipePage = ({ route, navigation }: Props) => {
  const { response } = route.params;
  const [videos, setVideos] = useState<RecipeVideo[]>([]);
  const [sloading, setSloading] = useState(true);
  const [quotalimit, setQuotalimit] = useState<true | false>(false);

  // console.log('ROUTE PARAMS:', route.params);
  console.log('RESPONSE:', response);
  // console.log('IS ARRAY:', Array.isArray(response));
  // console.log('TYPE', typeof(response));

  useEffect(() => {
    if (!response) return;

    const recipes =
      typeof response === 'string' ? JSON.parse(response) : response;

    const recipefunc = async () => {
      setSloading(true);
      const videos = await fetchRecipeVideos(recipes);
      console.log(videos);
      setSloading(false);
      if (videos.length <= 0) {
        setQuotalimit(true);
      } else {
        setQuotalimit(false);
      }
      setVideos(videos);
      // setVideos([]);
      // setSloading(false);
    };
    recipefunc();
  }, [response]);

  return (
    <SafeAreaView style={styles.container}>
      <Pressable
        onPress={() => navigation.navigate('Instructions')}
        style={({ pressed }) => [
          styles.instructions,
          pressed && styles.btnpress,
        ]}
      >
        <Text style={styles.text}>Instructions</Text>
      </Pressable>
      {sloading ? (
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 60,
            justifyContent: 'center',
          }}
          showsVerticalScrollIndicator={false}
        >
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeletonloading key={idx} loading />
          ))}
        </ScrollView>
      ) : quotalimit ? (
        <Quotalimit limit={quotalimit} />
      ) : (
        <View>
          {/* <VideoComponent videos={videos} /> */}
          <VideoComponent videos={mockVideos} />
        </View>
      )}
    </SafeAreaView>
  );
};

export default RecipePage;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    elevation: 10,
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
    marginLeft: 10,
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
