import {StyleSheet, Text, View} from 'react-native';
import React from 'react';

const MySpacer = ({space = 5, width = 5}) => {
  return <View style={{width: width, height: space}} />;
};

export default MySpacer;

const styles = StyleSheet.create({});
