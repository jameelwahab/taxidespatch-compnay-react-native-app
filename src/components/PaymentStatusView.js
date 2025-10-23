import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import {Flex, Row} from '../UIComponents/FlexViews';
import {Description, Regular, Title} from './Typography';
import {colors, icons} from '../utils';
import {IconButton, IconsBtnWithTitle} from './Buttons';

const PaymentStatusView = ({
  title,
  handlePress,
  pending = false,
  paid = false,
  cancel = false,
}) => {
  return (
    <Flex>
      <Flex>{/* <Description fontFamily="B">Payout</Description> */}</Flex>
      {pending && (
        <TouchableOpacity onPress={handlePress}>
          <Description fontFamily="B">Payout</Description>
          <View style={styles.paid_btn_wrapper}>
            <Row alignItems="center" style={styles.row_gap}>
              <Regular fontSize={12} color={colors.yelow} underlined>
                Pending
              </Regular>
              {/* {icons.circleTick(colors.green, 10)} */}
            </Row>
          </View>
        </TouchableOpacity>
      )}
      {/* {pending && (
        <IconsBtnWithTitle
          style={{
            marginTop: 0,
            paddingVertical: 8,
            paddingHorizontal: 10,
          }}
          noShadow
          nofloating
          icon={() => icons.managePayout(colors.white, 15)}
          title={'Manage Pay'}
          handlePress={handlePress}
        />
      )} */}
      {paid && (
        <Flex>
          <Description fontFamily="B">Payout</Description>
          <View style={styles.paid_btn_wrapper}>
            <Row alignItems="center" style={styles.row_gap}>
              <Regular fontSize={12} color={colors.green} underlined>
                Released
              </Regular>
              {/* {icons.circleTick(colors.green, 10)} */}
            </Row>
          </View>
        </Flex>
      )}
      {cancel && (
        <Flex>
          <Description fontFamily="B">Payout</Description>
          <View style={styles.paid_btn_wrapper}>
            <Row alignItems="center" style={styles.row_gap}>
              <Regular fontSize={12} color={colors.danger} underlined>
                Cancel
              </Regular>
              {/* {icons.rejectedCircle(colors.danger, 10)} */}
            </Row>
          </View>
        </Flex>
      )}
    </Flex>
  );
};

export default PaymentStatusView;

const styles = StyleSheet.create({
  chose_btn_wrapper: {
    borderRadius: 8,
    backgroundColor: colors.secondary,
    paddingHorizontal: 4,
    paddingVertical: 2,
    elevation: 2,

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
  manage_pay_wrapper: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: colors.secondary,
  },
});
