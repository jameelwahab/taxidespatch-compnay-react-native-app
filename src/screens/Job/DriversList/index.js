import { View, Text } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'

const DriversList = () => {
  return (
    <RootView>
      <MyHeader title='Select Driver' />
      <Flex flex={1}>
        
      </Flex>
    </RootView>
  )
}

export default DriversList