import { View, Text, ScrollView, useWindowDimensions, FlatList, Pressable } from 'react-native'
import React, { useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import { MyButton } from '../../../components/Buttons'
import PhoneInput from '../../../components/PhoneInput'
import { colors, icons } from '../../../utils'
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { Regular, Title } from '../../../components/Typography'
import { __styles } from './__styles'
import routes from '../../../navigations/routes'




const JobAdd = ({ navigation }) => {
  const ref_swiper = useRef();
  const width = useWindowDimensions().width - 20;
  const [locationList, setLocationList] = useState(["2"])

  const onNextSlide = () => {
    const index = ref_swiper?.current?.getCurrentIndex();
    ref_swiper?.current?.scrollToIndex({ index: 1 + index })
  }

  const informationView = () => {
    return (
      <View style={{ width, flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <MyInputs
            label="Customer Name"
            placeholder="John..."
          />

          <PhoneInput
            label="Phone Number"
            placeholder="301XXXXXXX"
          />

          <Row>
            <Flex flex={1}>
              <MyInputs
                label="Date"
                placeholder="DD-MM-YYYY"
                rightIcon={() => icons.calendar(colors.primary)}
              />
            </Flex>
            <Flex flex={1} ml={10}>
              <MyInputs
                label="Time"
                placeholder="hh:mm"
                rightIcon={() => icons.clock(colors.primary)}
              />
            </Flex>
          </Row>



          <Flex mt={10}>
            <Regular fontFamily='B' style={{ marginVertical: 5 }} >{"Job"}</Regular>

            {taskslist.map((item, index) => {
              return (
                <Pressable
                  onPress={() => navigation.navigate(routes?.addLocation)}
                  style={__styles.taskView} >

                  <Row>
                    <Flex />
                    <Flex>
                      <Title style={{ textTransform: "capitalize" }} >{item?.type}
                        <Regular> {item?.person} persons</Regular>
                      </Title>
                      {/* <Title><Regular>No. of persons: </Regular>{item?.person}</Title> */}
                      <Regular>{item?.address}</Regular>
                    </Flex>
                  </Row>
                </Pressable>
              )
            })}

            <Pressable
              onPretaskViewss={() => navigation.navigate(routes?.addLocation)}
              style={__styles.addView}>
              {icons.plus(colors.primary)}
              <Title color={colors.primary} >{"Add Location"}</Title>
            </Pressable>


          </Flex>

        </ScrollView>
      </View>
    )
  }


  const __renderLocation = () => {
    return (
      <View style={__styles.locationRootView}>

      </View>
    )
  }
  const LoctionView = () => {
    return (
      <View style={{ width, flex: 1, }}>
        <FlatList
          data={locationList}
          renderItem={__renderLocation}
        />

      </View>
    )
  }
  return (
    <RootView>
      <MyHeader title='Add Job' />
      <Flex flex={1}>
        {informationView()}
        {/* <SwiperFlatList
        index={1}
          scrollEnabled={false}
          ref={ref_swiper}>
          {informationView()}
          {LoctionView()}
        </SwiperFlatList> */}

      </Flex>
    </RootView>
  )
}

export default JobAdd

const taskslist = [
  {
    type: "pickup",
    person: 2,
    address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
  },
  {
    type: "pickup",
    person: 1,
    address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
  },
  {
    type: "drop",
    person: 2,
    address: "M3MQ+PFR، Naiki Midhali Road, Sahiwal, Pakistan",
  }
]