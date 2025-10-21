import {View, StyleSheet} from 'react-native';
import RootView from '../../../components/RootView';
import {useFormik} from 'formik';
import MyInputs from '../../../components/MyInputs';
import {MyButton} from '../../../components/Buttons';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import MyHeader from '../../../components/MyHeader';
import {CHANGE_PASSWORD} from '../../../DAL';
import {string, object} from 'yup';
import {Regular} from '../../../components/Typography';
import {colors} from '../../../utils';
import {showSuccessToast} from '../../../functions/showToast';
import {useState} from 'react';
import strings from '../../../utils/strings';

const scheme = object().shape({
  old_password: string().required(strings.oldPasswordRequiredMessage),
  new_password: string()
    .min(6, strings.passwordMinErrorMessage)
    .max(25, strings.passwordMaxErrorMessage)
    .required(strings.passwordRequiredErrorMessage),
  confirm_password: string()
    .min(6, strings.passwordMinErrorMessage)
    .max(25, strings.passwordMaxErrorMessage)
    .required(strings.passwordRequiredErrorMessage),
});

const ChangeAccountPassword = ({navigation}) => {
  const [loader, setLoader] = useState(false);

  const {values, handleChange, handleSubmit, handleBlur, touched, errors} =
    useFormik({
      initialValues: {old_password: '', new_password: '', confirm_password: ''},
      onSubmit: async val => {
        setLoader(true);
        const res = await CHANGE_PASSWORD({data: {...val, logout_from: 'all'}});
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
        <View style={__styles.container}>
          <View style={{marginTop: 10}}>
            <MyInputs
              label={strings.oldPassword}
              placeholder={strings.passwordPlaceholder}
              value={values?.old_password}
              handleChange={handleChange('old_password')}
              onBlur={handleBlur('old_password')}
              style={{width: '100%'}}
              isPassword={true}
            />
            {!!errors.old_password && touched.old_password && (
              <Regular color={colors.tomato}>{errors.old_password}</Regular>
            )}

            <MyInputs
              label={strings.newPassword}
              placeholder={strings.passwordPlaceholder}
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
              label={strings.confirmPassword}
              placeholder={strings.passwordPlaceholder}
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
              title={strings.reset}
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

const __styles = StyleSheet.create({
  container: {},
});

export default ChangeAccountPassword;
