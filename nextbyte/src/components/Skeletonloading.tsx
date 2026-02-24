import 'react-native-reanimated';
import { StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import React from 'react';
import Skeleton from 'react-native-reanimated-skeleton';

type SkeletonLoadingProps = {
  loading: boolean;
};

const Skeletonloading = ({ loading }: SkeletonLoadingProps) => {
      console.log('Skeletonloading rendered, loading =', loading);
      const {width} = useWindowDimensions()
  if (!loading) return null;

  return (
<Skeleton
  isLoading={loading}
  containerStyle={styles.container}
  boneColor='#D1D5DB'
  layout={[
    {
      key: 'cover',
      width: width-60,
      height: 220,
      borderRadius: 16,
      marginBottom: 12,
      marginTop: 12,
    },
    {
        key: 'title',
        width : 200,
        height: 14,
        borderRadius: 12,
        marginBottom :10,
    },
    {
        key: 'description',
        width : width-80,
        height: 14,
        borderRadius: 12,
        // marginBottom :10,
    }
  ]}
>
</Skeleton>

  );
};

export default Skeletonloading;

const styles = StyleSheet.create({
  container: {
    height: 290,        
    width: 200,
    paddingHorizontal: 10,
    marginTop: 15,
    justifyContent : 'center',
    // backgroundColor : 'yellow',
  },
});
