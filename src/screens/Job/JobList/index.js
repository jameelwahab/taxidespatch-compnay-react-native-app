import { View, Text } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'

const JobList = ({ navigation }) => {
  return (
    <RootView>
      <MyHeader showDrawer hideBackButton title='Rides' />
      <Flex flex={1}>

      </Flex>
    </RootView>
  )
}

export default JobList