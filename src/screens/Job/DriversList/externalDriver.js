import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyInputs from '../../../components/MyInputs';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import PhoneInput from '../../../components/PhoneInput';
import {MyButton} from '../../../components/Buttons';
import {useFormik} from 'formik';
import {object, string} from 'yup';
import validatePhoneNumber from '../../../functions/validatePhoneNumber';
import {ADD_EXTERNAL_DRIVER} from '../../../DAL/externalDriver';
import {showSuccessToast} from '../../../functions/showToast';
import routes from '../../../navigations/routes';
import {Screen} from 'react-native-screens';

const ExternalDriver = ({navigation, route}) => {
  const {jobId} = route?.params;
  console.log('form external driver job id', jobId);
  const [loading, setLoading] = useState(false);
  // form schema
  const schema = object().shape({
    name: string().required('Name is required'),
    vehicle_number: string().required('Vehical number is required'),
    contact_number: string().test(
      'is-valid-phone-number',
      'Please enter a valid phone number',
      (value, param) => {
        if (!value) return false;
        return validatePhoneNumber(value, param?.parent?.countryCode);
      },
    ),
    address: string().required('Address is required'),
  });

  // fromic
  const {values, handleChange, setFieldValue, handleSubmit, errors, touched} =
    useFormik({
      initialValues: {
        name: '',
        vehicle_number: '',
        contact_number: '',
        address: '',
        countryCode: '',
      },
      validationSchema: schema,
      onSubmit: async val => {
        setLoading(true);
        const payload = {
          external_driver_info: {
            name: val.name,
            contact_number: val.countryCode + val.contact_number,
            vehical_number: val.vehicle_number,
            address: val.address,
          },
        };
        console.log(payload);
        const res = await ADD_EXTERNAL_DRIVER({
          navigation,
          jobId,
          data: payload,
        });
        if (res.code == 200) {
          showSuccessToast('External driver add successfully');
          navigation.navigate(routes.drawer, {screen: routes.joblist});
        }
        setLoading(false);
      },
    });

  // form view
  const formView = () => {
    return (
      <View>
        <MyInputs
          label="Name*"
          placeholder="Enter name"
          value={values.name}
          handleChange={handleChange('name')}
          showError={touched.name && errors.name}
          errorMessage={errors.name}
        />
        <MyInputs
          label="Vehicle Number*"
          placeholder="Enter vehical number"
          value={values.vehicle_number}
          handleChange={handleChange('vehicle_number')}
          showError={touched.vehicle_number && errors.vehicle_number}
          errorMessage={errors.vehicle_number}
        />
        <PhoneInput
          label="Contact Number*"
          handleChange={handleChange('contact_number')}
          onCountryChange={handleChange('countryCode')}
          defaultCountryCode={values.countryCode}
          showError={touched.contact_number && errors.contact_number}
          errorMessage={errors.contact_number}
        />

        <MyInputs
          label="Address*"
          placeholder="Enter address"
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
      <MyHeader title="External Driver" />
      {/*=====form view======*/}
      <MyKeyboardAvoidingView>
        {formView()}
        <MyButton
          title="Add Driver"
          handlePress={handleSubmit}
          loading={loading}
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default ExternalDriver;

const styles = StyleSheet.create({});
