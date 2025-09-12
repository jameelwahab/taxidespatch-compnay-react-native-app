import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { colors } from '../utils';
import { Row } from '../UIComponents/FlexViews';
import { Regular } from './Typography';

const TabView = ({ list, selected, setSelected }) => {
  if (list.length == 0) return null;
  return (
    <View
      style={{
        backgroundColor: colors.white,
        padding: 2,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary + '22',
        marginTop: 10,
      }}>
      <Row alignItems="center" justifyContent="center">
        {list.map((el, index) => (
          <TouchableOpacity
            onPress={() => setSelected(index)}
            key={index}
            style={{
              flex: 1,
              alignItems: 'center',
              backgroundColor: index == selected ? colors.primary : undefined,
              paddingVertical: 7,
              borderRadius: 10,
            }}>
            <Regular
              fontSize={14}
              fontFamily="b"
              color={index == selected ? colors.white : undefined}>
              {el}
            </Regular>
          </TouchableOpacity>
        ))}
      </Row>
    </View>
  );
};

export default TabView