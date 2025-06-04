import { View, Text, TouchableOpacity, Pressable } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import StatView from '../../../components/StatView'
import { __styles } from './__styles'
import { colors, icons } from '../../../utils'

const JobDetail = ({ navigation }) => {
  return (
    <RootView paddingHorizontal={0}>
      <MyHeader title='Job Overview' />
      <Flex flex={1}>
        {/* <Title>Job Overview</Title> */}
        <View style={__styles.taskView}>
          <StatView title={"Reference"} value={"Ava Thompson"} />
          <StatView title={"Fare"} value={"£250"} />
          <StatView title={"Date"} value={"May 25, 2025"} />
          <StatView borderWidth={0} uppercase title={"Time"} value={"06:30 PM"} />
        </View>
        <Row marginTop={10} paddingHorizontal={10}>
          <Title>{"Routes"}</Title>
        </Row>
        <Flex mt={5}>
          {taskslist.map((item, index) => {
            return (
              <View>
                <Pressable
                  style={[__styles.taskView, { padding: 10, backgroundColor: colors.lightBG }]} >

                  <Row>
                    <Flex style={__styles.leftBox} flex={1}>
                      <Flex flex={1}>
                        <Regular fontFamily='B'>{item?.time}</Regular>
                        <Description >{item?.date}</Description>
                      </Flex>

                      {/* <Pressable
                      style={{ height: 20, width: 20, backgroundColor: colors.primaryLight, borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
                      {icons.drag(colors.primary, 18)}
                    </Pressable> */}


                    </Flex>
                    <Flex flex={3} style={__styles.rightBox} >
                      <Row alignItems="center">
                        <Flex flex={1}>
                          <Title style={{ textTransform: "capitalize" }} >{item?.type}</Title>
                        </Flex>
                        <Row alignItems="center">
                          {icons.person(colors.icon, 12)}
                          <Flex ml={2}>
                            <Regular fontFamily='M' >{item?.person}</Regular>
                          </Flex>
                        </Row>
                      </Row>
                      {item?.phone &&
                        <Flex mt={2}>
                          <Row alignItems="center">
                            {icons.phoneFilled(colors.primary, 12)}
                            <Flex ml={3}>
                              <Regular fontFamily='B' color={colors.primary} >{item?.phone}</Regular>
                            </Flex>
                          </Row>
                        </Flex>}
                      <Flex mt={2}>
                        <Regular>{item?.address}</Regular>
                      </Flex>

                      {/* <Row alignItems="center" marginTop={10}>
                    <Flex>
                      <TouchableOpacity onPress={() => navigation.navigate(routes?.addLocation)}>
                        <Row alignItems="center">
                          {icons.edit2(colors.primary, 15)}
                          <Flex ml={2}>
                            <Regular color={colors.primary}>{"Edit"}</Regular>
                          </Flex>
                        </Row>
                      </TouchableOpacity>
                    </Flex>

                    <Flex ml={15} >
                      <TouchableOpacity>
                        <Row alignItems="center">
                          {icons.trashFilled(colors.primary, 15)}
                          <Flex ml={2}>
                            <Regular color={colors.primary}>{"Remove"}</Regular>
                          </Flex>
                        </Row>
                      </TouchableOpacity>
                    </Flex>
                  </Row> */}
                    </Flex>
                  </Row>
                </Pressable>
                {((taskslist.length-1)!=index) &&
                <Row marginTop={5} marginBottom={5} justifyContent="center">
                  {icons.down(colors.icon)}</Row>}
              </View>
            )
          })}
        </Flex>
      </Flex>
    </RootView>
  )
}

export default JobDetail


const taskslist = [
  {
    type: "pickup",
    person: 2,
    address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
    date: "May 29",
    time: "09:30 PM",
    phone: "+44 20 7123 4567"
  },
  {
    type: "pickup",
    person: 1,
    address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
    date: "May 29",
    time: "10:00 PM"
  },
  {
    type: "drop",
    person: 2,
    address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
    date: "May 30",
    time: "12:00 PM"
  }
]