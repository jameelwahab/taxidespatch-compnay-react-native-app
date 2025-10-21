import {StyleSheet} from 'react-native';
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
import MyModalList from '../../../components/MyModalList';
import {
  companySettingsRadiusMessageKeywordList,
  currenciesList,
} from '../../../utils/constant';
import {useDispatch} from 'react-redux';
import {setCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import strings from '../../../utils/strings';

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
      .typeError(strings.radiusMustbeaNumber)
      .when(strings.radiusResriction, {
        is: true,
        then: schema =>
          schema
            .required(strings.radiusRequiredMessage)
            .positive(strings.radiusMustbeGreaterThanZero)
            .min(50, strings.radiusMinErrorMessage)
            .max(5000, strings.radiusMaxErrorMessage),
        otherwise: schema => schema.notRequired(),
      }),

    driverLocationStatment: Yup.string().when(strings.radiusResriction, {
      is: true,
      then: schema =>
        schema
          .required(strings.driverLocationMessageRequired)
          .test(
            strings.minWords,
            strings.driverLocationMinWordErrorMessage,
            function (value) {
              if (!value) return false;
              const words = value
                .trim()
                .split(/\s+/)
                .filter(word => word.length > 0);
              return words.length >= 5;
            },
          ),
      otherwise: schema => schema.notRequired(),
    }),

    waitingTime: Yup.number()
      .typeError(strings.waitingTimeMustbeaNumber)
      .required(strings.waitingTimeRequiredMessage)
      .min(0, strings.minWaitingTimeErrorMessage)
      .max(60, strings.maxWaitingTimeErrorMessage),

    remarksTime: Yup.number()
      .typeError(strings.waitingTimeMustbeaNumber)
      .required(strings.waitingTimeRequiredMessage)
      .min(0, strings.minWaitingTimeErrorMessage)
      .max(60, strings.maxWaitingTimeErrorMessage),
  });

  const {
    values,
    handleChange,
    handleSubmit,
    setFieldValue,
    touched,
    errors,
    dirty,
  } = useFormik({
    initialValues: {
      radiusResriction: true,
      radius: '',
      driverLocationStatment: '',
      waitingTime: '',
      remarksTime: '',
      currency: '',
    },
    validationSchema: () => {
      if (dirty) return validationSchema;
      return Yup.object();
    },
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
      <MyHeader title={strings.companySettings} />
      {!loader && (
        <MyKeyboardAvoidingView noScrollView>
          <Flex flex={1} mt={10}>
            <Flex>
              <MyInputs
                label={strings.selectCurrency}
                rightIcon={() => icons.down2(colors.primary)}
                isNumber={true}
                onPress={() => ref_currency_select.current.openModal()}
                value={values.currency}
              />
            </Flex>
            <Flex>
              <MyInputs
                label={strings.passengerNoShowWaitingTimeLable}
                lableSporter={strings.passengerNoShowWaitingTimeLableSporter}
                placeholder={strings.passengerNoShowWaitingTimePlaceholder}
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
                label={strings.remarksTimeInMinutesLable}
                lableSporter={strings.remarksTimeInMinutesLableSporter}
                placeholder={strings.remarksTimeInMinutesPlaceholder}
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
                title: strings.pickupPointRadiusRestrictionLable,
                list: [strings.enable, strings.disable],
                selected: values.radiusResriction
                  ? strings.enable
                  : strings.disable,
                handleSelect: val => {
                  if (val == strings.enable)
                    setFieldValue('radiusResriction', true);
                  else if (val == strings.disable)
                    setFieldValue('radiusResriction', false);
                },
              })}
            </Flex>

            <Flex mt={5}>
              <MyInputs
                enabled={values.radiusResriction}
                showDisabled={true}
                label={strings.pickupRadiusLable}
                lableSporter={strings.pickupRadiuslableSporter}
                placeholder={strings.pickupRadiusPlaceholder}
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
                label={strings.driverOutofRadiusMessageLable}
                lableSporter={strings.driverOutofRadiusMessageLableSporter}
                placeholder={strings.driverOutofRadiusMessagePlaceholder}
                value={values.driverLocationStatment}
                handleChange={handleChange('driverLocationStatment')}
                showError={
                  !!errors.driverLocationStatment &&
                  touched.driverLocationStatment
                }
                errorMessage={errors.driverLocationStatment}
                keywordsList={companySettingsRadiusMessageKeywordList}
              />
            </Flex>
            <MyButton
              title={strings.save}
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
        title={strings.currencySelectMessage}
        list={currenciesList}
        onSelected={data => setFieldValue('currency', data.value)}
        from={'settings'}
      />
    </RootView>
  );
};

export default CompanySetting;

const styles = StyleSheet.create({});
