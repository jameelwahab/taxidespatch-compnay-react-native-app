import { View, Text, ScrollView, KeyboardAvoidingView, Platform } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const MyKeyboardAvoidingView = ({ noScrollView = false, children, keyboardVerticalOffset = 0 }) => {
  const insets = useSafeAreaInsets();
  return (
    <KeyboardAvoidingView
      // shouldRasterizeIOS={true}

      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS == "ios" ? (40 + insets.top+keyboardVerticalOffset) : 0}>
      {noScrollView ? children :
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 30 }}
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="always"
          >
            {children}
          </ScrollView>
        </View>}
    </KeyboardAvoidingView>
  )
}

export default MyKeyboardAvoidingView