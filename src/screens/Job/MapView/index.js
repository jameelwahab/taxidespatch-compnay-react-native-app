import React from 'react'

import { View, Text, ImageBackground, SafeAreaView, StatusBar, TextInput } from 'react-native'
import MyBottomTabs from '../../../navigations/MyBottomTabs'
import { IconButton, MyButton } from '../../../components/Buttons'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import { colors, fonts, icons } from '../../../utils'
import MyInputs from '../../../components/MyInputs'
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView'
import RootView from '../../../components/RootView'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
const MapView = ({ navigation }) => {
  const { top, left, right, bottom } = useSafeAreaInsets();
  return (

    <View style={{ flex: 1 }}>
      <StatusBar barStyle={"dark-content"} />
      <ImageBackground
        source={require("../../../assets/temp/map.png")}
        style={{ flex: 1, }}
      >

        <View style={{ flex: 1, paddingTop: top, paddingBottom: bottom, paddingLeft: left, paddingRight: right }}>
          <Flex flex={1} mt={10} ph={10} >
            <MyKeyboardAvoidingView noScrollView>
              <Flex flex={1} >
                <Row>
                  <IconButton
                    style={{
                      height: 40, width: 40, borderRadius: 40 / 2,
                      shadowColor: "#000",
                      shadowOffset: {
                        width: 0,
                        height: 1,
                      },
                      shadowOpacity: 0.20,
                      shadowRadius: 1.41,
                      elevation: 2,
                    }}
                    icon={() => icons.back()}
                    handlePress={() => navigation.goBack()}
                  />
                  <Flex flex={1} ml={10} >
                    <TextInput
                      style={{
                        backgroundColor: colors.white,
                        borderRadius: 20,
                        height: 40,
                        shadowColor: "#000",
                        shadowOffset: {
                          width: 0,
                          height: 1,
                        },
                        shadowOpacity: 0.20,
                        shadowRadius: 1.41,
                        elevation: 2,
                        paddingHorizontal: 10,
                        fontFamily: fonts.medium
                      }}
                      placeholder='Search...'
                    />
                  </Flex>
                </Row>
              </Flex>
              <MyButton title='Confirm Location' />
            </MyKeyboardAvoidingView>
          </Flex>
        </View>
      </ImageBackground>
    </View>

  )
}

export default MapView