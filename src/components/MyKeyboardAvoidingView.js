import React from 'react'
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';


const MyKeyboardAvoidingView = ({ noScrollView = false, children, keyboardVerticalOffset = 0 }) => {


  return (
    <KeyboardAwareScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 30, flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </KeyboardAwareScrollView>
  )
}

export default MyKeyboardAvoidingView