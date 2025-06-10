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
import CounterView from '../../../components/CounterView'
import { Formik } from "formik"

const LocationAdd = ({ navigation }) => {
  const [type, setType] = useState({ title: "Pickup", value: "pickup" });

  return (
    <RootView>
      <MyHeader />
      <Flex flex={1}>
        <MyKeyboardAvoidingView>
          <Formik
            initialValues={{
              type: { title: "Pickup", value: "pickup" },
            }}
            onSubmit={() => navigation.navigate(routes.drawer)}
          >
            <SelectionView
              label="Select Purpose"
              value={type}
              onPress={(val) => setType(val)}
              list={[{ title: "Pickup", value: "pickup" }, { title: "Drop", value: "drop" },]}
            />

            <MyInputs
              label={type?.value == "pickup" ? "Pickup Address" : "Drop off Location"}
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
              </Row> : null}

            {/* {type?.value == "pickup" &&
            <MyInputs
              label={"No. of Pessengers"}
              isNumber={true}
            />} */}

            <Label>Pessengers</Label>
            <CounterView label="Adults" />
            <CounterView label="Childs" />
            {/* <SelectionView/> */}

            {type?.value == "pickup" &&
              <MyInputs
                label={"No. of Handbags"}
                isNumber={true}
              />}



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


            <MyInputs
              label={"Notes"}
              multiline={true}
            />




            <Flex mt={10} >
              <MyButton title='Add'
                handlePress={() => navigation.goBack()}
              />
            </Flex>
          </Formik>

        </MyKeyboardAvoidingView >

      </Flex >
    </RootView >
  )
}

export default LocationAdd

