import { View, Text, ScrollView } from 'react-native'
import React, { useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import SelectionView from '../../../components/SelectionView'
import { colors, icons } from '../../../utils'
import { MyButton } from '../../../components/Buttons'
import { Regular, Title } from '../../../components/Typography'

const LocationAdd = ({ navigation }) => {
  const [type, setType] = useState({ title: "Pickup", value: "pickup" });
  const [tasks, Tasks] = useState(taskslist)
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
          <MyInputs
            label={"Location"}
            rightIcon={() => icons.location(colors.primary)}
          />

          <MyInputs
            label={"No. of Pessengers"}
          />

          {type?.value == "pickup" &&
            <MyInputs
              label={"Pickup Time"}
              rightIcon={() => icons.clock(colors.primary)}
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

