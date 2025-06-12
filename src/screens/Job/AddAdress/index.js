import { View, Text } from 'react-native'
import React from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView'

const AddAdress = () => {
  return (
    <RootView>
      <MyHeader title='Address' />
      <MyKeyboardAvoidingView>

      </MyKeyboardAvoidingView>
    </RootView>
  )
}

export default AddAdress