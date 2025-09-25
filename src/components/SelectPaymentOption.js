import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Flex, Row} from '../UIComponents/FlexViews';
import {colors} from '../utils';

const SelectPaymentOption = ({value}) => {
  return (
    <Flex>
      <Row alignItems="center">
        <Flex flex={1}>
          <Pressable
            hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
            // onPress={() => setFieldValue('paymentOption', 'cash')}
            style={{marginTop: 10, alignSelf: 'flex-start'}}>
            <Row alignItems="center">
              <View
                style={{
                  width: 5,
                  height: 5,
                  padding: 4,
                  backgroundColor: colors.white,
                  borderWidth: 5,
                  borderColor:
                    values?.paymentOption == 'cash'
                      ? colors.primary
                      : colors.border + '70',
                  borderRadius: 50,
                }}
              />
              <Regular fontSize={15} style={{marginLeft: 5}}>
                Cash
              </Regular>
            </Row>
          </Pressable>
        </Flex>

        <Flex flex={1}>
          <Pressable
            hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
            // onPress={() => setFieldValue('paymentOption', 'account')}
            style={{marginTop: 10, alignSelf: 'flex-start'}}>
            <Row alignItems="center">
              <View
                style={{
                  width: 5,
                  height: 5,
                  padding: 4,
                  backgroundColor: colors.white,
                  borderWidth: 5,
                  borderColor:
                    values?.paymentOption == 'account'
                      ? colors.primary
                      : colors.border + '70',
                  borderRadius: 50,
                }}
              />
              <Regular fontSize={15} style={{marginLeft: 5}}>
                Account
              </Regular>
            </Row>
          </Pressable>
        </Flex>

        <Flex flex={1}>
          <Pressable
            hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
            // onPress={() => setFieldValue('paymentOption', 'card')}
            style={{marginTop: 10, alignSelf: 'flex-start'}}>
            <Row alignItems="center">
              <View
                style={{
                  width: 5,
                  height: 5,
                  padding: 4,
                  backgroundColor: colors.white,
                  borderWidth: 5,
                  borderColor:
                    values?.paymentOption == 'card'
                      ? colors.primary
                      : colors.border + '70',
                  borderRadius: 50,
                }}
              />
              <Regular fontSize={15} style={{marginLeft: 5}}>
                Card
              </Regular>
            </Row>
          </Pressable>
        </Flex>
      </Row>
    </Flex>
  );
};

export default SelectPaymentOption;

const styles = StyleSheet.create({});
