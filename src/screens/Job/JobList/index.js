import { View, Text, FlatList, Pressable } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { IconsBtnWithTitle } from '../../../components/Buttons'
import routes from '../../../navigations/routes'
import { colors, icons } from '../../../utils'
import { __styles } from './__styles'
import { Description, Regular, Title } from '../../../components/Typography'

const JobList = ({ navigation }) => {

  const __renderItem = ({ item, index }) => {
    return (
      <Pressable
        onPress={() => navigation.navigate(routes?.jobDetail)}
        style={__styles.taskView}>
        <Row alignItems="center">
          <Flex flex={1}>
            <Regular color={colors.primary} fontSize={16} fontFamily='S'  >{item?.referene}</Regular>
            <Description>{item?.phone}</Description>
          </Flex>
          <Flex>
            <Title color={colors.primary} >£{item?.price}</Title>
          </Flex>
        </Row>

        <Row marginTop={10}>




          <View style={__styles.chip} >

            <Row alignItems="center">
              {icons.calendar(colors.icons, 12)}
              <Flex ml={2}>
                <Description color={colors.icons}   >{item?.date}, {item?.time}</Description>
              </Flex>
            </Row>
          </View>

          {/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}



          <View style={__styles.chip} >
            <Row alignItems="center">
              {icons.person(colors.icons, 12)}
              <Flex ml={2}>
                <Description color={colors.icons}   >{item?.person}</Description>
              </Flex>
            </Row>
          </View>

          {/* <Flex alignItems="center" justifyContent="center">
            <View style={{ width: 3, height: 3, borderRadius: 3 / 2, backgroundColor: colors.icons }} />
          </Flex> */}


          <View style={__styles.chip} >
            <Row alignItems="center">
              {icons.location(colors.icons, 12)}
              <Flex ml={2}>
                <Description color={colors.icons}   >{item?.locations}</Description>
              </Flex>
            </Row>
          </View>


          <Flex flex={1} alignItems="flex-end">

            <Description underlined color={colors.primary}>View Detail</Description>

          </Flex>



        </Row>
      </Pressable >
    )
  }

  return (
    <RootView isInBottomTab paddingHorizontal={0} >
      <MyHeader showDrawer hideBackButton title='Jobs' />
      <Flex flex={1}>
        <Flex flex={1}>

          <FlatList
            data={referene}
            renderItem={__renderItem}
            showsVerticalScrollIndicator={false}
          />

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

const referene = [
  {
    referene: "Liam Carter",
    date: "May 29",
    time: "09:30 PM",
    phone: "+44 12 2324 6723",
    person: 2,
    locations: 2,
    bag: 1,
    price: 80
  },
  {
    referene: "Ava Thompson",
    date: "Feb 05",
    time: "01:30 PM",
    phone: "+44 10 0294 2048",
    person: 1,
    locations: 5,
    bag: 1,
    price: 150
  },
  {
    referene: "Samir Taylor",
    date: "May 30",
    time: "11:30 AM",
    phone: "+44 23 2238 1039",
    person: 5,
    locations: 2,
    bag: 2,
    price: 250,
    estimated: 120
  }
]