import { View, Text, ScrollView, useWindowDimensions, FlatList } from 'react-native'
import React, { useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import { MyButton } from '../../../components/Buttons'
import PhoneInput from '../../../components/PhoneInput'
import { colors, icons } from '../../../utils'
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { Title } from '../../../components/Typography'
import { __styles } from './__styles'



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
      <View style={{ width }}>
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
            <MyButton title='NEXT'
              handlePress={() => onNextSlide()}
            />
          </Flex>

        </ScrollView>
      </View>
    )
  }


const __renderLocation = ()=>{
  return(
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