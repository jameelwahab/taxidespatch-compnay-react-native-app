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

const LocationAdd = ({ navigation }) => {
  const [type, setType] = useState({ title: "Pickup", value: "pickup" });

  return (
    <RootView>
      <MyHeader />
      <Flex flex={1}>
        <ScrollView>
          <SelectionView
            label="Select Purpose"
            value={type}
            onPress={(val) => setType(val)}
            list={[{ title: "Pickup", value: "pickup" }, { title: "Drop", value: "drop" },]}
          />

          {/* {type?.value == "pickup" && */}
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
          {/* } */}

          <MyInputs
            label={"Location"}
            rightIcon={() => icons.location(colors.primary)}
          />

          <MyInputs
            label={"No. of Pessengers"}
          />

          {type?.value == "pickup" &&
            <PhoneInput
              label="Phone Number"
              placeholder="301XXXXXXX"
            />}



          <Flex mt={10} >
            <MyButton title='Add'
              handlePress={() => navigation.goBack()}
            />
          </Flex>


        </ScrollView>

      </Flex>
    </RootView>
  )
}

export default LocationAdd

