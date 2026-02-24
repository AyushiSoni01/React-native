import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useContext } from 'react'
import { recipeDdata } from '../api/nvidiaapi'
import VideoComponent from '../components/VideoComponent'
import { BookmarkContext } from '../components/BookmarkProvider'

const Bookmarks = () => {

  const context = useContext(BookmarkContext)  

  return (
    <View style={{padding: 20}}>
      <VideoComponent videos={context?.bookmarks ?? []}/>
    </View>
  )
}

export default Bookmarks

const styles = StyleSheet.create({})