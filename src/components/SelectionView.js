import { View, Text, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import { Regular, Title } from './Typography'
import { colors } from '../utils'
import { Flex, Row } from '../UIComponents/FlexViews'

const SelectionView = ({ label, list, onPress, value }) => {
  return (
    <Row alignItems="center" marginTop={15}>
      <Flex flex={1} >
        <Regular fontFamily='B'>{label}</Regular>
      </Flex>
      <View style={signupStyle.genderView}>
        {list.map((x, i) =>
          <>
            <Pressable
              onPress={() => onPress?.(x)}
              style={[
                signupStyle.genderOption,
                {
                  backgroundColor: x?.value == value?.value
                    ? colors.primary
                    : null,
                },
              ]}>
              <Regular fontFamily={x?.value == value?.value ? 'B' : 'M'} color={x?.value == value?.value ? '#fff' : '#000'} >{x?.title}</Regular>
            </Pressable>
            {/* <View style={{ width: 1, backgroundColor: colors.text, height: 32 }} /> */}
          </>
        )}

      </View>
    </Row >
  )
}

export default SelectionView

const signupStyle = StyleSheet.create({

  genderView: {
    backgroundColor: colors.inputView,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.2,
    borderColor: colors.primary + "99",
    borderRadius: 10,
    padding: 2,
  },
  genderOption: {
    margin: 2,
    paddingVertical: 5,
    width: 80,
    borderRadius: 9,
    alignItems: 'center',
  },
});