import {createImageProgress} from 'react-native-image-progress';
import FastImage from 'react-native-fast-image';
import {colors} from '../utils';
import {ActivityIndicator, View} from 'react-native';
const MyImage = createImageProgress(FastImage);
// MyImage.defaultProps.indicatorProps = {color: colors.secondary};

MyImage.defaultProps.renderIndicator = (progress, indeterminate) => {
  if (progress >= 1) return null;
  return <ActivityIndicator color={colors.secondary} size="small" />;
};

export default MyImage;
