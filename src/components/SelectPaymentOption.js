import {Pressable, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Flex, Row} from '../UIComponents/FlexViews';
import {colors} from '../utils';
import {Regular} from './Typography';

const SelectPaymentOption = ({title, list, activeValue, onOptionSelect}) => {
  const renderPaymentOptions = item => {
    return (
      <Flex key={item.value} flex={1}>
        <Pressable
          hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
          onPress={() => onOptionSelect(item.value)}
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
                  activeValue == item.value
                    ? colors.primary
                    : colors.border + '70',
                borderRadius: 50,
              }}
            />
            <Regular fontSize={12} style={{marginLeft: 5}}>
              {item.title}
            </Regular>
          </Row>
        </Pressable>
      </Flex>
    );
  };
  return (
    <Flex mt={15}>
      <Regular fontFamily="B">{title}</Regular>
      <Row alignItems="center" flexWrap="wrap">
        {list.map(item => renderPaymentOptions(item))}
      </Row>
    </Flex>
  );
};

export default SelectPaymentOption;

const styles = StyleSheet.create({});
