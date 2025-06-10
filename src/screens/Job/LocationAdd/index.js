import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import SelectionView from '../../../components/SelectionView'
import { colors, icons } from '../../../utils'
import { MyButton } from '../../../components/Buttons'
import { Regular, Title } from '../../../components/Typography'
import PhoneInput from '../../../components/PhoneInput'
import MyCheckBox from '../../../components/MyCheckBox'
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView'

const LocationAdd = ({ navigation }) => {
  const [type, setType] = useState({ title: "Pickup", value: "pickup" });
  const [babyChair, setBabyChair] = useState(false)
  const [wheelChair, setWheelChair] = useState(false)

  return (
    <RootView>
      <MyHeader />
      <Flex flex={1}>
        <MyKeyboardAvoidingView>
          <SelectionView
            label="Select Purpose"
            value={type}
            onPress={(val) => setType(val)}
            list={[{ title: "Pickup", value: "pickup" }, { title: "Drop", value: "drop" },]}
          />

          <MyInputs
            label={"Location"}
            rightIcon={() => icons.location(colors.primary)}
          />



          {type?.value == "pickup" ?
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
            </Row> :
            <Flex flex={1}>
              <MyInputs
                label="Estimated Time"
                placeholder="120 mins"
                rightIcon={() => icons.clock(colors.primary)}
              />
            </Flex>

          }


          <MyInputs
            label={"No. of Pessengers"}
            isNumber={true}
          />


          {type?.value == "pickup" &&
            <MyInputs
              label={"No. of Luggages"}
              isNumber={true}
            />}


          {type?.value == "pickup" &&
            <PhoneInput
              label="Phone Number"
              placeholder="301XXXXXXX"
            />}

          {type?.value == "pickup" &&
            <>
              <Flex mt={20}  >
                <Row alignItems="center" paddingHorizontal={1}>
                  <Flex flex={1}>
                    <Row alignItems="center">
                      {icons.babyseat(colors.primary, 22)}
                      <Flex ml={10}>
                        <Title fontFamily='B'>Baby Chair</Title>
                      </Flex>
                    </Row>
                  </Flex>
                  <View style={{ paddingRight: 10 }}>
                    <MyCheckBox
                      value={babyChair}
                      onPress={() => setBabyChair(val => !val)}
                      pb={0} />
                  </View>
                </Row>

              </Flex>

              <Flex mt={20}>
                <Row alignItems="center" paddingHorizontal={1}>
                  <Flex flex={1}>
                    <Row alignItems="center">
                      {icons.wheelChair(colors.primary, 22)}
                      <Flex ml={10}>
                        <Title fontFamily='B'>Wheel Chair</Title>
                      </Flex>
                    </Row>
                  </Flex>
                  <View style={{ paddingRight: 10 }}>
                    <MyCheckBox pb={0}
                    value={wheelChair}
                      onPress={() => setWheelChair(val => !val)}
                     />
                  </View>
                </Row>
              </Flex>
            </>
          }
          <MyInputs
            label={"Notes"}
            multiline={true}
          />




          <Flex mt={10} >
            <MyButton title='Add'
              handlePress={() => navigation.goBack()}
            />
          </Flex>


        </MyKeyboardAvoidingView >

      </Flex >
    </RootView >
  )
}

export default LocationAdd

