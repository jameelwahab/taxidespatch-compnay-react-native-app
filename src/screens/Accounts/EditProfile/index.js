import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView';
import { Image, KeyboardAvoidingView, Pressable, View } from 'react-native';
import { bucketUrl, colors, icons } from '../../../utils';
import { IconButton } from '../../../components/Buttons';
import { useEffect, useState } from 'react';
import ImageSelector from '../../../components/ImageSelector';
import { MyButton } from '../../../components/Buttons';
import { useFormik } from 'formik';
import MyInputs from '../../../components/MyInputs';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import { storage } from '../../../functions/mmkv';
import { Description, Title } from '../../../components/Typography';
import { object, string } from 'yup';
import { UPDATE_COMPANY_INFO, UPLOAD_SINGAL_IMAGE } from '../../../DAL';
import routes from '../../../navigations/routes';
import MyImage from '../../../components/MyImage';
import PhoneInput from '../../../components/PhoneInput';
import validatePhoneNumber from '../../../functions/validatePhoneNumber';
import getPhoneNumberAnditsCounrtyCode from '../../../functions/getPhoneNumberAnditsCounrtyCode';
import { isValidEmail } from '../../../functions/isValidEmail';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, setUserAndToken } from '../../../redux/reducers/userSlice';
import { showSuccessToast } from '../../../functions/showToast';
import * as Yup from 'yup';

const schema = object().shape({
  name: string()
    .min(5, 'Name Should be at least 5 characters long')
    .max(29, "Company can't be more then 20 characters")
    .required('Please Enter the Company name'),
  email: string().test(
    'is-valid-email',
    'Please enter a valid email',
    value => {
      if (!value) return false;
      return isValidEmail(value);
    },
  ),
  // contact_number: string().test(
  //   'is-valid-phone-number',
  //   'Please enter a valid phone number',
  //   (value, param) => {
  //     if (!value) return false;
  //     return validatePhoneNumber(value, param?.parent?.countryCode);
  //   },
  // ),
  contact_number: string().test(
    'is-valid-phone-number',
    'Please enter a valid phone number',
    (value, param) => {
      if (!value) return false;
      console.log('CODE', value, param?.parent?.countryCode);
      return validatePhoneNumber(value, param?.parent?.countryCode);
    },
  ),

  // contact_number: string().required('Please enter contact number'),
  address: string().required('Please enter the company address'),
});

const EditProfile = ({ navigation }) => {
  const [showCameraModel, setShowCameraModel] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user } = useSelector(selectUser);
  const dispatch = useDispatch();

  console.log('user from edit profile', user);
  const {
    values,
    handleChange,
    setFieldValue,
    errors,
    setErrors,
    touched,
    handleSubmit,
    dirty,
  } = useFormik({
    initialValues: {
      logo: undefined,
      name: '',
      email: '',
      contact_number: '',
      address: '',
      countryCode: '',
    },
    validationSchema: () => {
      if (dirty) {
        return schema;
      }
      return object();
    },
    onSubmit: async val => {
      setLoading(true);

      const img_res =
        values.logo == undefined || typeof values.logo == 'string'
          ? 'true'
          : await uploadImg();

      if (typeof img_res == 'string') {
        const res = await UPDATE_COMPANY_INFO({
          data: {
            email: val.email,
            name: val.name,
            contact_number: val.countryCode + val.contact_number,
            address: val.address,
            logo: img_res == 'true' ? values.logo : img_res,
          },
        });
        if (!!res && res.code == 200) {
          showSuccessToast('Profile updated successfully');
          storage.set('user', JSON.stringify(res.company));
          dispatch(setUserAndToken({ user: res.company, token: res.token }));
          navigation.goBack();
        }
      }

      setLoading(false);
    },
  });

  const uploadImg = async () => {
    const file = new FormData();
    file.append('file', values.logo);
    return UPLOAD_SINGAL_IMAGE({ file })
      .then(res => res.path)
      .catch(_ => undefined);
  };

  useEffect(() => {
    for (const [key, value] of Object.entries(user)) {
      if (key == 'contact_number') {
        let obj = getPhoneNumberAnditsCounrtyCode(value);
        if (!!obj?.phone) {
          setFieldValue('contact_number', obj.phone);
        }
        if (obj?.country) {
          setFieldValue('countryCode', obj.country?.dial_code);
        }
      } else {
        setFieldValue(key, value);
      }
    }
  }, []);
  // useEffect(() => {
  //   for (const [key, value] of Object.entries(user || {})) {
  //     if (key === 'contact_number' && value) {
  //       const result = getPhoneNumberAnditsCounrtyCode(value) || {};
  //       setFieldValue('contact_number', result.phone || '');
  //       setFieldValue('countryCode', result.country?.dial_code || '');
  //     } else {
  //       setFieldValue(key, value || '');
  //     }
  //   }
  // }, []);

  const headerView = () => {
    function imgCheck() {
      return typeof values.logo == 'string'
        ? bucketUrl + values.logo
        : values.logo.uri;
    }
    return (
      <View
        style={{ alignItems: 'center', justifyContent: 'center', marginTop: 20 }}>
        <View style={{ borderRadius: 100 }}>
          {!!values.logo ? (
            <Pressable>
              <MyImage
                source={{ uri: imgCheck() }}
                style={{ height: 80, width: 80 }}
                imageStyle={{ borderRadius: 100 }}
              />
            </Pressable>
          ) : (
            <View
              style={{
                height: 80,
                width: 80,
                borderRadius: 100,
                backgroundColor: colors.secondary + '50',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <Title fontSize={30}>{values.name[0]}</Title>
            </View>
          )}
          <IconButton
            handlePress={() => setShowCameraModel(true)}
            icon={() => icons.edit2(undefined, 15)}
            color={colors.lightBG}
            style={{ position: 'absolute', right: 0, bottom: 0 }}
            size={25}
          />
        </View>
      </View>
    );
  };

  const formsView = () => {
    return (
      <View style={{}}>
        <MyInputs
          label="Company Name"
          placeholder="your company name"
          value={values.name}
          handleChange={handleChange('name')}
          showError={touched.name && errors.name}
          errorMessage={errors.name}
        />

        <MyInputs
          label="Email"
          placeholder="company@example.com"
          value={values.email}
          handleChange={handleChange('email')}
          showError={touched.email && errors.email}
          errorMessage={errors.email}
        />

        <PhoneInput
          label="Contact Number"
          placeholder="Your number"
          isNumber={true}
          value={values.contact_number}
          handleChange={handleChange('contact_number')}
          onCountryChange={handleChange('countryCode')}
          defaultCountryCode={values.countryCode}
          showError={touched.contact_number && errors.contact_number}
          errorMessage={errors.contact_number}
        />

        <MyInputs
          label="Address"
          placeholder="Some place only you know"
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
      <MyHeader title="Edit Profile" />
      <MyKeyboardAvoidingView>
        {headerView()}
        {formsView()}
        <MyButton loading={loading} title="Save" handlePress={handleSubmit} />
        <ImageSelector
          isVisible={showCameraModel}
          closeModal={() => setShowCameraModel(false)}
          onImagePicked={res => {
            setFieldValue('logo', res);
          }}
        />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default EditProfile;
