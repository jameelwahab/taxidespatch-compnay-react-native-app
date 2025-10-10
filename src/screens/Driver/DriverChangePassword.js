import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import MyInputs from '../../components/MyInputs';
import {Regular} from '../../components/Typography';
import {Formik, useFormik} from 'formik';
import {string, object} from 'yup';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import {MyButton} from '../../components/Buttons';
import {CHANGE_DRIVER_PASSWORD} from '../../DAL/driver';
import {colors} from '../../utils';
import {showSuccessToast} from '../../functions/showToast';

const scheme = object().shape({
  new_password: string()
    .min(6, 'Password must be at least 6 characters')
    .max(25, 'Password must be less than 25 characters')
    .required('New password is required'),
  confirm_password: string()
    .min(6, 'Password must be at least 6 characters')
    .max(25, 'Password must be less than 25 characters')
    .required('Confirm password is required'),
});

const DriverChangePassword = ({navigation, route}) => {
  const {userId} = route?.params;
  console.log(userId, 'userId____');

  const [loader, setLoader] = useState(false);

  const {values, handleChange, handleSubmit, handleBlur, touched, errors} =
    useFormik({
      initialValues: {new_password: '', confirm_password: ''},
      onSubmit: async val => {
        setLoader(true);
        const data = {
          user_id: userId,
          new_password: val.new_password,
          confirm_password: val.confirm_password,
        };

        const res = await CHANGE_DRIVER_PASSWORD({navigation, data});
        setLoader(false);
        if (!!res && res.code == 200) {
          showSuccessToast('Password changed successfully');
          navigation.goBack();
        }
      },
      validationSchema: scheme,
    });

  return (
    <RootView>
      <MyHeader title="Change Password" />
      <MyKeyboardAvoidingView>
        <View>
          <View style={{marginTop: 10}}>
            <MyInputs
              label="New Password"
              placeholder="********"
              value={values?.new_password}
              handleChange={handleChange('new_password')}
              onBlur={handleBlur('new_password')}
              style={{width: '100%'}}
              isPassword={true}
            />
            {!!errors.new_password && touched.new_password && (
              <Regular color={colors.tomato}>{errors.new_password}</Regular>
            )}

            <MyInputs
              label="Confirm Password"
              placeholder="********"
              value={values?.confirm_password}
              handleChange={handleChange('confirm_password')}
              onBlur={handleBlur('confirm_password')}
              style={{width: '100%'}}
              isPassword={true}
            />
            {!!errors.confirm_password && touched.confirm_password && (
              <Regular color={colors.tomato}>{errors.confirm_password}</Regular>
            )}

            <MyButton
              handlePress={handleSubmit}
              title="Reset"
              loading={loader}
              style={{marginTop: 30}}
              letterSpacing={3}
            />
          </View>
        </View>
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default DriverChangePassword;

const styles = StyleSheet.create({});
