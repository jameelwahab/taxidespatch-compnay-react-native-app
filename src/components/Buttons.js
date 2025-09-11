import {
  ActivityIndicator,
  Pressable,
  TouchableOpacity,
  useAnimatedValue,
  View,
} from 'react-native';
import {Row} from '../UIComponents/FlexViews';
import {colors} from '../utils';
import {Regular, Title} from './Typography';

export const MyButton = ({
  fontSize = 15,
  fontType = undefined,
  style,
  outline = false,
  loading = false,
  disabled = false,
  title = '',
  color = undefined,
  radius = 50,
  letterSpacing = 0,
  customView = undefined,
  handlePress = () => {},
}) => {
  const rotateAnimate = useAnimatedValue(0);

  return (
    <TouchableOpacity
      disabled={loading}
      onPress={handlePress}
      style={[
        {
          backgroundColor: !outline
            ? !!color
              ? color
              : colors.secondary
            : 'white',
          paddingHorizontal: 10,
          height: 40,
          marginTop: 15,
          borderRadius: radius,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: outline ? 1 : 0,
          opacity: loading ? 0.8 : 1,
          borderColor: colors.border,
        },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={colors.white} />
      ) : !!customView ? (
        customView()
      ) : (
        <Title
          fontSize={fontSize}
          type={fontType}
          color={colors.white}
          style={{
            letterSpacing,
          }}>
          {title}
        </Title>
      )}
    </TouchableOpacity>
  );
};

export const IconButton = ({
  icon = undefined,
  disable = false,
  handlePress = () => {},
  color = 'white',
  style,
  size = 30,
  radius = 50,
}) => {
  if (icon == undefined) return null;
  return (
    <TouchableOpacity
      disabled={disable}
      onPress={handlePress}
      style={{
        borderRadius: radius,
        width: size,
        height: size,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}>
      {icon()}
    </TouchableOpacity>
  );
};

export const IconsBtnWithTitle = ({
  icon = undefined,
  handlePress = () => {},
  color = colors.secondary,
  style,
  title = undefined,
  radius = 40,
  nofloating = false,
  noShadow = false,
}) => {
  return (
    <TouchableOpacity
      onPress={handlePress}
      style={[
        {
          borderRadius: radius,
          backgroundColor: color,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 20,
          paddingVertical: 10,
        },
        !nofloating && {
          position: 'absolute',
          bottom: 10,
          right: 10,
          zIndex: 2,
        },
        !noShadow && {
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: 1,
          },
          shadowOpacity: 0.22,
          shadowRadius: 2.22,
          elevation: 2,
        },
        style,
      ]}>
      <Row alignItems="center">
        {icon()}
        {!!title && (
          <Regular
            color={colors.white}
            fontSize={12}
            fontFamily="b"
            style={{marginLeft: 5}}>
            {title}
          </Regular>
        )}
      </Row>
    </TouchableOpacity>
  );
};

export const formRatioBtn = ({
  title = 'Form',
  list = ['1', '2', '3'],
  selected = 0,
  handleSelect = () => {},
  style,
}) => {
  return (
    <View style={{paddingTop: 10, ...style}}>
      <Row alignItems="center" justifyContent="space-between">
        <Regular fontFamily="B" style={{marginVertical: 5}} fontSize={14}>
          {title}
        </Regular>
        <View
          style={{
            backgroundColor: colors.white,
            paddingHorizontal: 5,
            paddingVertical: 5,
            borderRadius: 10,
            borderWidth: 0.2,
            borderColor: colors.primary + '99',
          }}>
          <Row justifyContent="space-between">
            {list.map((el, index) => (
              <Pressable
                onPress={() => handleSelect(el, index)}
                style={{
                  backgroundColor:
                    index == selected || el == selected
                      ? colors.primary
                      : colors.white,
                  marginLeft: (index + 1) % 2 == 0 ? 5 : 0,
                  paddingVertical: 5,
                  paddingHorizontal: 10,
                  borderRadius: 5,
                }}
                key={index}>
                <Regular
                  style={{textTransform: 'capitalize'}}
                  color={
                    index == selected || el == selected
                      ? colors.white
                      : undefined
                  }>
                  {el}
                </Regular>
              </Pressable>
            ))}
          </Row>
        </View>
      </Row>
    </View>
  );
};
