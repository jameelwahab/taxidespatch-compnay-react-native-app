import {View, StyleSheet, TouchableOpacity} from 'react-native';
import RootView from '../../components/RootView';
import {Heading, Regular} from '../../components/Typography';
import {Formik} from 'formik';
import MyInputs from '../../components/MyInputs';
import {colors, icons} from '../../utils';
import {IconButton, MyButton} from '../../components/Buttons';
import routes from '../../navigations/routes';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import {EMAIL_VERIFY} from '../../DAL';
import {string, object} from 'yup';
import {useState} from 'react';
import {isValidEmail} from '../../functions/isValidEmail';

const schema = object().shape({
  email: string().test(
    'is-valid-email',
    'Please enter a valid email',
    value => {
      if (!value) return false;
      return isValidEmail(value);
    },
  ),
});

const ForgotPass = ({navigation}) => {
  const [serverErro, setServerError] = useState(undefined);
  const [loading, setLoading] = useState(false);
  return (
    <RootView
      backgroundColor={colors.lightBG}
      statusColor={colors.lightBG}
      barStyle="dark-content">
      <MyKeyboardAvoidingView>
        <View style={__styles.container}>
          <IconButton
            style={{marginTop: 15}}
            icon={icons.back}
            color={colors.lightBG}
            handlePress={() => navigation.goBack()}
          />

          <View style={{alignItems: 'center', paddingTop: '15%'}}>
            <Heading fontSize={25}>Reseting your password</Heading>
            <Regular color={colors.icon} fontFamily="m">
              Please enter your email. So we could verify it.
            </Regular>
          </View>

          <Formik
            initialValues={{email: '', password: ''}}
            onSubmit={async ({email}) => {
              setServerError('');
              setLoading(true);
              try {
                const res = await EMAIL_VERIFY({
                  data: {email: email.toLowerCase()},
                });
                if (!!res && res.code == 200) {
                  navigation.navigate(routes.OTP, {email: email.toLowerCase()});
                }
              } catch (e) {
                console.log(e, 'error');
              } finally {
                setLoading(false);
              }
            }}
            validationSchema={schema}>
            {({values, handleChange, handleSubmit, errors, touched}) => (
              <View style={{marginTop: 10}}>
                <MyInputs
                  label="Email"
                  value={values.email}
                  handleChange={handleChange('email')}
                  placeholder="Johnsmith@gmail.com"
                  style={{width: '100%'}}
                  autoFocus={true}
                  showError={!!errors.email && touched.email}
                  errorMessage={errors.email}
                />
                <MyButton
                  handlePress={handleSubmit}
                  loading={loading}
                  title="Verify"
                  style={{marginTop: 30}}
                  letterSpacing={3}
                />
              </View>
            )}
          </Formik>
        </View>
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

const __styles = StyleSheet.create({
  container: {},
});

export default ForgotPass;
