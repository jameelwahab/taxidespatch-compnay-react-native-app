import { View, Text } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'
import { IconsBtnWithTitle } from '../../../components/Buttons'
import routes from '../../../navigations/routes'
import { icons } from '../../../utils'
import { colors } from 'react-native-swiper-flatlist/src/themes'

const JobList = ({ navigation }) => {
  return (
    <RootView isInBottomTab>
      <MyHeader showDrawer hideBackButton title='Jobs' />
      <Flex flex={1}>
        <Flex flex={1}>

        </Flex>



        <IconsBtnWithTitle
          handlePress={() => navigation.navigate(routes?.addJob, { type: "add" })}
          icon={() => icons.plus(colors.white)}
          title="Add Job"
        />
      </Flex>
    </RootView>
  )
}

export default JobList