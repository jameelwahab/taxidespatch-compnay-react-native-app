import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Pressable,
  Platform,
} from 'react-native';
import React, {useState, useRef} from 'react';
import {colors, fonts, icons} from '../utils';
import {Flex, Row} from '../UIComponents/FlexViews';
import {Description, Regular, Title} from './Typography';

const MyInputs = ({
  rightIcon,
  label,
  handleBlur,
  value,
  handleChange,
  isPassword,
  isNumber,
  isEmail,
  placeholder,
  onPress,
  style,
  leftIcon,
  autoFocus = false,
  multiline = false,
  enabled = true,
  errorMessage = '',
  showError = false,
  numberOfLines = 1,
  lableSporter,
  showDisabled = false,
  keywordsList = [],
  capitalize = false,
  labelRightView,
  // handlePress,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [selection, setSelection] = useState({start: 0, end: 0});
  const inputRef = useRef();

  const keywordsView = () => {
    if (keywordsList.length === 0) return null;
    return (
      <View style={__styles.keywordView}>
        {keywordsList.map((keyword, index) => (
          <TouchableOpacity
            key={index}
            style={__styles.keyword}
            onPress={() => handleKeywordPress(keyword?.value)}>
            <Description>{keyword?.title}</Description>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const handleKeywordPress = keyword => {
    if (typeof value !== 'string') return;
    let left = value.slice(0, selection.start);
    let right = value.slice(selection.end);
    if (left && left[left.length - 1] !== ' ') left += ' ';
    if (right && right[0] !== ' ') keyword += ' ';
    const newValue = left + keyword + right;
    handleChange(newValue);
    setTimeout(() => {
      const pos = (left + keyword).length;
      setSelection({start: pos, end: pos});
      inputRef.current?.focus();
    }, 0);
  };

  const myInputView = () => {
    return (
      <View
        style={[
          !enabled && showDisabled
            ? __styles.text_input_view_disabled
            : __styles.text_input_view,
          multiline ? {height: 100} : {height: 45},
          style,

          ,
        ]}>
        {leftIcon?.()}
        {/* <Pressable style={{flex: 1}} onPress={handlePress}> */}
        <Flex flex={1}>
          <TextInput
            ref={inputRef}
            style={[__styles.text_input, {paddingLeft: !!leftIcon ? 10 : 0}]}
            onBlur={handleBlur}
            editable={enabled}
            value={value}
            autoComplete="off"
            cursorColor={colors.primary}
            selectionColor={
              Platform.OS == 'ios' ? colors.primary : colors.primary + '44'
            }
            autoCapitalize={isEmail ? 'none' : 'sentences'}
            autoCorrect={false}
            placeholderTextColor={colors.inputPlaceholder}
            placeholder={placeholder}
            allowFontScaling={false}
            autoFocus={autoFocus}
            onChangeText={handleChange}
            textAlignVertical={multiline ? 'top' : undefined}
            keyboardType={
              isNumber ? 'decimal-pad' : isEmail ? 'email-address' : 'default'
            }
            secureTextEntry={isPassword ? !showPassword : false}
            numberOfLines={numberOfLines}
            multiline={multiline}
            selection={selection}
            onSelectionChange={e => setSelection(e.nativeEvent.selection)}
          />
        </Flex>
        {/* </Pressable> */}

        {isPassword ? (
          <TouchableOpacity
            onPress={() => setShowPassword(val => !val)}
            hitSlop={{left: 10, bottom: 10, top: 10, right: 10}}
            style={__styles.eyeButton}>
            {showPassword
              ? icons.eyeOpen(colors.icon, 18)
              : icons.eyeClose(colors.icon, 18)}
          </TouchableOpacity>
        ) : rightIcon ? (
          rightIcon()
        ) : null}
      </View>
    );
  };

  const textInputView = () => {
    return (
      <View style={[{marginTop: 10}, style]}>
        <Row alignItems="center">
          <Flex flex={1}>
            {label && (
              <Regular
                fontFamily="B"
                style={{marginVertical: !lableSporter && 5}}>
                {label}
              </Regular>
            )}
            {lableSporter && (
              <Description style={{marginBottom: 5}}>
                {lableSporter}
              </Description>
            )}
          </Flex>
          {labelRightView?.()}
        </Row>

        {!!onPress ? (
          <Pressable onPress={onPress}>
            <View pointerEvents="none">{myInputView()}</View>
          </Pressable>
        ) : (
          myInputView()
        )}

        {keywordsView()}
        {showError && (
          <Description
            fontSize={12}
            style={{marginTop: 3, marginLeft: 3}}
            fontFamily="R"
            color={colors.danger}>
            {errorMessage}
          </Description>
        )}
      </View>
    );
  };

  return <>{textInputView()}</>;
};

export default MyInputs;

const __styles = StyleSheet.create({
  keyword: {
    backgroundColor: colors.secondary + '22',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 5,
    marginTop: 5,
  },
  keywordView: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  text_input_view: {
    // borderWidth: Platform.OS == 'android' ? 0.3 : 0.3,
    borderWidth: 0.3,
    // borderColor: colors.primary + '99',
    borderColor: colors.inputBorder,
    backgroundColor: colors.inputView,
    height: 45,
    paddingHorizontal: 10,
    // paddingHorizontal: 10,
    // paddingVertical: 7,
    borderRadius: 10,
    fontFamily: fonts.medium,
    color: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_input_view_disabled: {
    // borderWidth: Platform.OS == 'android' ? 0.3 : 0.3,
    borderWidth: 0.3,
    // borderColor: colors.primary + '99',
    borderColor: colors.inputBorder + '99',
    backgroundColor: colors.inputBorder + '99',
    opacity: 0.6,
    height: 45,
    paddingHorizontal: 10,
    // paddingHorizontal: 10,
    // paddingVertical: 7,
    borderRadius: 10,
    fontFamily: fonts.medium,
    color: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
  },
  text_input: {
    flex: 1,
    // paddingLeft: 10,
    fontFamily: fonts.medium,
    color: colors.black,
  },
  forgotPasswordView: {
    alignSelf: 'flex-end',
    marginTop: 10,
  },
  eyeButton: {
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
    width: 40,
  },
});
