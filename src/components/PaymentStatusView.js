import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Flex, Row} from '../UIComponents/FlexViews';
import {Regular, Title} from './Typography';
import {colors, icons} from '../utils';

const PaymentStatusView = ({
  title,
  handlePress,
  pending = false,
  paid = false,
  cancel = false,
}) => {
  return (
    <Flex>
      <Regular fontSize={12} fontFamily="B">
        Payment
      </Regular>
      {pending && (
        <TouchableOpacity
          style={styles.chose_btn_wrapper}
          onPress={handlePress}>
          <Regular fontSize={12} color={colors.white}>
            Choose
          </Regular>
        </TouchableOpacity>
      )}
      {paid && (
        <View style={styles.paid_btn_wrapper}>
          <Row alignItems="center" style={styles.row_gap}>
            <Regular fontSize={12} color={colors.green}>
              Paid
            </Regular>
            {icons.circleTick(colors.green, 10)}
          </Row>
        </View>
      )}
      {cancel && (
        <View style={styles.paid_btn_wrapper}>
          <Row alignItems="center" style={styles.row_gap}>
            <Regular fontSize={12} color={colors.danger}>
              Cancel
            </Regular>
            {icons.rejectedCircle(colors.danger, 10)}
          </Row>
        </View>
      )}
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
    width: 55,
    elevation: 3,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  paid_btn_wrapper: {
    width: 55,
  },
  row_gap: {
    gap: 3,
  },
});
