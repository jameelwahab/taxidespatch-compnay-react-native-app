import {View} from 'react-native';
import {colors} from '../utils';

const CircleIconView = ({
  icon = () => {},
  color = colors.secondary,
  size = 20,
  noOpacity = false,
  style,
}) => {
  console.log(icon, 'icon________');
  return (
    <View
      style={{
        backgroundColor: noOpacity ? color : color + '40',
        borderRadius: 50,
        width: size,
        height: size,
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}>
      {icon()}
    </View>
  );
};

export default CircleIconView;
