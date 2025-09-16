import dayjs from 'dayjs';
import {Formik} from 'formik';
import React, {useEffect, useRef, useState} from 'react';
import {Dimensions, Keyboard, Platform, Pressable, View} from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import * as Yup from 'yup';
import {IconButton, MyButton, formRatioBtn} from '../../components/Buttons';
import ImageUploader from '../../components/ImageUploader';
import MyCalender from '../../components/MyCalender';
import MyHeader from '../../components/MyHeader';
import MyInputs from '../../components/MyInputs';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import MyLoader from '../../components/MyLoader';
import MyModalList from '../../components/MyModalList';
import PhoneInput from '../../components/PhoneInput';
import RootView from '../../components/RootView';
import {Description, Regular, Title} from '../../components/Typography';
import {
  ADD_DRIVER,
  CAR_CATEGORIES,
  CHECK_DRIVER_EXIST,
  UPDATE_DRIVER,
  UPLOAD_MULTIPLE_IMAGE,
  UPLOAD_SINGAL_IMAGE,
} from '../../DAL';
import isArray from '../../functions/isArray';
import {isValidEmail} from '../../functions/isValidEmail';
import {showErrorToast, showSuccessToast} from '../../functions/showToast';
import validatePhoneNumber from '../../functions/validatePhoneNumber';
import useBackHandler from '../../hooks/useBackHandler';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {bucketUrl, colors, icons} from '../../utils';

const width = Dimensions.get('screen').width;

const EditAddDriver = ({navigation, route}) => {
  const {item, index: headerIndex, callback, editType} = route.params;
  console.log('Item', editType);
  const data = useRef(
    !!item
      ? {
          firstName: item?.first_name,
          lastName: item?.last_name,
          gender: item?.gender,
          dateofbirth: dayjs(item?.date_of_birth).format('DD-MM-YYYY'),
          contactnumber: item?.contact_number,
          address: item?.address,
          profile: item?.image,
          email: item?.email.toLowerCase(),
          licenceID: item?.licence_no,
          licenceExpiry: dayjs(item?.licence_expiry_date).format('DD-MM-YYYY'),
          licenceFrontImg: item?.licence_front_image,
          licenceBackImg: item?.licence_back_image,
          brand: item?.vehicle_id?.make,
          modelname: item?.vehicle_id?.variant,
          modelyear: item?.vehicle_id?.model,
          carnumber: item?.vehicle_id?.plate_number,
          seats: item?.vehicle_id?.number_of_seats,
          carType: item?.vehicle_id?.vehicle_category_info,
          carImages: item?.vehicle_id?.images,
          insuranceid: item?.vehicle_id?.insurance_info?.insurance_id,
          insuranceExpiry: dayjs(
            item?.vehicle_id?.insurance_info?.insurance_expiry_date,
          ).format('DD-MM-YYYY'),
          insuranceImges: item?.vehicle_id?.insurance_info?.insurance_documents,
          taxiID: item?.vehicle_id?.taxi_licence_info?.licence_id,
          taxiExpiry: dayjs(
            item?.vehicle_id?.taxi_licence_info?.licence_expiry_date,
          ).format('DD-MM-YYYY'),
          taxiImages: item?.vehicle_id?.taxi_licence_info?.licence_documents,
          motID: item?.vehicle_id?.mot_info?.mot_id,
          motExpiry: dayjs(item?.vehicle_id?.mot_info?.mot_expiry_date).format(
            'DD-MM-YYYY',
          ),
          motImages: item?.vehicle_id?.mot_info?.mot_documents,
        }
      : {},
  );
  const isEdit = !!item;
  const swiperRef = useRef(null);
  const ref_calender1 = useRef(null);
  const ref_calender2 = useRef(null);
  const ref_calender3 = useRef(null);
  const ref_car_selection = useRef(null);
  const [carCategoriesList, setCarCategoriesList] = useState([]);
  const [currSwiper, setCurrSwiper] = useState(isEdit ? headerIndex : 0);
  const [loaders, setLoaders] = useState(false);
  console.log('edit______', isEdit);

  const validationSchema = Yup.object().shape({
    firstName: Yup.string().required('First name is required'),

    lastName: Yup.string().required('Last name is required'),

    gender: Yup.string()
      .oneOf(['male', 'female'], 'Invalid gender')
      .required('Gender is required'),

    dateofbirth: Yup.date()
      .required('Date of birth is required')
      .max(new Date(), 'Date of birth cannot be in the future'),

    contactnumber: Yup.string().test(
      'is-valid-phone-number',
      'Please enter a valid phone number',
      (value, param) => {
        if (!value) return false;
        return validatePhoneNumber(value, param?.parent?.countryCode);
      },
    ),

    // address: Yup.string()
    //   .required('Address is required')
    //   .min(5, 'Address must be at least 5 characters'),
    address: Yup.string()
      .required('Address is required')
      .min(5, 'Address must be at least 5 characters')
      .trim()
      .matches(/^(?!\s*$).+$/, 'Address cannot be empty or spaces only'),

    profile: Yup.mixed()
      .nullable()
      .optional()
      .test(
        'is-valid-profile',
        'Profile must be a valid string or object with uri',
        value => {
          // Allow null, undefined, or empty values
          if (!value || value === '' || value === null || value === undefined) {
            return true;
          }

          // If it's a string, check it's not empty
          if (typeof value === 'string') {
            return value.trim() !== '';
          }

          // If it's an object, check it has a valid uri
          if (typeof value === 'object' && value !== null) {
            return typeof value.uri === 'string' && value.uri.trim() !== '';
          }

          return false;
        },
      ),
  });

  const validationAuth = Yup.object().shape({
    email: Yup.string()
      .required('Email is required')
      .test('is-valid-email', 'Please enter a valid email', value => {
        if (!value) return false;
        return isValidEmail(value);
      }),

    password: Yup.string()
      .min(6, 'Password must be at least 6 characters')
      .max(25, 'Password must be less than 25 characters')
      .required('Password is required'),
  });

  const licenceAuth = Yup.object().shape({
    licenceID: Yup.string().required('Licence ID is required'),

    // licenceExpiry: Yup.date().required('Licence expiry date is required'),
    licenceExpiry: Yup.date().required('Licence expiry date is required'),
    // .min(new Date(), 'Licence expiry date cannot be in the past'),

    licenceFrontImg: Yup.mixed()
      .nullable()
      .optional()
      .test('is-string-or-object-with-uri', 'Invalid image format', value => {
        if (!value) return true;
        if (typeof value === 'string') return true;
        if (typeof value === 'object' && value !== null) {
          return typeof value.uri === 'string' && value.uri.trim() !== '';
        }
        return false;
      }),

    licenceBackImg: Yup.mixed()
      .nullable()
      .optional()
      .test('is-string-or-object-with-uri', 'Invalid image format', value => {
        if (!value) return true;
        if (typeof value === 'string') return true;
        if (typeof value === 'object' && value !== null) {
          return typeof value.uri === 'string' && value.uri.trim() !== '';
        }
        return false;
      }),

    // licenceBackImg: Yup.object().nullable().optional().shape({
    //   uri: Yup.string().optional(),
    // }),
  });

  const carAuth = Yup.object().shape({
    brand: Yup.string().required('Brand is required'),
    modelname: Yup.string().required('Model name is required'),
    modelyear: Yup.string().required('Model year is required'),
    carnumber: Yup.string().required('Vehicle registration number is required'),
    seats: Yup.number()
      .typeError('Seats must be a number')
      .required('Seats is required'),
    carType: Yup.object()
      .nullable(false)
      .required('Vehicle type is required')
      .shape({
        name: Yup.string().required('Vehicle type is required'),
        _id: Yup.string().required('Vehicle type is required'),
      }),
    carImages: Yup.array()
      .of(
        Yup.mixed().test(
          'image-format',
          'Each Vehicle image must be a string or an object with a valid uri',
          value => {
            if (typeof value === 'string') {
              return !!value.trim();
            }
            if (typeof value === 'object' && value !== null) {
              return typeof value.uri === 'string' && !!value.uri.trim();
            }
            return false;
          },
        ),
      )
      // .min(1, 'Car Images are required')
      // .required('Car Images are required'),
      .nullable()
      .optional(),
    insuranceid: Yup.string().required('Insurance ID is required'),
    insuranceExpiry: Yup.date().required('Insurance expiry date is required'),
    insuranceImges: Yup.array()
      .of(
        Yup.mixed().test(
          'image-format',
          'Each insurance image must be a string or an object with a valid uri',
          value => {
            if (typeof value === 'string') {
              return !!value.trim();
            }
            if (typeof value === 'object' && value !== null) {
              return typeof value.uri === 'string' && !!value.uri.trim();
            }
            return false;
          },
        ),
      )
      // .min(1, 'Insurance Images are required')
      // .required('Insurance Images are required')
      // .required('Insurance Images are required'),
      .nullable()
      .optional(),
    taxiID: Yup.string().required('Taxi ID is required'),
    taxiExpiry: Yup.date().required('Taxi expiry date is required'),
    taxiImages: Yup.array()
      .of(
        Yup.mixed().test(
          'image-format',
          'Each taxi image must be a string or an object with a valid uri',
          value => {
            if (typeof value === 'string') {
              return !!value.trim();
            }
            if (typeof value === 'object' && value !== null) {
              return typeof value.uri === 'string' && !!value.uri.trim();
            }
            return false;
          },
        ),
      )
      // .min(1, 'Taxi Images are required')
      // .required('Taxi Images are required')
      // .required('Taxi Images are required'),
      .nullable()
      .optional(),
    motID: Yup.string().required('MOT ID is required'),
    motExpiry: Yup.date().required('MOT expiry date is required'),
    motImages: Yup.array()
      .of(
        Yup.mixed().test(
          'image-format',
          'Each mot image must be a string or an object with a valid uri',
          value => {
            if (typeof value === 'string') {
              return !!value.trim();
            }
            if (typeof value === 'object' && value !== null) {
              return typeof value.uri === 'string' && !!value.uri.trim();
            }
            return false;
          },
        ),
      )
      // .min(1, 'MOT Images are required'),
      .nullable()
      .optional(),
  });

  const getCarCategories = async () => {
    let res = await CAR_CATEGORIES({navigation});
    if (res.code == 200) {
      setCarCategoriesList(res.vehicle_categories);
    }
  };

  useEffect(() => {
    getCarCategories();
  }, []);

  const checkDriverExistAlready = async obj => {
    let resp = await CHECK_DRIVER_EXIST({
      data: {email: obj.email.toLowerCase(), type: 2},
      navigation,
    });
    if (resp.code == 200) {
      return !resp.is_exist;
    } else {
      return true;
    }
  };

  const addDriverToServer = async obj => {
    let resp = await ADD_DRIVER({data: obj, navigation});
    if (resp.code == 200) {
      callback?.(null, resp?.driver);
      showSuccessToast(resp?.message);
      setLoaders(false);
      navigation.goBack();
    } else {
      setLoaders(false);
    }
  };

  const updDriverToServer = async obj => {
    let resp = await UPDATE_DRIVER({data: obj, navigation, driverId: item._id});
    if (resp.code == 200) {
      callback(resp?.driver?._id, resp?.driver);
      showSuccessToast(resp?.message);
      setLoaders(false);
      navigation.goBack();
    } else {
      setLoaders(false);
    }
  };

  const handleSubmitData = async () => {
    try {
      setLoaders(true);
      let arr = [];

      let profile = data.current.profile;
      let licenceFrontImg = data.current.licenceFrontImg;
      let licenceBackImg = data.current.licenceBackImg;
      let carImages = data.current.carImages || [];
      let insuranceImges = data.current.insuranceImges || [];
      let taxiImages = data.current.taxiImages || [];
      let motImages = data.current.motImages || [];

      if (profile?.uri) {
        let fd = new FormData();
        fd.append('file', profile);
        arr.push(UPLOAD_SINGAL_IMAGE({file: fd, navigation}));
      } else {
        arr.push({path: profile});
      }

      if (licenceFrontImg?.uri) {
        let fd1 = new FormData();
        fd1.append('file', licenceFrontImg);
        arr.push(UPLOAD_SINGAL_IMAGE({file: fd1, navigation}));
      } else {
        arr.push({path: licenceFrontImg});
      }

      if (licenceBackImg?.uri) {
        let fd2 = new FormData();
        fd2.append('file', licenceBackImg);
        arr.push(UPLOAD_SINGAL_IMAGE({file: fd2, navigation}));
      } else {
        arr.push({path: licenceBackImg});
      }

      let fd3 = new FormData();
      console.log(carImages, 'carImages');
      carImages.forEach(el => {
        if (el?.uri) {
          fd3.append('file', el);
        }
      });
      carImages = carImages.filter(el => !el?.uri);
      if (fd3.getParts().length > 0) {
        arr.push(UPLOAD_MULTIPLE_IMAGE({file: fd3, navigation}));
      } else {
        arr.push({path: []});
      }

      let fd4 = new FormData();
      insuranceImges.forEach(el => {
        if (el?.uri) {
          fd4.append('file', el);
        }
      });
      insuranceImges = insuranceImges.filter(el => !el?.uri);
      if (fd4.getParts().length > 0) {
        arr.push(UPLOAD_MULTIPLE_IMAGE({file: fd4, navigation}));
      } else {
        arr.push({path: []});
      }

      let fd5 = new FormData();
      taxiImages.forEach(el => {
        if (el?.uri) {
          fd5.append('file', el);
        }
      });
      taxiImages = taxiImages.filter(el => !el?.uri);
      if (fd5.getParts().length > 0) {
        arr.push(UPLOAD_MULTIPLE_IMAGE({file: fd5, navigation}));
      } else {
        arr.push({path: []});
      }

      let fd6 = new FormData();
      motImages.forEach(el => {
        if (el?.uri) {
          fd6.append('file', el);
        }
      });
      motImages = motImages.filter(el => !el?.uri);
      if (fd6.getParts().length > 0) {
        arr.push(UPLOAD_MULTIPLE_IMAGE({file: fd6, navigation}));
      } else {
        arr.push({path: []});
      }

      let uploadedImages = await Promise.all(arr);

      profile = uploadedImages[0]?.path;
      licenceFrontImg = uploadedImages[1]?.path;
      licenceBackImg = uploadedImages[2]?.path;
      carImages = [...carImages, ...uploadedImages[3]?.path];
      insuranceImges = [...insuranceImges, ...uploadedImages[4]?.path];
      taxiImages = [...taxiImages, ...uploadedImages[5]?.path];
      motImages = [...motImages, ...uploadedImages[6]?.path];

      let obj = {
        first_name: data.current.firstName,
        last_name: data.current.lastName,
        date_of_birth: dayjs(data.current.dateofbirth, 'DD-MM-YYYY').format(
          'YYYY-MM-DD',
        ),
        contact_number: !!data.current.countryCode
          ? data.current.countryCode + data.current.contactnumber
          : data.current.contactnumber,
        address: data.current.address,
        image: profile,
        gender: data.current.gender,
        email: data.current.email,
        password: data.current.password || undefined,
        licence_no: data.current.licenceID,
        licence_expiry_date: dayjs(
          data.current.licenceExpiry,
          'DD-MM-YYYY',
        ).format('YYYY-MM-DD'),
        licence_front_image: licenceFrontImg,
        licence_back_image: licenceBackImg,
        // status: true,
        status: data.current.status == 'active' ? true : false,
        vehicle_info: {
          status: true,
          make: data.current.brand,
          model: data.current.modelyear,
          variant: data.current.modelname,
          // year: data.current.modelyear,
          plate_number: data.current.carnumber,
          vehicle_category_id: data.current.carType._id,
          number_of_seats: data.current.seats,
          images: carImages,
          insurance_info: {
            insurance_id: data.current.insuranceid,
            insurance_expiry_date: dayjs(
              data.current.insuranceExpiry,
              'DD-MM-YYYY',
            ).format('YYYY-MM-DD'),
            insurance_documents: insuranceImges,
          },
          mot_info: {
            mot_id: data.current.motID,
            mot_expiry_date: dayjs(data.current.motExpiry, 'DD-MM-YYYY').format(
              'YYYY-MM-DD',
            ),
            mot_documents: motImages,
          },
          taxi_licence_info: {
            licence_id: data.current.taxiID,
            licence_expiry_date: dayjs(
              data.current.taxiExpiry,
              'DD-MM-YYYY',
            ).format('YYYY-MM-DD'),
            licence_documents: taxiImages,
          },
        },
      };
      console.log(obj, 'obj');
      if (isEdit) {
        updDriverToServer(obj);
      } else {
        addDriverToServer(obj);
      }
    } catch (error) {
      console.log(error, 'error');
      setLoaders(false);
      showErrorToast(error.message);
    }
  };

  const handleSubmit = async values => {
    data.current = {...data.current, ...values};
    try {
      let index = swiperRef?.current?.getCurrentIndex();
      if (
        (index == 1 && !isEdit) ||
        (index == 1 && isEdit && item?.email != data.current.email)
      ) {
        let isExist = await checkDriverExistAlready(data.current);
        if (!isExist) {
          showErrorToast('Driver already exist with this email', 'Alert');
          return;
        }
      }
      if (currSwiper < 3 && !isEdit) {
        swiperRef.current?.scrollToIndex({index: index + 1, animated: true});
      } else {
        handleSubmitData();
      }
    } catch (error) {}
  };

  useEffect(() => {
    if (!isEdit) {
      swiperRef.current?.scrollToIndex({index: currSwiper, animated: true});
    } else {
      swiperRef.current?.scrollToIndex({index: headerIndex, animated: false});
    }
  }, [currSwiper]);

  const haneBackPress = () => {
    if (currSwiper == 0 || isEdit) {
      navigation.goBack();
      return true;
    } else {
      swiperRef.current?.scrollToIndex({index: currSwiper - 1, animated: true});
      return true;
    }
  };

  useBackHandler(haneBackPress);

  const headerViews = () => {
    if (isEdit) return false;

    let curIndex = currSwiper;

    return (
      <Row paddingHorizontal={10} style={{paddingTop: 20}}>
        {headerList.map((el, index) => (
          <React.Fragment key={index}>
            <Pressable style={{alignItems: 'center', justifyContent: 'center'}}>
              <IconButton
                handlePress={() => {
                  if (swiperRef?.current?.getCurrentIndex() > index) {
                    swiperRef?.current?.scrollToIndex({
                      index: index,
                      animated: true,
                    });
                  }
                }}
                icon={() =>
                  curIndex > index
                    ? icons.check(colors.white, 14)
                    : el.icon(
                        curIndex > index || index == curIndex
                          ? colors.divider
                          : undefined,
                        16,
                      )
                }
                color={
                  curIndex > index || index == curIndex
                    ? colors.secondary
                    : colors.divider
                }
                size={35}
              />
              <Regular fontSize={11} fontFamily="s">
                {el.title}
              </Regular>
            </Pressable>
            {index != 3 && (
              <View
                style={{
                  // width: width / (Platform.OS == 'android' ? 6.6 : 5.6),
                  flex: 1,
                  backgroundColor:
                    curIndex - 1 == index
                      ? undefined
                      : curIndex > index
                      ? colors.secondary
                      : colors.divider,
                  height: 5,
                  borderRadius: 50,
                  marginTop: 17,
                  marginHorizontal: 3,
                  overflow: 'hidden',
                }}>
                {curIndex - 1 == index && (
                  <Row>
                    {[...Array(15)].map((_, index) => (
                      <View
                        key={index}
                        style={{
                          backgroundColor: colors.secondary,
                          borderRadius: 50,
                          width: 5,
                          height: 5,
                          marginRight: 5,
                        }}
                      />
                    ))}
                  </Row>
                )}
              </View>
            )}
          </React.Fragment>
        ))}
      </Row>
    );
  };

  const infoForms = () => {
    return (
      <MyKeyboardAvoidingView>
        <View>
          <Formik
            initialValues={{
              firstName:
                isEdit && headerIndex == 0 && !!item?.first_name
                  ? item.first_name
                  : '',
              lastName:
                isEdit && headerIndex == 0 && !!item?.last_name
                  ? item.last_name
                  : '',
              gender:
                isEdit && headerIndex == 0 && !!item?.gender
                  ? item.gender
                  : 'male',
              dateofbirth:
                isEdit && headerIndex == 0 && !!item?.date_of_birth
                  ? dayjs(item.date_of_birth).format('DD-MM-YYYY')
                  : '',
              contactnumber:
                isEdit && headerIndex == 0 && !!item?.contact_number
                  ? item.contact_number
                  : '',
              countryCode: '',
              address:
                isEdit && headerIndex == 0 && !!item?.address
                  ? item.address
                  : '',
              profile:
                isEdit && headerIndex == 0 && !!item?.image ? item.image : null,
              status: isEdit
                ? headerIndex == 0 && !!item.status
                  ? 'active'
                  : 'inactive'
                : 'active',
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}>
            {({
              handleSubmit,
              values,
              errors,
              handleChange,
              touched,
              setFieldValue,
            }) => {
              return (
                <View
                  style={{
                    width: width,
                    paddingHorizontal: 10,
                    marginTop: isEdit ? 10 : 20,
                  }}>
                  <Title>Personal Info</Title>
                  <Description>
                    Please fill the driver personal information in belows
                    fields.
                  </Description>
                  <View>
                    <MyInputs
                      label="First Name"
                      value={values.firstName}
                      placeholder="John"
                      handleChange={handleChange('firstName')}
                      showError={touched.firstName && errors.firstName}
                      errorMessage={errors.firstName}
                    />
                    <MyInputs
                      label="Last Name"
                      placeholder="Smith"
                      value={values.lastName}
                      handleChange={handleChange('lastName')}
                      showError={touched.lastName && errors.lastName}
                      errorMessage={errors.lastName}
                    />
                    <ImageUploader
                      style={{marginTop: 10, marginBottom: 5}}
                      defaultImg={
                        values?.profile ? bucketUrl + values?.profile : null
                      }
                      onImageSelected={img => setFieldValue('profile', img)}
                      showError={touched.profile && errors.profile}
                      errorMessage={errors.profile}
                    />

                    {formRatioBtn({
                      title: 'Gender',
                      list: ['male', 'female'],
                      selected: values.gender,
                      handleSelect: el => setFieldValue('gender', el),
                      style: {marginBottom: -5},
                    })}

                    <MyCalender
                      typeDateOfBirth="dateOfBirth"
                      ref={ref_calender1}
                      onDateSelected={(date, type) => {
                        setFieldValue(
                          'dateofbirth',
                          dayjs(date).format('DD-MM-YYYY'),
                        );
                      }}
                    />

                    <MyInputs
                      label="Date of Birth"
                      placeholder="DD-MM-YYYY"
                      value={values.dateofbirth}
                      onPress={() =>
                        ref_calender1.current.openModal(
                          values.dateofbirth,
                          'dateofbirth',
                        )
                      }
                      rightIcon={() => icons.calendar()}
                      showError={touched.dateofbirth && errors.dateofbirth}
                      errorMessage={errors.dateofbirth}
                    />

                    <PhoneInput
                      label="Contact Number"
                      placeholder="0101000661"
                      isNumber={true}
                      value={values.contactnumber}
                      handleChange={handleChange('contactnumber')}
                      onCountryChange={handleChange('countryCode')}
                      showError={touched.contactnumber && errors.contactnumber}
                      errorMessage={errors.contactnumber}
                    />
                    <MyInputs
                      label="Address"
                      placeholder="Uk, London, Street 145"
                      value={values.address}
                      handleChange={handleChange('address')}
                      showError={touched.address && errors.address}
                      errorMessage={errors.address}
                    />

                    {formRatioBtn({
                      title: 'Status',
                      list: ['active', 'inactive'],
                      selected: values.status,
                      handleSelect: el => setFieldValue('status', el),
                      style: {marginTop: 10},
                    })}
                  </View>
                  <MyButton
                    style={{marginTop: 15}}
                    handlePress={handleSubmit}
                    title={currSwiper != 3 && !isEdit ? 'Next' : 'Submit'}
                  />
                </View>
              );
            }}
          </Formik>
        </View>
      </MyKeyboardAvoidingView>
    );
  };

  const authForms = () => {
    return (
      <MyKeyboardAvoidingView keyboardVerticalOffset={75}>
        <Formik
          initialValues={{
            email:
              isEdit && headerIndex == 1 && !!item?.email ? item.email : '',
            password: '',
          }}
          validationSchema={validationAuth}
          onSubmit={values => handleSubmit(values)}>
          {({
            handleSubmit,
            values,
            errors,
            handleChange,
            handleBlur,
            touched,
          }) => {
            return (
              <View
                style={{
                  flex: 1,
                  width: width,
                  paddingHorizontal: 10,
                  marginBottom: 25,
                  marginTop: isEdit ? 10 : 20,
                }}>
                <Title>Account Credentials</Title>
                <Description>
                  Please Enter the email and password that driver would use to
                  login into the app.
                </Description>
                <View style={{marginTop: 10}}>
                  <MyInputs
                    isEmail={true}
                    label="Email"
                    value={values.email}
                    handleChange={handleChange('email')}
                    placeholder="Johnsmith@gmail.com"
                    style={{width: '100%'}}
                    showError={touched.email && errors.email}
                    errorMessage={errors.email}
                  />

                  {!isEdit && (
                    <MyInputs
                      label="Password"
                      placeholder="Enter password"
                      value={values.password}
                      handleChange={handleChange('password')}
                      onBlur={handleBlur('password')}
                      isPassword={true}
                      showError={touched.password && errors.password}
                      errorMessage={errors.password}
                    />
                  )}
                </View>
                <MyButton
                  style={{marginTop: 15}}
                  handlePress={() => {
                    Keyboard.dismiss();
                    handleSubmit();
                  }}
                  title={currSwiper != 3 && !isEdit ? 'Next' : 'Submit'}
                />
              </View>
            );
          }}
        </Formik>
      </MyKeyboardAvoidingView>
    );
  };

  const licenceView = () => {
    return (
      <MyKeyboardAvoidingView keyboardVerticalOffset={75}>
        <Formik
          initialValues={{
            licenceID:
              isEdit && headerIndex == 2 && !!item?.licence_no
                ? item.licence_no
                : '',
            licenceExpiry:
              isEdit && headerIndex == 2 && !!item?.licence_expiry_date
                ? dayjs(item.licence_expiry_date).format('DD-MM-YYYY')
                : '',
            licenceFrontImg:
              isEdit && headerIndex == 2 && !!item?.licence_front_image
                ? item.licence_front_image
                : null,

            licenceBackImg:
              isEdit && headerIndex == 2 && !!item?.licence_back_image
                ? item.licence_back_image
                : null,
          }}
          validationSchema={licenceAuth}
          onSubmit={handleSubmit}>
          {({
            handleSubmit,
            values,
            errors,
            setFieldValue,
            handleChange,
            touched,
          }) => {
            return (
              <View
                style={{
                  flex: 1,
                  width: width,
                  paddingHorizontal: 10,
                  marginTop: isEdit ? 10 : 20,
                  marginBottom: 25,
                }}>
                <Title>Licence Info</Title>
                <Description>{`Please fill out the license form required below, as it is important to know whether the driver is eligible to drive.`}</Description>
                <View style={{marginTop: 0}}>
                  <MyInputs
                    label="Licence Number"
                    value={values.licenceID}
                    handleChange={handleChange('licenceID')}
                    placeholder="Enter licence number"
                    style={{width: '100%'}}
                    showError={touched.licenceID && errors.licenceID}
                    errorMessage={errors.licenceID}
                  />

                  <MyInputs
                    label="Expiry Date"
                    value={values.licenceExpiry}
                    onPress={() =>
                      ref_calender2.current.openModal(
                        values.licenceExpiry,
                        'licenceExpiry',
                      )
                    }
                    rightIcon={() => icons.calendar()}
                    handleChange={handleChange('expiry')}
                    placeholder="DD-MM-YYYY"
                    style={{width: '100%'}}
                    showError={touched.licenceExpiry && errors.licenceExpiry}
                    errorMessage={errors.licenceExpiry}
                  />

                  <ImageUploader
                    label="Licence Front Image"
                    style={{marginVertical: 10}}
                    defaultImg={
                      values?.licenceFrontImg
                        ? bucketUrl + values?.licenceFrontImg
                        : null
                    }
                    onImageSelected={img => {
                      setFieldValue('licenceFrontImg', img);
                    }}
                    showError={
                      touched.licenceFrontImg && errors.licenceFrontImg
                    }
                    errorMessage={errors.licenceFrontImg}
                  />

                  <ImageUploader
                    label="Licence Back Image"
                    style={{marginVertical: 10}}
                    defaultImg={
                      values?.licenceBackImg
                        ? bucketUrl + values?.licenceBackImg
                        : null
                    }
                    onImageSelected={img =>
                      setFieldValue('licenceBackImg', img)
                    }
                    showError={touched.licenceBackImg && errors.licenceBackImg}
                    errorMessage={errors.licenceBackImg}
                  />

                  <MyCalender
                    ref={ref_calender2}
                    minimum={true}
                    onDateSelected={(date, type) => {
                      setFieldValue(type, dayjs(date).format('DD-MM-YYYY'));
                    }}
                  />

                  <MyButton
                    style={{marginTop: 15}}
                    handlePress={handleSubmit}
                    title={currSwiper != 3 && !isEdit ? 'Next' : 'Submit'}
                  />
                </View>
              </View>
            );
          }}
        </Formik>
      </MyKeyboardAvoidingView>
    );
  };

  const carForms = () => {
    return (
      <MyKeyboardAvoidingView keyboardVerticalOffset={75}>
        <Formik
          initialValues={{
            brand:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.make
                ? item?.vehicle_id?.make
                : '',
            modelname:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.variant
                ? item?.vehicle_id?.variant
                : '',
            modelyear:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.model
                ? item?.vehicle_id?.model
                : '',
            carnumber:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.plate_number
                ? item?.vehicle_id?.plate_number
                : '',
            seats:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.number_of_seats
                ? item?.vehicle_id?.number_of_seats.toString()
                : '',
            carType:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.vehicle_category_info
                ? item?.vehicle_id?.vehicle_category_info
                : '',
            carImages:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.images
                ? item?.vehicle_id?.images
                : [],
            insuranceid:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.insurance_info?.insurance_id
                ? item?.vehicle_id?.insurance_info?.insurance_id
                : '',
            insuranceExpiry:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.insurance_info?.insurance_expiry_date
                ? dayjs(
                    item?.vehicle_id?.insurance_info?.insurance_expiry_date,
                  ).format('DD-MM-YYYY')
                : '',
            insuranceImges:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.insurance_info?.insurance_documents
                ? item?.vehicle_id?.insurance_info?.insurance_documents
                : [],
            taxiID:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.taxi_licence_info?.licence_id
                ? item?.vehicle_id?.taxi_licence_info?.licence_id
                : '',
            taxiExpiry:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.taxi_licence_info?.licence_expiry_date
                ? dayjs(
                    item?.vehicle_id?.taxi_licence_info?.licence_expiry_date,
                  ).format('DD-MM-YYYY')
                : '',
            taxiImages:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.taxi_licence_info?.licence_documents
                ? item?.vehicle_id?.taxi_licence_info?.licence_documents
                : [],
            motID:
              isEdit && headerIndex == 3 && !!item?.vehicle_id?.mot_info?.mot_id
                ? item?.vehicle_id?.mot_info?.mot_id
                : '',
            motExpiry:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.mot_info?.mot_expiry_date
                ? dayjs(item?.vehicle_id?.mot_info?.mot_expiry_date).format(
                    'DD-MM-YYYY',
                  )
                : '',
            motImages:
              isEdit &&
              headerIndex == 3 &&
              !!item?.vehicle_id?.mot_info?.mot_documents
                ? item?.vehicle_id?.mot_info?.mot_documents
                : [],
          }}
          validationSchema={carAuth}
          onSubmit={handleSubmit}>
          {({
            handleSubmit,
            values,
            errors,
            setFieldValue,
            handleBlur,
            handleChange,
            touched,
          }) => {
            return (
              <View
                style={{
                  flex: 1,
                  width: width,
                  paddingHorizontal: 10,
                  marginTop: isEdit ? 10 : 20,
                  marginBottom: 50,
                }}>
                <View style={{marginTop: 0}}>
                  {(!isEdit || (editType === 'carInfo' && isEdit)) && (
                    <>
                      <Title>Vehicle information</Title>
                      <Description>{`Please fill the vehicle detail of the driver. It's would be nice to see if vehicle is alright or not.`}</Description>

                      <Row>
                        <Flex flex={1}>
                          <MyInputs
                            label="Vehicle Brand"
                            value={values.brand}
                            placeholder="Toyota"
                            handleChange={handleChange('brand')}
                            style={{width: '100%'}}
                            showError={touched.brand && errors.brand}
                            errorMessage={errors.brand}
                          />
                        </Flex>
                        <Flex flex={1} ml={10}>
                          <MyInputs
                            label="Vehicle Model"
                            value={values.modelname}
                            placeholder="Supra"
                            handleChange={handleChange('modelname')}
                            style={{width: '100%'}}
                            showError={touched.modelname && errors.modelname}
                            errorMessage={errors.modelname}
                          />
                        </Flex>
                      </Row>

                      <MyInputs
                        label="Year"
                        value={values.modelyear}
                        isNumber={true}
                        placeholder="2024"
                        handleChange={handleChange('modelyear')}
                        style={{width: '100%'}}
                        showError={touched.modelyear && errors.modelyear}
                        errorMessage={errors.modelyear}
                      />

                      <MyInputs
                        label="Registration Number"
                        placeholder="Enter registration number"
                        value={values.carnumber}
                        handleChange={handleChange('carnumber')}
                        style={{width: '100%'}}
                        showError={touched.carnumber && errors.carnumber}
                        errorMessage={errors.carnumber}
                      />

                      <MyInputs
                        onPress={() => ref_car_selection.current.openModal()}
                        label="Vehicle type"
                        enabled={false}
                        rightIcon={icons.down2}
                        value={values?.carType?.name || ''}
                        placeholder="7 seater"
                        style={{width: '100%'}}
                        showError={touched.carType && errors.carType}
                        errorMessage={
                          typeof errors.carType === 'string'
                            ? errors.carType
                            : 'Car type is required'
                        }
                      />

                      <MyInputs
                        label="Number of Seats"
                        isNumber={true}
                        value={values.seats}
                        placeholder="2"
                        handleChange={handleChange('seats')}
                        style={{width: '100%'}}
                        showError={touched.seats && errors.seats}
                        errorMessage={errors.seats}
                      />

                      <MyModalList
                        list={carCategoriesList}
                        title="Please select the vehicle type"
                        ref={ref_car_selection}
                        onSelected={data => setFieldValue('carType', data)}
                        showError={touched.carType && errors.carType}
                        errorMessage={
                          typeof errors.carType === 'string'
                            ? errors.carType
                            : 'Vehicle type is required'
                        }
                      />

                      <ImageUploader
                        defaultImg={
                          isArray(values?.carImages) ? values?.carImages : null
                        }
                        label="Vehicle Images"
                        style={{marginVertical: 10}}
                        multiple={true}
                        onImageSelected={img => setFieldValue('carImages', img)}
                        showError={touched.carImages && errors.carImages}
                        errorMessage={errors.carImages}
                      />
                    </>
                  )}

                  {(!isEdit || (editType === 'insuranceInfo' && isEdit)) && (
                    <View>
                      <Title style={{marginTop: !isEdit && 20}}>
                        Insurance information
                      </Title>
                      <Description>
                        Vehicle Insurance information is required to make sure
                        the vechicle is not illegal
                      </Description>
                      <MyInputs
                        label="ID"
                        placeholder="ID"
                        value={values.insuranceid}
                        handleChange={handleChange('insuranceid')}
                        style={{width: '100%'}}
                        showError={touched.insuranceid && errors.insuranceid}
                        errorMessage={errors.insuranceid}
                      />

                      <MyInputs
                        label="Expiry Date"
                        value={values.insuranceExpiry}
                        handleChange={handleChange('insuranceExpiry')}
                        placeholder="DD-MM-YYYY"
                        style={{width: '100%'}}
                        onPress={() =>
                          ref_calender3.current.openModal(
                            values.insuranceExpiry,
                            'insuranceExpiry',
                          )
                        }
                        rightIcon={() => icons.calendar()}
                        showError={
                          touched.insuranceExpiry && errors.insuranceExpiry
                        }
                        errorMessage={errors.insuranceExpiry}
                      />

                      <ImageUploader
                        defaultImg={
                          isArray(values?.insuranceImges)
                            ? values?.insuranceImges
                            : null
                        }
                        label="Insurance Images"
                        multiple={true}
                        style={{marginVertical: 10}}
                        onImageSelected={img =>
                          setFieldValue('insuranceImges', img)
                        }
                        showError={
                          touched.insuranceImges && errors.insuranceImges
                        }
                        errorMessage={errors.insuranceImges}
                      />
                    </View>
                  )}

                  {(!isEdit || (editType == 'liceneceInfo' && isEdit)) && (
                    <View>
                      <Title style={{marginTop: !isEdit && 20}}>
                        Taxi Licence
                      </Title>
                      <Description>
                        {
                          "Please provide the driver's taxi licence, so we can be sure that the driver can drive a taxi."
                        }
                      </Description>
                      <MyInputs
                        label="ID"
                        placeholder="ID"
                        value={values.taxiID}
                        handleChange={handleChange('taxiID')}
                        style={{width: '100%'}}
                        showError={touched.taxiID && errors.taxiID}
                        errorMessage={errors.taxiID}
                      />

                      <MyInputs
                        label="Expiry Date"
                        value={values.taxiExpiry}
                        handleChange={handleChange('taxiImamges')}
                        placeholder="DD-MM-YYYY"
                        style={{width: '100%'}}
                        onPress={() =>
                          ref_calender3.current.openModal(
                            values.taxiExpiry,
                            'taxiExpiry',
                          )
                        }
                        rightIcon={() => icons.calendar()}
                        showError={touched.taxiExpiry && errors.taxiExpiry}
                        errorMessage={errors.taxiExpiry}
                      />

                      <ImageUploader
                        defaultImg={
                          isArray(values?.taxiImages)
                            ? values?.taxiImages
                            : null
                        }
                        label="Taxi Licence Image"
                        multiple={true}
                        style={{marginVertical: 10}}
                        onImageSelected={img =>
                          setFieldValue('taxiImages', img)
                        }
                        showError={touched.taxiImages && errors.taxiImages}
                        errorMessage={errors.taxiImages}
                      />
                    </View>
                  )}

                  {(!isEdit || (editType == 'motInfo' && isEdit)) && (
                    <View>
                      <Title style={{marginTop: !isEdit && 20}}>
                        MOT information
                      </Title>
                      <Description>
                        {
                          'Vehicle MOT is require to make sure your vehicle is alright and is ready for the customers'
                        }
                      </Description>
                      <MyInputs
                        label="ID"
                        placeholder="ID"
                        value={values.motID}
                        handleChange={handleChange('motID')}
                        style={{width: '100%'}}
                        showError={touched.motID && errors.motID}
                        errorMessage={errors.motID}
                      />

                      <MyInputs
                        label="Expiry Date"
                        value={values.motExpiry}
                        handleChange={handleChange('motExpiry')}
                        placeholder="DD-MM-YYYY"
                        style={{width: '100%'}}
                        onPress={() =>
                          ref_calender3.current.openModal(
                            values.motExpiry,
                            'motExpiry',
                          )
                        }
                        rightIcon={() => icons.calendar()}
                        showError={touched.motExpiry && errors.motExpiry}
                        errorMessage={errors.motExpiry}
                      />

                      <ImageUploader
                        defaultImg={
                          isArray(values?.motImages) ? values?.motImages : null
                        }
                        label="MOT Image"
                        multiple={true}
                        style={{marginVertical: 10}}
                        onImageSelected={img => setFieldValue('motImages', img)}
                        showError={touched.motImages && errors.motImages}
                        errorMessage={errors.motImages}
                      />
                    </View>
                  )}

                  <MyButton
                    style={{marginTop: 15}}
                    handlePress={handleSubmit}
                    title={currSwiper != 3 && !isEdit ? 'Next' : 'Submit'}
                  />

                  <MyCalender
                    ref={ref_calender3}
                    minimum={true}
                    onDateSelected={(date, type) =>
                      setFieldValue(type, dayjs(date).format('DD-MM-YYYY'))
                    }
                  />
                </View>
              </View>
            );
          }}
        </Formik>
      </MyKeyboardAvoidingView>
    );
  };

  return (
    <RootView paddingHorizontal={0}>
      {/* <KeyboardAvoidingView style={{ flex: 1, }} enabled behavior="padding"> */}
      <Flex ph={10}>
        <MyHeader
          title={isEdit ? 'Edit Driver' : 'Add Driver'}
          handleBackPress={haneBackPress}
        />
      </Flex>
      <Flex flex={1}>
        {/* <MyKeyboardAvoidingView noScrollView> */}
        {headerViews()}
        <View style={{flex: 1}}>
          <SwiperFlatList
            horizontal
            ref={swiperRef}
            scrollEnabled={false}
            keyboardShouldPersistTaps="handled"
            // index={3}
            onChangeIndex={({index}) => {
              setCurrSwiper(index);
            }}
            showsHorizontalScrollIndicator={false}>
            {infoForms()}
            {authForms()}
            {licenceView()}
            {carForms()}
          </SwiperFlatList>
        </View>

        <MyLoader enable={loaders} />

        {/* </MyKeyboardAvoidingView> */}
      </Flex>
      {/* </KeyboardAvoidingView> */}
    </RootView>
  );
};

const headerList = [
  {
    title: 'Info',
    icon: icons.person,
  },
  {
    title: 'Auth',
    icon: icons.lock,
  },
  {
    title: 'Licences',
    icon: icons.shield,
  },
  {
    title: 'Vehicle Info',
    icon: icons.car,
  },
];
export default EditAddDriver;
