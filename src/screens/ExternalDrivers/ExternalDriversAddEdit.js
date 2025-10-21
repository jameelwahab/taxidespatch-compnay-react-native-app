import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import MyInputs from '../../components/MyInputs';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import PhoneInput from '../../components/PhoneInput';
import {MyButton} from '../../components/Buttons';
import {useFormik} from 'formik';
import {object, string} from 'yup';
import validatePhoneNumber from '../../functions/validatePhoneNumber';
import {
  ADD_EXTERNAL_DRIVER,
  UPDATE_EXTERNAL_DRIVER,
} from '../../DAL/externalDriver';
import {showSuccessToast} from '../../functions/showToast';
import {Flex, Row} from '../../UIComponents/FlexViews';
import strings from '../../utils/strings';

const ExternalDriversAddEdit = ({navigation, route}) => {
  const callback = route?.params?.callback;
  const driver = route?.params?.item;
  const [loading, setLoading] = useState(false);
  const schema = object().shape({
    first_name: string().required(strings.firstNameRequired),
    last_name: string().required(strings.lastNameRequired),
    vehicle_number: string().required(strings.vehicalNumberrequired),
    contact_number: string().test(
      strings.isValidPhoneNumber,
      strings.phoneNumberRequiredMessage,
      (value, param) => {
        if (!value) return false;
        return validatePhoneNumber(value, param?.parent?.countryCode);
      },
    ),
    address: string().required(strings.addressRequiredMessage),
  });

  const addDriverToServer = async payload => {
    const res = await ADD_EXTERNAL_DRIVER({
      navigation,
      data: payload,
    });
    if (res.code == 200) {
      callback?.(res?.driver?._id, res?.driver);
      showSuccessToast(strings.externalDriveraddSuccessfully);
      navigation.goBack();
    }
    setLoading(false);
  };

  const updateDriverToServer = async payload => {
    try {
      const res = await UPDATE_EXTERNAL_DRIVER({
        navigation,
        driverId: driver?._id,
        data: payload,
      });
      if (res.code == 200) {
        callback?.(res?.driver?._id, res?.driver);
        showSuccessToast(strings.externalDriverUpdatedSuccessfully);
        navigation.goBack();
      }
      setLoading(false);
    } catch (e) {
      console.log('Error in updating driver', e);
      setLoading(false);
    }
  };
  const {values, handleChange, setFieldValue, handleSubmit, errors, touched} =
    useFormik({
      initialValues: {
        first_name: driver?.first_name || '',
        last_name: driver?.last_name || '',
        vehicle_number: driver?.vehicle_id?.plate_number || '',
        contact_number: driver?.contact_number || '',
        address: driver?.address || '',
        countryCode: '',
      },
      validationSchema: schema,
      onSubmit: async val => {
        setLoading(true);
        const payload = {
          first_name: val.first_name,
          last_name: val.last_name,
          contact_number: val.countryCode + val.contact_number,
          plate_number: val.vehicle_number,
          address: val.address,
        };

        if (driver) {
          updateDriverToServer(payload);
        } else {
          addDriverToServer(payload);
        }
      },
    });

  // form view
  const formView = () => {
    return (
      <View>
        <Row>
          <Flex flex={1}>
            <MyInputs
              label={`${strings.firstName}*`}
              placeholder={strings.firstNamePlaceholder}
              value={values.first_name}
              handleChange={handleChange('first_name')}
              showError={touched.first_name && errors.first_name}
              errorMessage={errors.first_name}
            />
          </Flex>
          <View style={{width: 10}} />
          <Flex flex={1}>
            <MyInputs
              label={`${strings.lastName}*`}
              placeholder={strings.lastNamePlaceholder}
              value={values.last_name}
              handleChange={handleChange('last_name')}
              showError={touched.last_name && errors.last_name}
              errorMessage={errors.last_name}
            />
          </Flex>
        </Row>
        <MyInputs
          label={`${strings.vehicleNumber}*`}
          placeholder={strings.vehicalNumberPlaceholder}
          value={values.vehicle_number}
          handleChange={handleChange('vehicle_number')}
          showError={touched.vehicle_number && errors.vehicle_number}
          errorMessage={errors.vehicle_number}
        />

        <PhoneInput
          label={strings.contactNumber}
          isNumber={true}
          value={values.contact_number}
          handleChange={handleChange('contact_number')}
          onCountryChange={handleChange('countryCode')}
          showError={touched.contact_number && errors.contact_number}
          errorMessage={errors.contact_number}
        />

        {/* <PhoneInput
          label="Contact Number*"
          handleChange={handleChange('contact_number')}
          value={values?.contact_number}
          onCountryChange={handleChange('countryCode')}
          defaultCountryCode={values.countryCode}
          showError={touched.contact_number && errors.contact_number}
          errorMessage={errors.contact_number}
        /> */}

        <MyInputs
          label={`${strings.address}*`}
          placeholder={strings.addressPlaceholder}
          value={values.address}
          handleChange={handleChange('address')}
          showError={touched.address && errors.address}
          errorMessage={errors.address}
        />
      </View>
    );
  };
  return (
    <RootView>
      <MyHeader
        title={
          driver ? strings.updateExternalDriver : strings.addExternalDriver
        }
      />
      {/*=====form view======*/}
      <MyKeyboardAvoidingView>
        {formView()}
        <MyButton
          title={strings.submit}
          handlePress={handleSubmit}
          loading={loading}
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default ExternalDriversAddEdit;

const styles = StyleSheet.create({});
