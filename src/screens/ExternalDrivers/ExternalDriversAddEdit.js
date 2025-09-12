import { StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import MyInputs from '../../components/MyInputs';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import PhoneInput from '../../components/PhoneInput';
import { MyButton } from '../../components/Buttons';
import { useFormik } from 'formik';
import { object, string } from 'yup';
import validatePhoneNumber from '../../functions/validatePhoneNumber';
import { ADD_EXTERNAL_DRIVER, UPDATE_EXTERNAL_DRIVER, } from '../../DAL/externalDriver';
import { showSuccessToast } from '../../functions/showToast';
import { Flex, Row } from '../../UIComponents/FlexViews';


const ExternalDriversAddEdit = ({ navigation, route }) => {
  const { jobId, callback, } = route?.params;
  const driver = route?.params?.item;
  const [loading, setLoading] = useState(false);
  const schema = object().shape({
    first_name: string().required('First name is required'),
    last_name: string().required('Last name is required'),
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


  const addDriverToServer = async (payload) => {
    const res = await ADD_EXTERNAL_DRIVER({
      navigation,
      jobId,
      data: payload,
    });
    if (res.code == 200) {
      callback?.(res?.driver?._id, res?.driver);
      showSuccessToast('External driver add successfully');
      navigation.goBack();
    }
    setLoading(false);
  }

  const updateDriverToServer = async (payload) => {
    try {
      const res = await UPDATE_EXTERNAL_DRIVER({
        navigation,
        driverId: driver?._id,
        data: payload,
      });
      if (res.code == 200) {
        callback?.(res?.driver?._id, res?.driver);
        showSuccessToast('External driver updated successfully');
        navigation.goBack();
      }
      setLoading(false);
    } catch (e) {
      console.log("Error in updating driver", e)
      setLoading(false);
    }
  }
  const { values, handleChange, setFieldValue, handleSubmit, errors, touched } =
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
              label="First Name*"
              placeholder="Enter first name"
              value={values.first_name}
              handleChange={handleChange('first_name')}
              showError={touched.first_name && errors.first_name}
              errorMessage={errors.first_name}
            />
          </Flex>
          <View style={{ width: 10 }} />
          <Flex flex={1}>
            <MyInputs
              label="Last Name*"
              placeholder="Enter last name"
              value={values.last_name}
              handleChange={handleChange('last_name')}
              showError={touched.last_name && errors.last_name}
              errorMessage={errors.last_name}
            />
          </Flex>
        </Row>
        <MyInputs
          label="Vehicle Number*"
          placeholder="Enter vehical number"
          value={values.vehicle_number}
          handleChange={handleChange('vehicle_number')}
          showError={touched.vehicle_number && errors.vehicle_number}
          errorMessage={errors.vehicle_number}
        />

        <PhoneInput
          label="Contact Number"
          placeholder="0101000661"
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
      <MyHeader title={driver ? "Update External Driver" : "Add External Driver"} />
      {/*=====form view======*/}
      <MyKeyboardAvoidingView>
        {formView()}
        <MyButton
          title={"Submit"}
          handlePress={handleSubmit}
          loading={loading}
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default ExternalDriversAddEdit;

const styles = StyleSheet.create({});
