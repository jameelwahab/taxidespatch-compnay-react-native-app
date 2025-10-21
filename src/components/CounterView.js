import {View, Pressable} from 'react-native';
import React, {useEffect, useState} from 'react';
import {Row} from '../UIComponents/FlexViews';
import {colors, icons} from '../utils';
import {Regular} from './Typography';

const CounterView = ({label = '', val = 2, onValChange}) => {
  const [value, setValue] = useState(val);

  useEffect(() => {
    onValChange?.(value);
  }, [value]);

  return (
    <View>
      <Row alignItems="center" justifyContent="space-between">
        <Regular fontFamily={'r'}>{label}</Regular>
        <Row alignItems="center">
          <Pressable
            opacity={value > 0 ? 1 : 0.5}
            onPress={() => value > 0 && setValue(value - 1)}>
            {icons.minuFill(
              value > 0 ? colors.tomato : colors.tomato + '99',
              25,
            )}
          </Pressable>
          <Regular style={{marginHorizontal: 10}}>{value}</Regular>
          <Pressable onPress={() => setValue(value + 1)}>
            {icons.plusFill(colors.secondary, 25)}
          </Pressable>
        </Row>
      </Row>
    </View>
  );
};

export default CounterView;
