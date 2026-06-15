import {
  View,
  SafeAreaView,
  Pressable,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Text,
  Dimensions,
  StatusBar,
} from 'react-native';
import React, { forwardRef, useImperativeHandle, useState } from 'react';
import MyModal from 'react-native-modal';
import { Description, Heading, Regular, Title } from './Typography';
import { colors, gaps, icons } from '../utils';
import { Row } from '../UIComponents/FlexViews';
import { MyButton } from './Buttons';

interface Props {
  header?: React.ReactNode;
}

const ConfirmationModal = forwardRef(({ header }: Props, ref) => {
  const [isVisible, setVisiblity] = useState(false);
  const [text, setText] = useState('');
  const [subText, setSubText] = useState('');
  const [icon, setIcon] = useState(null);
  const [isHtml, setIsHtml] = useState(false);
  const [other, setOther] = useState({ func: null, icon: null });

  const show = ({
    title = '',
    desc = '',
    isHtml = false,
    onAgree,
    icon = null,
  }: {
    title?: string;
    desc?: string;
    isHtml?: boolean;
    onAgree?: () => void;
    icon?: () => void;
  }) => {
    setVisiblity(true);
    setText(title);
    setSubText(desc);
    setIsHtml(isHtml);
    setOther({ func: onAgree, icon: icon });
  };

  const hide = () => {
    setText('');
    setIsHtml(false);
    setVisiblity(false);
    setOther({ func: null, icon: null });
  };

  const onOkPress = () => {
    hide();

    setTimeout(() => {
      other?.func?.();
    }, 400);
  };

  useImperativeHandle(
    ref,
    () => {
      return {
        show,
        hide,
      };
    },
    [],
  );

  const modalSchedule = () => {
    return (
      <MyModal
        isVisible={isVisible}
        // isVisible={true}
        onBackdropPress={hide}
        onBackButtonPress={hide}
        useNativeDriverForBackdrop={true}
        animationIn="zoomIn"
        animationOut="zoomOut"
        animationInTiming={300}
        animationOutTiming={300}
        // avoidKeyboard={true}
        style={{ margin: 0, marginHorizontal: gaps.side }}
        deviceWidth={Dimensions.get('window').width + StatusBar.currentHeight}
        deviceHeight={Dimensions.get('window').height + StatusBar.currentHeight}
        statusBarTranslucent={true}>
        <SafeAreaView>
          <View style={{ marginVertical: 20 }}>
            <View style={__style.headingView}></View>
            <View style={__style.rootView}>
              {!!other?.icon ? (
                <Row justifyContent="center">{other.icon?.()}</Row>
              ) : (
                <View style={{ flexDirection: 'row' }}>{header?.()}</View>
              )}
              <ScrollView showsVerticalScrollIndicator={false}>
                <View
                  style={{
                    paddingVertical: 0,
                    paddingHorizontal: 10,
                    marginTop: -5,
                  }}>
                  <Heading style={{ textAlign: 'center' }}>{text}</Heading>
                  {!!subText && (
                    <View style={{ marginTop: 5 }}>
                      <Regular style={{ textAlign: 'center' }}>{subText}</Regular>
                    </View>
                  )}
                </View>
              </ScrollView>

              <Row
                alignItems="center"
                justifyContent="center"
                style={{ borderWidth: 0 }}>
                <MyButton
                  style={{ width: 100 }}
                  handlePress={hide}
                  title={'No'}
                />

                <View style={{ width: 20 }} />

                <MyButton
                  style={{ width: 100 }}
                  handlePress={onOkPress}
                  title={'Yes'}
                />
              </Row>
            </View>
          </View>
        </SafeAreaView>
      </MyModal>
    );
  };

  return <View>{modalSchedule()}</View>;
});

export default ConfirmationModal;

const __style = StyleSheet.create({
  rootView: {
    // flex: 1,
    borderRadius: 10,
    backgroundColor: colors.lightBG,
    // height: utilities.screenHeight() / 2,
    marginTop: 'auto',
    marginBottom: 'auto',
    paddingVertical: 15,
    // paddingBottom: 15,
  },
  headingView: {
    // flex: 1,
    alignItems: 'flex-end',
  },
});
