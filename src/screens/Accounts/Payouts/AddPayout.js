import {TouchableOpacity} from 'react-native';
import React, {useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {MyButton} from '../../../components/Buttons';
import routes from '../../../navigations/routes';
import {colors, gaps, icons} from '../../../utils';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import MyInputs from '../../../components/MyInputs';
import ImageUploader from '../../../components/ImageUploader';
import UserImage from '../../../components/UserImage';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import isObject from '../../../functions/isObject';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import {UPLOAD_MULTIPLE_IMAGE} from '../../../DAL';
import {ADD_PAYOUT} from '../../../DAL/payouts';
import SelectPaymentOption from '../../../components/SelectPaymentOption';
import {payoutPaymentOptionList} from '../../../utils/constant';
import MyCalender from '../../../components/MyCalender';
import dayjs from 'dayjs';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';
import {__addPayoutStyle} from './__styles';
import {__globalStyle} from '../../../utils/globalStyles';
import strings from '../../../utils/strings';

const AddPayout = ({navigation, route}) => {
  const companySettings = useSelector(selectCompanySettings);
  const ref_calender = useRef(null);
  const {callBack} = route?.params;
  const [driver, setDriver] = useState({});
  const [loading, setLoading] = useState(false);

  const callBackForSetDriver = driv => {
    setDriver(driv);
    setFieldValue(
      'driverName',
      `${driv.first_name || ''} ${driv.last_name || ''}`.trim(),
    );
  };
  const validationSchema = Yup.object().shape({
    driverName: Yup.string()
      .trim()
      .required(strings.selectDriverRequiredMessage),
    amountToPay: Yup.number()
      .typeError(strings.amountMustbeaNumber)
      .required(strings.amounttoPayisRequired)
      .positive(strings.amountMustbeGreaterThanZero)
      .test(
        strings.checkRemainingAmount,
        strings.amountCannotExceedDriverRemainingAmount,
        function (value) {
          const {driverName} = this.parent;

          const remainingAmount = driver?.remaining || 0;

          if (remainingAmount <= 0) {
            return this.createError({
              message: strings.driverhasnoRemainingAmount,
            });
          }

          if (value > remainingAmount) {
            return this.createError({
              message: strings.amountExceedstheRemainingBalance,
            });
          }

          return true;
        },
      ),
    date: Yup.mixed().required(strings.payoutDateisRequired),
  });

  const {handleSubmit, values, handleChange, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        driverName: '',
        amountToPay: '',
        paymentOption: 'cash',
        note: '',
        receipt: undefined,
        date: '',
      },

      validationSchema: validationSchema,
      onSubmit: async val => {
        setLoading(true);
        try {
          let formattedDate = dayjs(val.date, strings.DD_MM_YYYY).format(
            strings.YYYY_MM_DD,
          );
          const img_res =
            val.receipt != undefined ? await uploadImg() : undefined;
          const dataObj = {
            driver_id: driver._id,
            amount: Number(val.amountToPay),
            payment_method: val.paymentOption,
            note: val.note,
            attachments: img_res,
            date: formattedDate,
          };
          const res = await ADD_PAYOUT({
            navigation,
            data: dataObj,
          });
          if (res.code == 200) {
            // callBack?.(res?.payout?._id, res?.payout);
            callBack?.();
            navigation.goBack();
          }
        } finally {
          setLoading(false);
        }
      },
    });

  async function uploadImg() {
    const file = new FormData();

    const allImages = values.receipt.flat();

    for (let i = 0; i < allImages.length; i++) {
      file.append('file', {
        uri: allImages[i].uri,
        name: allImages[i].name || `image_${i}.jpg`,
        type: allImages[i].type || 'image/jpeg',
      });
    }

    return UPLOAD_MULTIPLE_IMAGE({file})
      .then(res => res.path)
      .catch(_ => undefined);
  }

  const driverView = () => {
    return (
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(routes.selectDriver, {
            vehicalCatId: '',
            callBackForSetDriver,
            from: 'payout',
          })
        }>
        <Flex mt={gaps.top}>
          <Title fontSize={13}>{strings.selectedDriver}</Title>
          <Row
            alignItems="center"
            marginTop={5}
            paddingHorizontal={10}
            style={__addPayoutStyle.driver_row_container}>
            <UserImage image={driver?.image} name={driver?.first_name} />
            <Flex>
              <Regular fontFamily="B" color={colors.primary}>
                {`${driver?.first_name || ''} ${
                  driver?.last_name || ''
                }`.trim()}
              </Regular>

              {driver?.driver_type === 'internal' && driver?.vehicle_id && (
                <Description fontSize={10}>
                  {`${driver?.vehicle_id?.make || ''} ${
                    driver?.vehicle_id?.variant || ''
                  } ${driver?.vehicle_id?.model || ''} (${
                    driver?.vehicle_id?.vehicle_category_info?.name || ''
                  })`}
                </Description>
              )}

              {driver?.driver_type == 'external' && (
                <Flex>
                  <Row style={__globalStyle.gap_primary}>
                    <Description fontFamily="S">{`${driver?.vehicle_id?.plate_number}`}</Description>
                    <Description
                      fontSize={10}>{`(${driver?.address})`}</Description>
                  </Row>
                  <Description fontSize={10}>
                    {driver?.contact_number}
                  </Description>
                </Flex>
              )}
            </Flex>
            <Flex flex={1} justifyContent="center" alignItems="flex-end">
              {icons.right(colors.icons, 16)}
            </Flex>
          </Row>
        </Flex>
      </TouchableOpacity>
    );
  };

  const driverEarningView = () => {
    return (
      <Flex mt={15}>
        <Title fontSize={13}>{strings.driverEarnings}</Title>
        <LinearGradient
          colors={['#c8e6c9', '#ecf6e5']}
          style={__addPayoutStyle.driver_earning_content}>
          <Flex style={__globalStyle.parent_card_container}>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={gaps.fromHeading}>
              <Heading fontSize={12}>{strings.totalEarnings}</Heading>
              <Regular fontSize={12}>
                {`${
                  companySettings.currency == strings.USD
                    ? strings.USD
                    : strings.GBP
                }${driver?.total_earnings ? driver?.total_earnings : '00'}`}
              </Regular>
            </Row>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={gaps.fromHeading}>
              <Heading fontSize={12}>{strings.totalPaid}</Heading>
              <Regular fontSize={12}>
                {`${
                  companySettings.currency == strings.USD
                    ? strings.USD
                    : strings.GBP
                }${driver?.total_earnings ? driver?.total_paid : '00'}`}
              </Regular>
            </Row>
            <Row justifyContent="space-between" alignItems="center">
              <Heading fontSize={12}>{strings.remainingAmount}</Heading>
              <Regular fontSize={12}>
                {`${
                  companySettings.currency == strings.USD
                    ? strings.USD
                    : strings.GBP
                }${driver?.total_earnings ? driver?.remaining : '00'}`}
              </Regular>
            </Row>
          </Flex>
        </LinearGradient>
      </Flex>
    );
  };

  return (
    <RootView>
      <MyHeader title={strings.addPayout} />
      <MyKeyboardAvoidingView>
        {isObject(driver) && driverView()}
        {!isObject(driver) && (
          <MyInputs
            label={`${strings.selectDriver}*`}
            placeholder={strings.selectDriverPlaceholder}
            enabled={false}
            onPress={() => {
              navigation.navigate(routes.selectDriver, {
                vehicalCatId: '',
                callBackForSetDriver,
                from: 'payout',
              });
            }}
            rightIcon={() => icons.right(colors.icons, 16)}
            value={values.driverName}
            showError={touched?.driverName && errors?.driverName}
            errorMessage={errors?.driverName}
          />
        )}

        {isObject(driver) && driverEarningView()}
        <MyInputs
          label={`${strings.amountToPay}*`}
          placeholder={strings.amountToPayPlaceholder}
          handleChange={handleChange('amountToPay')}
          isNumber={true}
          leftIcon={() => {
            return companySettings.currency == '$'
              ? icons.usd(colors.icon, 14)
              : icons.pound(colors.icons, 14);
          }}
          showError={touched?.amountToPay && errors?.amountToPay}
          errorMessage={errors?.amountToPay}
        />
        <MyInputs
          label={`${strings.payoutDate}*`}
          value={values.date}
          onPress={() => ref_calender.current.openModal(undefined, 'date')}
          placeholder={strings.datePlaceholder}
          rightIcon={() => icons.calendar(colors.primary)}
          errorMessage={errors.date}
          showError={touched.date && errors.date}
        />

        <SelectPaymentOption
          title={strings.paymentType}
          list={payoutPaymentOptionList}
          activeValue={values.paymentOption}
          onOptionSelect={val => setFieldValue('paymentOption', val)}
        />

        <MyInputs
          label={strings.note}
          placeholder={strings.notePlaceholder}
          multiline
          value={values.note}
          handleChange={handleChange('note')}
        />

        <ImageUploader
          label={strings.uploadReceipt}
          onImageSelected={res => {
            setFieldValue('receipt', [res]);
          }}
        />

        <MyButton
          title={strings.addPayout}
          handlePress={handleSubmit}
          loading={loading}
        />

        <MyCalender
          // minimum={true}
          ref={ref_calender}
          onDateSelected={(date, type) =>
            setFieldValue(type, dayjs(date).format(strings.DD_MM_YYYY))
          }
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default AddPayout;
