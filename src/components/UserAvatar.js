import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {colors} from '../utils';
import {Heading, Regular, Title} from './Typography';

const UserAvatar = ({first_name, last_name, size, width = 50, height = 50}) => {
  const firstInitial = first_name ? first_name.charAt(0).toUpperCase() : '';
  const lastInitial = last_name ? last_name.charAt(0).toUpperCase() : '';

  return (
    <View style={[styles.container, {width, height, borderRadius: width / 2}]}>
      <Heading fontSize={size}>{firstInitial + lastInitial}</Heading>
    </View>
  );
};

export default UserAvatar;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primaryLight,

    justifyContent: 'center',
    alignItems: 'center',
  },
});
