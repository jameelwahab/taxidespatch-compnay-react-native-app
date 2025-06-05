import { View, Text, ScrollView, useWindowDimensions, FlatList, Pressable, TouchableOpacity } from 'react-native'
import React, { useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import { MyButton } from '../../../components/Buttons'
import PhoneInput from '../../../components/PhoneInput'
import { colors, icons } from '../../../utils'
import { SwiperFlatList } from 'react-native-swiper-flatlist';
import { Description, Heading, Regular, Title } from '../../../components/Typography'
import { __styles } from './__styles'
import routes from '../../../navigations/routes'
import DraggableFlatList, {
  ScaleDecorator,
} from "react-native-draggable-flatlist";
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView'



const JobAdd = ({ navigation }) => {
  const ref_swiper = useRef();
  const width = useWindowDimensions().width;
  const [locationList, setLocationList] = useState(taskslist)

  const onNextSlide = () => {
    const index = ref_swiper?.current?.getCurrentIndex();
    ref_swiper?.current?.scrollToIndex({ index: 1 + index })
  }

  const informationView = () => {
    return (
      <View style={{ width, flex: 1, paddingHorizontal: 10 }}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <MyInputs
            label="Refernce Name"
            placeholder="John..."
          />

          <MyInputs
            label="Detail"
            placeholder="Any instruction or detail about job"
          />


          <MyInputs
            label="Fare"
            isNumber={true}
            placeholder="200..."
            rightIcon={() => icons?.pound(colors.primary, 15)}

          />
          {/* 
          <PhoneInput
            label="Phone Number"
            placeholder="301XXXXXXX"
          /> */}





          <Flex mt={10}>
            <Title fontFamily='B' style={{ marginVertical: 5 }} >{"Job Routes"}</Title>
          </Flex>

        </ScrollView>
      </View>
    )
  }


  const footerView = () => {
    return (
      <View style={{ paddingHorizontal: 10 }}>
        <Pressable
          onPress={() => navigation.navigate(routes?.addLocation)}
          style={__styles.addView}>
          {icons.plus(colors.primary)}
          <Title color={colors.primary} >{"Add Route"}</Title>
        </Pressable>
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

  const routeView = (index, isActive) => {
    return (
      <View style={{ width: 40, marginRight: 5, alignItems: "center" }} >
        <View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0 && !isActive) ? colors.white : colors.icons, flex: 1 }} />
        <View style={{ height: 10, width: 10, borderRadius: 10 / 2, backgroundColor: colors.icons, alignItems: "center", justifyContent: "center" }} >
          <View style={{ height: 5, width: 5, borderRadius: 5 / 2, backgroundColor: colors.white }} />
        </View>
        <View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1) && !isActive) ? colors.white : colors.icons, flex: 1 }} />
      </View>
    )
  }

  const __renderItem = ({ item, getIndex, isActive, drag }) => {
    return (
      <ScaleDecorator>
        <Row>
          {/* {routeView(getIndex(), isActive)} */}
          <Flex flex={1}>
            <Pressable
              style={[__styles.taskView, { backgroundColor: isActive ? colors.lightBG : colors.lightBG }]} >

              <Row>
                <Flex style={__styles.leftBox} flex={1}>
                  <Flex flex={1}>
                    <Regular fontFamily='B'>{item?.time}</Regular>
                    <Description >{item?.date}</Description>
                  </Flex>

                  <Pressable
                    onLongPress={drag}
                    style={{ height: 20, width: 20, backgroundColor: colors.primaryLight, borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
                    {icons.drag(colors.primary, 18)}
                  </Pressable>


                </Flex>
                <Flex flex={3} style={__styles.rightBox} >
                  <Row alignItems="center">
                    <Flex flex={1}>
                      <Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>
                    </Flex>
                    <Row alignItems="center">
                      {icons.person(colors.icon, 12)}
                      <Flex ml={2}>
                        <Regular fontFamily='M' >{item?.person}</Regular>
                      </Flex>
                    </Row>

                     <Row style={{marginLeft:10}} alignItems="center">
                      {icons.luggage(colors.icon, 12)}
                      <Flex ml={2}>
                        <Regular fontFamily='M' >{item?.bags}</Regular>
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

                  <Row alignItems="center" marginTop={10}>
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
                  </Row>
                </Flex>
              </Row>
            </Pressable>
          </Flex>
        </Row>
      </ScaleDecorator>
    )
  }

  const seprator = (...extra) => {
    console.log(extra, "extra")
    return (
      <View>
        <Row marginTop={10} justifyContent="center">
          {icons.down(colors.icon)}</Row>
      </View>
    )
  }

  const rightView = () => {
    return (
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{ backgroundColor: colors.primary, borderRadius: 5, paddingHorizontal: 15, paddingVertical: 5 }} >
        <Regular fontFamily='B' color={colors.white}>SAVE</Regular>
      </TouchableOpacity>
    )
  }
  return (
    <RootView paddingHorizontal={0}  >
      <Flex flex={1} >
        <View style={{ paddingHorizontal: 10 }}>
          <MyHeader title='Add Job' rightView={rightView} />
        </View>
        <Flex flex={1} >

          <DraggableFlatList
            data={locationList}
            keyExtractor={(item) => item.address}
            onDragEnd={({ data }) => setLocationList(data)}
            // ItemSeparatorComponent={seprator}
            renderItem={__renderItem}
            ListHeaderComponent={informationView()}
            ListFooterComponent={footerView()}
          />

        </Flex>
      </Flex>
    </RootView>
  )
}

export default JobAdd

const taskslist = [
  {
    type: "pickup",
    person: 2,
    bags: 2,
    address: "Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan",
    date: "May 29",
    time: "09:30 PM",
    phone: "+44 20 7123 4567"
  },
  {
    type: "pickup",
    person: 1,
    bags: 0,
    address: "Scheme 2 Farid Town, Sahiwal, Pakistan",
    date: "May 29",
    time: "10:00 PM"
  },
  {
    type: "drop",
    person: 2,
    bags: 2,
    address: "M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan",
    date: "May 30",
    time: "12:00 PM",
    estimatedTime:120
  }
]