import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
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

const AddPayout = ({navigation, route}) => {
  const {callBack} = route?.params;
  console.log(callBack, 'callBack______');
  const [driver, setDriver] = useState({});
  const [pendingAmount, setPendingAmount] = useState('');
  const [driverEarning, setDriverEarning] = useState();
  const [loading, setLoading] = useState(false);

  const callBackForSetDriver = driv => {
    console.log(driv);
    setDriver(driv);
    setFieldValue(
      'driverName',
      `${driv.first_name || ''} ${driv.last_name || ''}`.trim(),
    );
  };

  const validationSchema = Yup.object().shape({
    driverName: Yup.string().trim().required('Please select a driver.'),
    amountToPay: Yup.number()
      .typeError('Amount must be a number')
      .required('Amount to pay is required')
      .positive('Amount must be greater than 0'),
    paymentOption: Yup.string().trim().required('Payment method is required'),
  });

  const {handleSubmit, values, handleChange, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        driverName: '',
        amountToPay: '',
        paymentOption: 'cash',
        note: '',
        receipt: undefined,
      },

      validationSchema: validationSchema,
      onSubmit: async val => {
        setLoading(true);
        try {
          const img_res =
            val.receipt != undefined ? await uploadImg() : undefined;

          const dataObj = {
            driver_id: driver._id,
            amount: val.amountToPay,
            payment_method: val.paymentOption,
            note: val.note,
            attachments: img_res,
          };

          const res = await ADD_PAYOUT({
            navigation,
            data: dataObj,
          });

          console.log(res, 'res_______');
          if (res.code == 200) {
            callBack?.(res?.payout?._id, res?.payout);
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
        <Flex style={styles.driver_earning_content} mt={5}>
          <Row
            justifyContent="space-between"
            alignItems="center"
            marginBottom={5}>
            <Regular fontFamily="S" color={colors.icons}>
              Total Earnings Amount
            </Regular>
            <Regular color={colors.green} fontFamily="B">
              £ {driver?.total_earnings ? driver?.total_earnings : '00'}
            </Regular>
          </Row>
          <Row
            justifyContent="space-between"
            alignItems="center"
            marginBottom={5}>
            <Regular fontFamily="S" color={colors.icons}>
              Remaining Amount
            </Regular>
            <Regular color={colors.yelow} fontFamily="B">
              £ {driver?.remaining ? driver?.remaining : '00'}
            </Regular>
          </Row>
          <Row justifyContent="space-between" alignItems="center">
            <Regular fontFamily="S" color={colors.icons}>
              Total Paid
            </Regular>
            <Regular color={colors.green} fontFamily="B">
              £ {driver?.total_paid ? driver?.total_paid : '00'}
            </Regular>
          </Row>
        </Flex>
      </Flex>
    );
  };

  return (
    <RootView>
      <MyHeader title="Add Payout" />
      <MyKeyboardAvoidingView>
        {isObject(driver) && driverView()}
        {!isObject(driver) && (
          <Flex mt={10}>
            <Title fontSize={13} style={{marginBottom: '-5'}}>
              Select Driver*
            </Title>
            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() =>
                navigation.navigate(routes.selectDriver, {
                  vehicalCatId: '',
                  callBackForSetDriver,
                  from: 'payout',
                })
              }>
              <MyInputs
                placeholder="Select driver"
                enabled={false}
                rightIcon={() => icons.right(colors.icons, 16)}
                value={values.driverName}
                showError={touched?.driverName && errors?.driverName}
                errorMessage={errors?.driverName}
              />
            </TouchableOpacity>
          </Flex>
        )}

        {isObject(driver) && driverEarningView()}
        <MyInputs
          label="Amount to Pay*"
          placeholder="Enter amount to pay driver"
          handleChange={handleChange('amountToPay')}
          isNumber={true}
          leftIcon={() => icons.pound(colors.icons, 14)}
          showError={touched?.amountToPay && errors?.amountToPay}
          errorMessage={errors?.amountToPay}
        />

        <Flex mt={15}>
          <Regular fontFamily="B">Payment Method</Regular>
          <Row alignItems="center">
            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 8, right: 8, top: 8, bottom: 8}}
                onPress={() => setFieldValue('paymentOption', 'cash')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'cash'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={12} style={{marginLeft: 5}}>
                    Cash
                  </Regular>
                </Row>
              </Pressable>
            </Flex>

            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 8, right: 8, top: 8, bottom: 8}}
                onPress={() => setFieldValue('paymentOption', 'account')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'account'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={12} style={{marginLeft: 5}}>
                    Account
                  </Regular>
                </Row>
              </Pressable>
            </Flex>

            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 8, right: 8, top: 8, bottom: 8}}
                onPress={() => setFieldValue('paymentOption', 'check')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'check'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={12} style={{marginLeft: 5}}>
                    Cheque Deposit
                  </Regular>
                </Row>
              </Pressable>
            </Flex>
          </Row>
        </Flex>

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
    backgroundColor: colors.white,
    borderRadius: 8,
    borderWidth: 0.3,
    borderColor: colors.inputBorder,
    padding: 10,
  },
});
