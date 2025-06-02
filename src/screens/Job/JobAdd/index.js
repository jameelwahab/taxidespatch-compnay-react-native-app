import { View, Text } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'

const JobAdd = ({ navigation }) => {
  return (
    <RootView>
      <MyHeader  title='Add Job' />
      <Flex flex={1}>
        
      </Flex>
    </RootView>
  )
}

export default JobAdd