import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Text,
  Dimensions,
  StatusBar,
  Keyboard,
} from 'react-native';
import React, { forwardRef, useImperativeHandle, useState } from 'react';
import MyModal from 'react-native-modal';
import { Description, Heading, Regular } from './Typography';
import { colors, gaps, icons } from '../utils';
import { Flex, Row } from '../UIComponents/FlexViews';

import MyInputs from './MyInputs';
import { KeyboardAvoidingView } from 'react-native-keyboard-controller';
import { Formik } from 'formik';
import * as Yup from 'yup';
import CircleIconView from './CircleIconView';
import { useSelector } from 'react-redux';
import { selectCompanySettings } from '../redux/reducers/companySettingsSlice';
import strings from '../utils/strings';

interface Props {
  header?: React.ReactNode;
}

const PaymentConfirmationModal = forwardRef(({ header }: Props, ref) => {
  const companySettings = useSelector(selectCompanySettings);
  const [isVisible, setVisiblity] = useState(false);
  const [text, setText] = useState('');
  const [subText, setSubText] = useState('');
  const [job, setJob] = useState(null);
  const [other, setOther] = useState<{
    func: null | ((data: any) => void);
    icon: null | (() => void);
  }>({
    func: null,
    icon: null,
  });

  const show = ({
    title = '',
    desc = '',
    onAction,
    icon = null,
    job = null,
  }: {
    title?: string;
    desc?: string;
    onAction?: (data: any) => void;
    icon?: () => void;
    job?: any;
  }) => {
    setVisiblity(true);
    setText(title);
    setSubText(desc);
    setOther({ func: onAction || null, icon: icon });
    setJob(job);
  };

  const hide = () => {
    setText('');
    setVisiblity(false);
    setOther({ func: null, icon: null });
  };
  // const validationSchema = Yup.object({
  //   companyFare: Yup.number()
  //     .typeError('Company fare must be a number')
  //     .positive('Company fare must be a positive number')
  //     .required('Company fare required'),
  //   driverFare: Yup.number()
  //     .typeError('Driver fare must be a number')
  //     .positive('Driver fare must be a positive number')
  //     .required('Driver fare required'),
  // });

  const validationSchema = job =>
    // Yup.object({
    //   companyFare: Yup.number()
    //     .typeError('Company fare must be a number')
    //     .positive('Company fare must be a positive number')
    //     .required('Company fare required')
    //     .max(job?.job_fare, `Company fare cannot exceed ${job?.job_fare}`),

    //   driverFare: Yup.number()
    //     .typeError('Driver fare must be a number')
    //     .positive('Driver fare must be a positive number')
    //     .required('Driver fare required')
    //     .max(job?.driver_fare, `Driver fare cannot exceed ${job?.driver_fare}`),
    // });
    Yup.object({
      companyFare: Yup.number()
        .typeError('Company fare must be a number')
        .min(0, 'Company fare cannot be negative')
        .required('Company fare required')
        .max(job?.job_fare, `Company fare cannot exceed ${job?.job_fare}`),

      driverFare: Yup.number()
        .typeError('Driver fare must be a number')
        .min(0, 'Driver fare cannot be negative')
        .required('Driver fare required')
        .max(job?.driver_fare, `Driver fare cannot exceed ${job?.driver_fare}`),
    });

  const onOkPress = (payload: any) => {
    hide();
    setTimeout(() => {
      other?.func?.(payload);
    }, 400);
  };

  useImperativeHandle(ref, () => ({
    show,
    hide,
  }));

  return (
    <MyModal
      isVisible={isVisible}
      onBackdropPress={hide}
      onBackButtonPress={hide}
      useNativeDriverForBackdrop={true}
      animationIn="zoomIn"
      animationOut="zoomOut"
      animationInTiming={300}
      animationOutTiming={300}
      style={{ margin: 0, marginHorizontal: gaps.side }}
      deviceWidth={Dimensions.get('window').width + StatusBar.currentHeight}
      deviceHeight={Dimensions.get('window').height + StatusBar.currentHeight}
      statusBarTranslucent={true}>
      <KeyboardAvoidingView behavior={'padding'}>
        <View style={{ marginVertical: 20 }}>
          {/* <View style={__style.headingView}>
            <TouchableOpacity onPress={hide}>
              {icons.cross(colors.white, 25)}
            </TouchableOpacity>
          </View> */}
          <View style={__style.rootView}>
            {!!other?.icon ? (
              <Row justifyContent="center">{other.icon?.()}</Row>
            ) : (
              <View style={{ flexDirection: 'row' }}>{header?.()}</View>
            )}
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled">
              <View style={{ paddingVertical: 10, paddingHorizontal: 10 }}>
                <Heading style={{ textAlign: 'center', marginTop: -5 }}>
                  {text}
                </Heading>
                {!!subText && (
                  <View style={{ marginTop: 5 }}>
                    <Regular style={{ textAlign: 'center' }}>{subText}</Regular>
                  </View>
                )}
                <Row alignItems="center" marginTop={10}>
                  <Flex flex={1}>
                    <Regular fontFamily="b">Job Fare</Regular>
                    <Row marginTop={5} alignItems="center">
                      <CircleIconView
                        icon={() => {
                          return companySettings?.currency == strings.USD
                            ? icons.usd(colors.primary, 10)
                            : icons.pound(colors.primary, 10);
                        }}
                        color={colors.secondary}
                        size={18}
                      />
                      <Flex ml={3}>
                        <Description fontFamily="s">
                          {job?.job_fare}
                        </Description>
                      </Flex>
                    </Row>
                  </Flex>
                  <Flex flex={1} ml={10}>
                    <Regular fontFamily="b">Driver's Fare</Regular>
                    <Row marginTop={5} alignItems="center">
                      <CircleIconView
                        icon={() => {
                          return companySettings?.currency == strings.USD
                            ? icons.usd(colors.primary, 10)
                            : icons.pound(colors.primary, 10);
                        }}
                        color={colors.secondary}
                        size={18}
                      />
                      <Flex ml={3}>
                        <Description fontFamily="s">
                          {job?.driver_fare}
                        </Description>
                      </Flex>
                    </Row>
                  </Flex>
                </Row>

                {/* Formik Form */}
                <Formik
                  initialValues={{ companyFare: '', driverFare: '' }}
                  validationSchema={validationSchema(job)}
                  onSubmit={values => {
                    onOkPress({ action: 'paid', values });
                  }}>
                  {({
                    handleChange,
                    handleBlur,
                    handleSubmit,
                    values,
                    errors,
                    touched,
                  }) => (
                    <>
                      <Row style={{ gap: 10, marginTop: 20 }}>
                        <Flex flex={1}>
                          <MyInputs
                            label="Company Fare*"
                            placeholder="00.00"
                            isNumber
                            value={values.companyFare}
                            handleChange={handleChange('companyFare')}
                            rightIcon={() => {
                              return companySettings?.currency == strings.USD
                                ? icons.usd(colors.primary, 14)
                                : icons.pound(colors.primary, 14);
                            }}
                            errorMessage={errors.companyFare}
                            showError={
                              errors?.companyFare && touched?.companyFare
                            }
                          />
                        </Flex>
                        <Flex flex={1}>
                          <MyInputs
                            label="Driver Fare*"
                            placeholder="00.00"
                            isNumber
                            value={values.driverFare}
                            handleChange={handleChange('driverFare')}
                            rightIcon={() => {
                              return companySettings?.currency == strings.USD
                                ? icons.usd(colors.primary, 14)
                                : icons.pound(colors.primary, 14);
                            }}
                            errorMessage={errors.driverFare}
                            showError={
                              errors?.driverFare && touched?.driverFare
                            }
                          />
                        </Flex>
                      </Row>

                      <Row marginTop={20} style={__style.row_container}>
                        <Flex flex={1}>
                          <TouchableOpacity
                            onPress={hide}
                            style={[
                              __style.bt_wrapper,
                              { backgroundColor: colors.tomato },
                            ]}>
                            <Regular color={colors.white} fontFamily="B">
                              Cancel
                            </Regular>
                          </TouchableOpacity>
                        </Flex>
                        <Flex flex={1}>
                          <TouchableOpacity
                            style={__style.bt_wrapper}
                            onPress={() => {
                              Keyboard.dismiss();
                              handleSubmit();
                            }}>
                            <Regular color={colors.white} fontFamily="B">
                              Release
                            </Regular>
                          </TouchableOpacity>
                        </Flex>
                      </Row>
                    </>
                  )}
                </Formik>
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </MyModal>
  );
});

export default PaymentConfirmationModal;

const __style = StyleSheet.create({
  rootView: {
    borderRadius: 10,
    backgroundColor: colors.lightBG,
    marginTop: 'auto',
    marginBottom: 'auto',
    padding: 10,
  },
  headingView: {
    alignItems: 'flex-end',
    marginBottom: 5,
  },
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
