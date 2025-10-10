import {View, Text} from 'react-native';
import React from 'react';
import MyImage from './MyImage';
import {bucketUrl, colors} from '../utils';
import {Regular} from './Typography';
import FastImage from 'react-native-fast-image';

const UserImage = ({
  image,
  name,
  size = 40,
  backgroundTransparent = false,
  noS3 = false,
  borderWidth = 1 / 4,
  borderColor = colors.borderColor,
}) => {
  console.log(image, 'image_____');
  return (
    <View
      style={{
        height: size,
        width: size,
        borderRadius: size / 2,
        overflow: 'hidden',
        borderWidth: borderWidth,
        borderColor: borderColor,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: backgroundTransparent ? '#00000000' : colors.border,
      }}>
      {!!image ? (
        <>
          {typeof image == 'object' ? (
            image
          ) : (
            <MyImage
              source={{uri: noS3 ? image : bucketUrl + image}}
              style={{height: '100%', width: '100%'}}
              resizeMode={FastImage.resizeMode.cover}
            />
          )}
        </>
      ) : (
        <Regular fontSize={size / 2} color={colors.white}>
          {!!name ? name.charAt(0).toUpperCase() : 'N/A'}
        </Regular>
      )}
    </View>
  );
};

export default UserImage;
