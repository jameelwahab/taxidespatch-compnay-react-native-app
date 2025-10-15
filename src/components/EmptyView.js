import {View, Text, Image} from 'react-native';
import React from 'react';
import {icons} from '../utils';
import {Regular} from './Typography';

const EmptyView = ({label}) => {
  return (
    <View
      style={{
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
      }}>
      <View
        style={{
          height: 250,
          width: 250,
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        {icons.emptyBox(undefined, 100)}
        <Regular style={{marginTop: 5, textAlign: 'center'}}>
          {!!label ? label : 'No Data Found'}
        </Regular>
      </View>
    </View>
  );
};

export default EmptyView;
