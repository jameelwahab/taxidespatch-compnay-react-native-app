import {View, Text} from 'react-native';
import React from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import strings from '../../../utils/strings';

const AddAdress = () => {
  return (
    <RootView>
      <MyHeader title={strings.address} />
      <MyKeyboardAvoidingView></MyKeyboardAvoidingView>
    </RootView>
  );
};

export default AddAdress;
