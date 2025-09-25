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
  import React, {forwardRef, useImperativeHandle, useState} from 'react';
  import MyModal from 'react-native-modal';
  import {Description, Heading, Regular, Title} from './Typography';
  import {colors, gaps, icons} from '../utils';
  import {Flex, Row} from '../UIComponents/FlexViews';
  import {MyButton} from './Buttons';
import CircleIconView from './CircleIconView';
  
  interface Props {
    header?: React.ReactNode;
  }
  
  const PaymentConfirmationModal = forwardRef(({header}: Props, ref) => {
    const [isVisible, setVisiblity] = useState(false);
    const [text, setText] = useState('');
    const [subText, setSubText] = useState('');
    const [icon, setIcon] = useState(null);
    const [isHtml, setIsHtml] = useState(false);
    const [other, setOther] = useState({func: null, icon: null});
  
    const show = ({
      title = '',
      desc = '',
      isHtml = false,
      onAction,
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
      setOther({func: onAction, icon: icon});
    };
  
    const hide = () => {
      setText('');
      setIsHtml(false);
      setVisiblity(false);
      setOther({func: null, icon: null});
    };
  
    const onOkPress = (action) => {
      console.log(action,'modalaction_____')
      hide();
  
      setTimeout(
        () => {
          other?.func?.(action);
        },
         400,
      );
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
          style={{margin: 0, marginHorizontal: gaps.side}}
          deviceWidth={Dimensions.get('window').width + StatusBar.currentHeight}
          deviceHeight={Dimensions.get('window').height + StatusBar.currentHeight}
          statusBarTranslucent={true}>
          <SafeAreaView>
            <View style={{marginVertical: 20}}>
              <View style={__style.headingView}>
                <TouchableOpacity onPress={hide}>
                {icons.cross(colors.white,25)}
                </TouchableOpacity>
              </View>
              <View style={__style.rootView}>
                {!!other?.icon ? (
                  <Row justifyContent="center">{other.icon?.()}</Row>
                ) : (
                  <View style={{flexDirection: 'row'}}>{header?.()}</View>
                )}
                <ScrollView showsVerticalScrollIndicator={false}>
                  <View style={{paddingVertical: 10, paddingHorizontal: 10}}>
                    <Heading style={{textAlign: 'center',marginTop:'-5'}}>{text}</Heading>
                    {!!subText && (
                      <View style={{marginTop: 5}}>
                        <Regular style={{textAlign: 'center'}}>{subText}</Regular>
                      </View>
                    )} 
                        <Row marginTop={25} style={__style.row_container}>
                        <Flex flex={1}>
                            <TouchableOpacity style={__style.bt_wrapper} onPress={()=>onOkPress('paid')}>
                            <Regular color={colors.white}>Release</Regular>
                            </TouchableOpacity>
                        </Flex>
                        <Flex flex={1}>
                            <TouchableOpacity onPress={()=>onOkPress('cancle')}
                            style={[__style.bt_wrapper, {backgroundColor: colors.tomato}]}>
                            <Regular color={colors.white}>Cancel</Regular>
                            </TouchableOpacity>
                        </Flex>
                       
                        </Row>
                  </View>
                </ScrollView>
              </View>
            </View>
          </SafeAreaView>
        </MyModal>
      );
    };
  
    return <View>{modalSchedule()}</View>;
  });
  
  export default PaymentConfirmationModal;
  
  const __style = StyleSheet.create({
    rootView: {
      // flex: 1,
      borderRadius: 10,
      backgroundColor: colors.lightBG,
      // height: utilities.screenHeight() / 2,
      marginTop: 'auto',
      marginBottom: 'auto',
      padding: 10,
      // paddingBottom:15
    },
    headingView: {
      // flex: 1,
      alignItems: 'flex-end',
      marginBottom:5
    },

    // payment buttons style
  row_container: {
    gap: 10,
  },
  bt_wrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    height: 30,
    backgroundColor: colors.green,
  },
  });
  