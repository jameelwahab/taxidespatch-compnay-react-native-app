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
import strings from '../../utils/strings';
import MySpacer from '../../components/MySpacer';

const scheme = object().shape({
  new_password: string()
    .min(6, strings.passwordMinErrorMessage)
    .max(25, strings.passwordMaxErrorMessage)
    .required(strings.newPasswordRequiredErrorMessage),
  confirm_password: string()
    .min(6, strings.passwordMinErrorMessage)
    .max(25, strings.passwordMaxErrorMessage)
    .required(strings.confirmPasswordRequiredErrorMessage),
});

const DriverChangePassword = ({navigation, route}) => {
  const {userId} = route?.params;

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
          showSuccessToast(strings.changePasswordSuccessMessage);
          navigation.goBack();
        }
      },
      validationSchema: scheme,
    });

  return (
    <RootView>
      <MyHeader title={strings.changePassword} />
      <MyKeyboardAvoidingView>
        <View>
          <MyInputs
            label={`${strings.newPassword}*`}
            placeholder={strings.passwordPlaceholder}
            value={values?.new_password}
            handleChange={handleChange('new_password')}
            onBlur={handleBlur('new_password')}
            isPassword={true}
          />
          {!!errors.new_password && touched.new_password && (
            <Regular color={colors.tomato}>{errors.new_password}</Regular>
          )}

          <MyInputs
            label={`${strings.confirmPassword}*`}
            placeholder={strings.passwordPlaceholder}
            value={values?.confirm_password}
            handleChange={handleChange('confirm_password')}
            onBlur={handleBlur('confirm_password')}
            isPassword={true}
          />
          {!!errors.confirm_password && touched.confirm_password && (
            <Regular color={colors.tomato}>{errors.confirm_password}</Regular>
          )}
          <MySpacer />
          <MyButton
            handlePress={handleSubmit}
            title={strings.reset}
            loading={loader}
            letterSpacing={3}
          />
        </View>
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default DriverChangePassword;

const styles = StyleSheet.create({});
