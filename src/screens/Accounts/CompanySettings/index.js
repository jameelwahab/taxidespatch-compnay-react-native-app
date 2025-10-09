import {StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import {Flex} from '../../../UIComponents/FlexViews';
import MyInputs from '../../../components/MyInputs';
import {colors, icons} from '../../../utils';
import MyDateTimePicker from '../../../components/MyDateTimePicker';
import {useFormik} from 'formik';
import {formRatioBtn, IconButton, MyButton} from '../../../components/Buttons';
import * as Yup from 'yup';
import {
  COMPANY_SETTINGS_DETAIL,
  UPDATE_COMPANY_SETTINGS,
} from '../../../DAL/company';
import MyLoader from '../../../components/MyLoader';
import {Title} from '../../../components/Typography';
import SelectionView from '../../../components/SelectionView';
import OptionModal from '../../../components/OptionModal';
import MyModalList from '../../../components/MyModalList';
import {currenciesList} from '../../../utils/constant';
import {useDispatch} from 'react-redux';
import {setCompanySettings} from '../../../redux/reducers/companySettingsSlice';

const CompanySetting = ({navigation}) => {
  const ref_currency_select = useRef();
  const dispatach = useDispatch();
  const [loading, setLoading] = useState(false);
  const [loader, setLoader] = useState(false);
  const [dateTime, setDateTime] = useState({
    isVisible: false,
    time: '',
  });

  const validationSchema = Yup.object().shape({
    radius: Yup.number()
      .typeError('Radius must be a number')
      .when('radiusResriction', {
        is: true,
        then: schema =>
          schema
            .required('Radius is required')
            .positive('Radius must be greater than 0')
            .min(50, 'Minimum radius is 50 meters')
            .max(5000, 'Maximum radius is 5000 meters'),
        otherwise: schema => schema.notRequired(),
      }),

    driverLocationStatment: Yup.string().when('radiusResriction', {
      is: true,
      then: schema =>
        schema
          .required('Driver location message is required')
          .test('min-words', 'Minimum 5 words are required', function (value) {
            if (!value) return false;
            const words = value
              .trim()
              .split(/\s+/)
              .filter(word => word.length > 0);
            return words.length >= 5;
          }),
      otherwise: schema => schema.notRequired(),
    }),

    waitingTime: Yup.number()
      .typeError('Waiting time must be a number')
      .required('Waiting time is required')
      .min(0, 'Minimum waiting time is 0 minute')
      .max(60, 'Maximum waiting time is 60 minutes'),

    remarksTime: Yup.number()
      .typeError('Waiting time must be a number')
      .required('Waiting time is required')
      .min(0, 'Minimum waiting time is 0 minute')
      .max(60, 'Maximum waiting time is 60 minutes'),
  });

  const {values, handleChange, handleSubmit, setFieldValue, touched, errors} =
    useFormik({
      initialValues: {
        radiusResriction: true,
        radius: '',
        driverLocationStatment: '',
        waitingTime: '',
        remarksTime: '',
        currency: '',
      },
      validationSchema: validationSchema,
      onSubmit: async val => {
        try {
          setLoading(true);

          const company_settings = {
            radius: Number(val.radius),
            waitingTime: Number(val.waitingTime),
            no_show_remarks_time: Number(val.remarksTime),
            driver_distance_message: val?.driverLocationStatment.trim(),
            is_radius_restriction_enable: val?.radiusResriction,
            currency: val.currency,
          };

          let res = await UPDATE_COMPANY_SETTINGS({
            navigation,
            data: {company_settings},
          });
          if (res.code == 200) {
            console.log(
              res?.company_settings?.company_settings,
              'settings_____',
            );
            const settings = res?.company_settings?.company_settings;
            if (!!settings) dispatach(setCompanySettings(settings));
            navigation.goBack();
          }
        } finally {
          setTimeout(() => {
            setLoading(false);
          }, 1000);
        }
      },
    });
  const getCompanySettings = async () => {
    try {
      let res = await COMPANY_SETTINGS_DETAIL({});

      if (res?.code === 200) {
        const settings = res.company_settings?.company_settings;
        console.log(settings, 'settings_____');

        if (settings) {
          setFieldValue(
            'waitingTime',
            settings.waitingTime ? settings.waitingTime.toString() : '60',
          );
          setFieldValue('radius', (settings.radius || 100).toString());
          setFieldValue(
            'remarksTime',
            settings.no_show_remarks_time
              ? settings.no_show_remarks_time.toString()
              : '60',
          );

          setFieldValue(
            'radiusResriction',
            settings?.is_radius_restriction_enable != undefined
              ? settings?.is_radius_restriction_enable
              : true,
          );
          setFieldValue(
            'driverLocationStatment',
            settings.driver_distance_message || '',
          );
          setFieldValue('currency', settings.currency || '');
        }
      }
    } finally {
      setLoader(false);
    }
  };

  useEffect(() => {
    setLoader(true);
    getCompanySettings();
  }, []);

  const closeTimePicker = () => setDateTime({isVisible: false});
  return (
    <RootView isInBottomTab>
      <MyHeader title="Company Settings" />
      {!loader && (
        <MyKeyboardAvoidingView noScrollView>
          <Flex flex={1} mt={10}>
            <Flex>
              <MyInputs
                label="Select Currency"
                // lableSporter="Driver’s waiting time (in minutes) before status update."
                placeholder="Select currency"
                rightIcon={() => icons.down2(colors.primary)}
                isNumber={true}
                onPress={() => ref_currency_select.current.openModal()}
                value={values.currency}
                // handleChange={handleChange('waitingTime')}
                // showError={!!errors.waitingTime && touched.waitingTime}
                // errorMessage={errors.waitingTime}
              />
            </Flex>
            <Flex>
              <MyInputs
                label='Wait Time Before "Passenger No Show"'
                lableSporter="Enter the time (in minutes) the driver should wait at the passenger’s location before the ride status becomes available to change to Passenger No Show."
                // lableSporter="Driver’s waiting time (in minutes) before status update."
                placeholder="Enter waiting time in minutes"
                rightIcon={() => icons.clock(colors.primary)}
                isNumber={true}
                value={values.waitingTime}
                handleChange={handleChange('waitingTime')}
                showError={!!errors.waitingTime && touched.waitingTime}
                errorMessage={errors.waitingTime}
              />
            </Flex>
            <Flex mt={5}>
              <MyInputs
                label={'Remarks Time (in minutes)*'}
                // lableSporter="Driver should wait at passenger’s location before status update."
                lableSporter="Driver can update remarks within the allowed time limit (in minutes) before moving the status to Passenger No Show.."
                placeholder="Enter remarks time"
                rightIcon={() => icons.clock(colors.primary)}
                isNumber={true}
                value={values.remarksTime}
                handleChange={handleChange('remarksTime')}
                showError={!!errors.remarksTime && touched.remarksTime}
                errorMessage={errors.remarksTime}
              />
            </Flex>

            <Flex mt={5}>
              {formRatioBtn({
                title: 'Pickup Point Radius Restriction',
                list: ['Enable', 'Disable'],
                selected: values.radiusResriction ? 'Enable' : 'Disable',
                handleSelect: val => {
                  if (val == 'Enable') setFieldValue('radiusResriction', true);
                  else if (val == 'Disable')
                    setFieldValue('radiusResriction', false);
                },
              })}
            </Flex>

            <Flex mt={5}>
              <MyInputs
                enabled={values.radiusResriction}
                showDisabled={true}
                label="Pickup Radius (Meters)"
                lableSporter="Driver can update the job status only when within the specified radius (in meters) of the passenger pickup point."
                placeholder="Enter radius in meters"
                isNumber={true}
                value={values.radius}
                handleChange={handleChange('radius')}
                showError={!!errors.radius && touched.radius}
                errorMessage={errors.radius}
                rightIcon={() => (
                  <IconButton
                    color="transparent"
                    size={20}
                    icon={() => <Title>m</Title>}
                  />
                )}
              />
            </Flex>

            <Flex mt={5}>
              <MyInputs
                enabled={values.radiusResriction}
                showDisabled={true}
                multiline={true}
                label="Driver Out of Radius Message"
                lableSporter="This note will be shown when the driver is outside the allowed radius ({radius} km). You can use {total_distance} and {radius} in the message, and they will be replaced with the actual values at runtime."
                placeholder="write message here"
                value={values.driverLocationStatment}
                handleChange={handleChange('driverLocationStatment')}
                showError={
                  !!errors.driverLocationStatment &&
                  touched.driverLocationStatment
                }
                errorMessage={errors.driverLocationStatment}
                keywordsList={[
                  {
                    title: 'Total Distance',
                    value: '{total_distance}',
                  },
                  {title: 'Radius', value: '{radius}'},
                ]}
                // rightIcon={() => (
                //   <IconButton
                //     size={20}
                //     icon={() => <Title>m</Title>}
                //   />)}
              />
            </Flex>
            <MyButton
              title="Save"
              loading={loading}
              handlePress={handleSubmit}
            />
            <MyDateTimePicker
              isVisible={dateTime.isVisible}
              mode="time"
              onCancel={closeTimePicker}
            />
          </Flex>
        </MyKeyboardAvoidingView>
      )}
      <MyLoader enable={loader} />
      <MyModalList
        ref={ref_currency_select}
        title="Please select the currency"
        list={currenciesList}
        onSelected={data => setFieldValue('currency', data.value)}
        from={'settings'}
      />
    </RootView>
  );
};

export default CompanySetting;

const styles = StyleSheet.create({});
