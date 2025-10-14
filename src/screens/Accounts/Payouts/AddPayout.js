import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {IconsBtnWithTitle, MyButton} from '../../../components/Buttons';
import routes from '../../../navigations/routes';
import {colors, icons} from '../../../utils';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import MyInputs from '../../../components/MyInputs';
import ImageUploader from '../../../components/ImageUploader';
import UserImage from '../../../components/UserImage';
import {Description, Regular, Title} from '../../../components/Typography';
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

const AddPayout = ({navigation, route}) => {
  const companySettings = useSelector(selectCompanySettings);
  const ref_calender = useRef(null);
  const {callBack} = route?.params;
  const [driver, setDriver] = useState({});
  const [loading, setLoading] = useState(false);

  const callBackForSetDriver = driv => {
    console.log(driv);
    setDriver(driv);
    setFieldValue(
      'driverName',
      `${driv.first_name || ''} ${driv.last_name || ''}`.trim(),
    );
  };

  // const validationSchema = Yup.object().shape({
  //   driverName: Yup.string().trim().required('Please select a driver'),
  //   amountToPay: Yup.number()
  //     .typeError('Amount must be a number')
  //     .required('Amount to pay is required')
  //     .positive('Amount must be greater than 0'),
  //   paymentOption: Yup.string().trim().required('Payment method is required'),
  // });
  const validationSchema = Yup.object().shape({
    driverName: Yup.string().trim().required('Please select a driver'),
    amountToPay: Yup.number()
      .typeError('Amount must be a number')
      .required('Amount to pay is required')
      .positive('Amount must be greater than 0')
      .test(
        'check-remaining-amount',
        'Amount cannot exceed driver remaining amount',
        function (value) {
          const {driverName} = this.parent;

          const remainingAmount = driver?.remaining || 0;

          // Check if remaining amount is 0 or less
          if (remainingAmount <= 0) {
            return this.createError({
              message: 'Driver has no remaining amount',
            });
          }
          // Check if amount is greater than remaining amount
          if (value > remainingAmount) {
            return this.createError({
              message: `Amount exceeds the remaining balance`,
            });
          }

          return true;
        },
      ),
    paymentOption: Yup.string().trim().required('Payment method is required'),
    date: Yup.mixed().required('Date is required'),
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
          console.log(val.date);
          let formattedDate = dayjs(val.date, 'DD-MM-YYYY').format(
            'YYYY-MM-DD',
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
        <Flex mt={10}>
          <Title fontSize={13}>Selected Driver*</Title>
          <Row
            alignItems="center"
            marginTop={5}
            paddingHorizontal={10}
            style={styles.driver_row_container}>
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
                  <Row style={styles.row_gap}>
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
        <Title fontSize={13}>Driver Earnings</Title>
        <LinearGradient
          colors={['#c8e6c9', '#ecf6e5']}
          style={styles.driver_earning_content}>
          <Flex style={{padding: 10}}>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={5}>
              <Regular fontFamily="S" color={colors.icons}>
                Total Earnings
              </Regular>
              <Regular fontFamily="B">
                {`${companySettings.currency == '$' ? '$' : '£'}${
                  driver?.total_earnings ? driver?.total_earnings : '00'
                }`}
              </Regular>
            </Row>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={5}>
              <Regular fontFamily="S" color={colors.icons}>
                Total Paid
              </Regular>
              <Regular fontFamily="B">
                {`${companySettings.currency == '$' ? '$' : '£'}${
                  driver?.total_earnings ? driver?.total_paid : '00'
                }`}
              </Regular>
            </Row>
            <Row
              justifyContent="space-between"
              alignItems="center"
              marginBottom={0}>
              <Regular fontFamily="S" color={colors.icons}>
                Remaining Amount
              </Regular>
              <Regular fontFamily="B">
                {`${companySettings.currency == '$' ? '$' : '£'}${
                  driver?.total_earnings ? driver?.remaining : '00'
                }`}
              </Regular>
            </Row>
          </Flex>
        </LinearGradient>
      </Flex>
    );
  };

  return (
    <RootView>
      <MyHeader title="Add Payout" />
      <MyKeyboardAvoidingView>
        {isObject(driver) && driverView()}
        {!isObject(driver) && (
          <MyInputs
            label="Select Driver*"
            placeholder="Select driver"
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
          label="Amount to Pay*"
          placeholder="Enter amount to pay driver"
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
          label="Payout Date*"
          value={values.date}
          onPress={() => ref_calender.current.openModal(undefined, 'date')}
          placeholder="DD-MM-YYYY"
          rightIcon={() => icons.calendar(colors.primary)}
          errorMessage={errors.date}
          showError={touched.date && errors.date}
        />

        <SelectPaymentOption
          title="Payment Type"
          list={payoutPaymentOptionList}
          activeValue={values.paymentOption}
          onOptionSelect={val => setFieldValue('paymentOption', val)}
        />

        <MyInputs
          label="Note"
          placeholder="Add a note...."
          multiline
          value={values.note}
          handleChange={handleChange('note')}
        />

        <Flex mt={5}>
          <ImageUploader
            label="Upload Receipt"
            onImageSelected={res => {
              setFieldValue('receipt', [res]);
            }}
          />
        </Flex>
        <Flex mt={10}>
          <MyButton
            title="Add Payout"
            handlePress={handleSubmit}
            loading={loading}
          />
        </Flex>
        <MyCalender
          // minimum={true}
          ref={ref_calender}
          onDateSelected={(date, type) =>
            setFieldValue(type, dayjs(date).format('DD-MM-YYYY'))
          }
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default AddPayout;

const styles = StyleSheet.create({
  driver_row_container: {
    borderRadius: 8,
    backgroundColor: colors.inputView,
    paddingVertical: 8,
    gap: 10,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
  },
  row_gap: {
    gap: 3,
  },
  driver_earning_content: {
    borderRadius: 8,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
    marginTop: 5,
  },
});
