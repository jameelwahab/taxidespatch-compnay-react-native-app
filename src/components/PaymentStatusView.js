import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Flex} from '../UIComponents/FlexViews';
import {Regular, Title} from './Typography';
import {colors} from '../utils';

const PaymentStatusView = ({title, handlePress}) => {
  return (
    <Flex>
      <Regular fontSize={12} fontFamily="B">
        Payment
      </Regular>
      <TouchableOpacity style={styles.chose_btn_wrapper} onPress={handlePress}>
        <Regular fontSize={12} color={colors.white}>
          Choose
        </Regular>
      </TouchableOpacity>
    </Flex>
  );
};

export default PaymentStatusView;

const styles = StyleSheet.create({
  chose_btn_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    backgroundColor: colors.secondary,
    marginTop: 3,
    height: 20,
  },
});
