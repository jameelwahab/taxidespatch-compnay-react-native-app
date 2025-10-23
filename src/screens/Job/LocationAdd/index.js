import {View, TouchableOpacity} from 'react-native';
import React, {useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyInputs from '../../../components/MyInputs';
import SelectionView from '../../../components/SelectionView';
import {colors, icons} from '../../../utils';
import {MyButton} from '../../../components/Buttons';
import {Description, Label} from '../../../components/Typography';
import PhoneInput from '../../../components/PhoneInput';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import CounterView from '../../../components/CounterView';
import {useFormik} from 'formik';
import MyCalender from '../../../components/MyCalender';
import dayjs from 'dayjs';
import MyDateTimePicker from '../../../components/MyDateTimePicker';
import routes from '../../../navigations/routes';
import * as Yup from 'yup';
import GooglePlacesSDK, {PLACE_FIELDS} from 'react-native-google-places-sdk';
import Collapsible from 'react-native-collapsible';
import {__styles} from './__styles';
import validatePhoneNumber from '../../../functions/validatePhoneNumber';
import isArray from '../../../functions/isArray';
import {showErrorToast} from '../../../functions/showToast';
import debounce from '../../../functions/debounce';
import {SimpleLoader} from '../../../components/MyLoader';
import strings from '../../../utils/strings';

const LocationAdd = ({navigation, route}) => {
  const data = route?.params?.data;
  const index = route?.params?.index;
  const [loader, setLoader] = useState(false);
  const [addressList, setAddressList] = useState([]);
  const [isLocating, setIsLocating] = useState(false);

  const [type, setType] = useState(
    data?.purpose ? typeObj[data?.purpose] : typeObj.pickup,
  );
  const ref_calender = useRef(null);
  const [dateTime, setDateTime] = useState({
    isVisible: false,
    time: '',
  });

  const closeTimePicker = () => setDateTime({isVisible: false});

  const getPlacesFromGoogle = async text => {
    setIsLocating(true);
    const res = await GooglePlacesSDK.fetchPredictions(text);
    setIsLocating(false);
    if (isArray(res)) {
      setAddressList(res);
    } else {
      setAddressList([]);
    }
  };

  const onSubmitForm = async values => {
    let routeObj = {};
    let resp = {status: strings.OK};
    try {
      if (values?.placeId != data?.location?.placeId) {
        setLoader(true);
        resp = await GooglePlacesSDK.fetchPlaceByID(values?.placeId, [
          PLACE_FIELDS.COORDINATE,
        ]);
        resp = {
          ...resp,
          status: strings.OK,
        };
        setLoader(false);
      }

      if (resp.status == strings.OK) {
        let latLng = {
          lat: resp?.coordinate?.latitude,
          lng: resp?.coordinate?.longitude,
        };

        if (type?.value == strings.pickupValue) {
          routeObj = {
            purpose: type?.value,
            location: {
              address: values?.address,
              lat: latLng?.lat || values?.lat,
              lng: latLng?.lng || values?.lng,
              placeId: values?.placeId,
            },
            date: dayjs(values?.date, strings.DD_MM_YYYY).format(
              strings.YYYY_MM_DD,
            ),
            time: values?.time,
            number_of_adults: values?.adults,
            number_of_children: values?.childs,
            number_of_handbags: values?.handsBags,
            number_of_big_bags: values?.bigBags,
            number_of_xl_bags: values?.extraLargeBags,
            contact_number: values?.numnber
              ? values?.countryCode + values?.numnber
              : '',
            note: values?.notes,
            passenger_name: values?.passengerName || '',
          };
        } else {
          routeObj = {
            purpose: type?.value,
            location: {
              address: values?.address,
              lat: latLng?.lat || values?.lat,
              lng: latLng?.lng || values?.lng,
              placeId: values?.placeId,
            },
            note: values?.notes,
          };
        }

        navigation.popTo(routes?.addJob, {
          ...route?.params?.defaultParams,
          route: routeObj,
          index: index,
        });
      }
    } catch (error) {
      showErrorToast(error?.message || strings.somethingWentWrong);
      setLoader(false);
    }
  };

  const {handleSubmit, values, handleChange, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        address: data?.location?.address || '',
        placeId: data?.location?.placeId || '',
        lat: data?.location?.lat || '',
        lng: data?.location?.lng || '',
        date: !!data?.date
          ? dayjs(data?.date, strings.YYYY_MM_DD).format(strings.DD_MM_YYYY)
          : '',
        time: data?.time || '',
        adults: data?.number_of_adults || 1,
        childs: data?.number_of_children || 0,
        handsBags: data?.number_of_handbags || 0,
        bigBags: data?.number_of_big_bags || 0,
        extraLargeBags: data?.number_of_xl_bags || 0,
        numnber: data?.contact_number || '',
        notes: data?.note || '',
        countryCode: '',
        passengerName: data?.passenger_name || '',
      },
      validationSchema:
        type?.value == strings.pickupValue
          ? pickupValidationSchema
          : dropValidationSchema,
      onSubmit: onSubmitForm,
    });

  return (
    <RootView>
      <MyHeader />
      <Flex flex={1}>
        <MyKeyboardAvoidingView>
          <SelectionView
            label={strings.selectPurpose}
            value={type}
            onPress={val => setType(val)}
            list={Object.values(typeObj)}
          />

          <MyInputs
            style={addressList.length > 0 ? __styles.addressField : undefined}
            label={
              type?.value == strings.pickupValue
                ? strings.pickupAddressLable
                : strings.dropoffAddressLable
            }
            placeholder={
              type?.value == strings.pickupValue
                ? strings.pickupAddressPlaceholder
                : strings.dropoffAddressPlaceholder
            }
            value={values.address}
            handleChange={text => {
              handleChange('address')(text);
              debounce(() => getPlacesFromGoogle(text), 350);
            }}
            // onPress={()=>navigation.navigate(routes?.mapScreen)}
            rightIcon={() => {
              if (isLocating) {
                return <SimpleLoader size={20} />;
              } else {
                return icons.location(colors.primary);
              }
            }}
            errorMessage={errors.address}
            showError={touched.address && errors.address}
          />

          <Collapsible collapsed={addressList.length == 0}>
            <View style={__styles.addressList}>
              {addressList.map((item, index) => (
                <TouchableOpacity
                  style={{
                    minHeight: 40,
                    justifyContent: 'center',
                    paddingHorizontal: 5,
                  }}
                  key={index}
                  onPress={() => {
                    setFieldValue('address', item.description);
                    setFieldValue('placeId', item.placeID);
                    setFieldValue('lat', '');
                    setFieldValue('lng', '');
                    setAddressList([]);
                  }}>
                  <Row alignItems="center">
                    {icons.location(undefined, 15)}
                    <View style={{width: 5}} />
                    <Flex flex={1}>
                      <Description>{item.description}</Description>
                    </Flex>
                    {/* Â */}
                  </Row>
                </TouchableOpacity>
              ))}
            </View>
          </Collapsible>

          {type?.value == strings.pickupValue ? (
            <Row>
              <Flex flex={1}>
                <MyInputs
                  label={`${strings.date}*`}
                  value={values.date}
                  onPress={() =>
                    ref_calender.current.openModal(undefined, 'date')
                  }
                  placeholder={strings.DD_MM_YYYY}
                  rightIcon={() => icons.calendar(colors.primary)}
                  errorMessage={errors.date}
                  showError={touched.date && errors.date}
                />
              </Flex>
              <Flex flex={1} ml={10}>
                <MyInputs
                  label={`${strings.time}*`}
                  value={values.time}
                  onPress={() => setDateTime({isVisible: true})}
                  placeholder={strings.datePlaceholder}
                  rightIcon={() => icons.clock(colors.primary)}
                  errorMessage={errors.time}
                  showError={touched.time && errors.time}
                />
              </Flex>
            </Row>
          ) : null}

          {type?.value == strings.pickupValue && (
            <MyInputs
              label={strings.passengerNameLable}
              value={values?.passengerName}
              handleChange={handleChange('passengerName')}
              errorMessage={errors.passengerName}
              showError={touched.passengerName && errors.passengerName}
              placeholder={strings.passengerNamePlaceholder}
            />
          )}

          {type?.value == 'pickup' && (
            <View style={{marginTop: 10}}>
              <Label>{strings.passengersLable}</Label>
              {/* <View style={{height: 5}} /> */}
              <CounterView
                label={strings.adults}
                val={values?.adults}
                onValChange={val => setFieldValue('adults', val)}
              />
              <View style={{height: 10}} />
              <CounterView
                label={strings.childs}
                val={values?.childs}
                onValChange={val => setFieldValue('childs', val)}
              />
            </View>
          )}

          {type?.value == strings.pickupValue && (
            <View style={{marginTop: 10}}>
              <Label>{strings.luggages}</Label>
              {/* <View style={{ height: 5 }} /> */}
              <CounterView
                label={strings.handBags}
                val={values?.handsBags}
                onValChange={val => setFieldValue('handsBags', val)}
              />
              <View style={{height: 10}} />
              <CounterView
                label={strings.largeBags}
                val={values?.bigBags}
                onValChange={val => setFieldValue('bigBags', val)}
              />
              <View style={{height: 10}} />
              <CounterView
                label={strings.extraLargeBags}
                val={values?.extraLargeBags}
                onValChange={val => setFieldValue('extraLargeBags', val)}
              />
            </View>
          )}

          {type?.value == strings.pickupValue && (
            <PhoneInput
              handleChange={handleChange('numnber')}
              label={strings.contactNumber}
              placeholder=""
              value={values?.numnber}
              countryCode={values?.countryCode}
              onCountryChange={code => setFieldValue('countryCode', code)}
              errorMessage={errors.numnber}
              showError={touched.numnber && errors.numnber}
            />
          )}

          <MyInputs
            label={strings.notes}
            multiline={true}
            value={values?.notes}
            handleChange={handleChange('notes')}
            errorMessage={errors.notes}
            showError={touched.notes && errors.notes}
            placeholder={strings.notePlaceholder}
          />

          <Flex mt={10}>
            <MyButton
              title={strings.add}
              loading={loader}
              handlePress={handleSubmit}
            />
          </Flex>
        </MyKeyboardAvoidingView>

        <MyCalender
          minimum={true}
          ref={ref_calender}
          onDateSelected={(date, type) =>
            setFieldValue(type, dayjs(date).format(strings.DD_MM_YYYY))
          }
        />

        <MyDateTimePicker
          isVisible={dateTime.isVisible}
          onCancel={closeTimePicker}
          onConfirm={date => {
            setFieldValue('time', dayjs(date).format('h:mm a'));
            setDateTime({isVisible: false});
          }}
          mode="time"
        />
      </Flex>
    </RootView>
  );
};

export default LocationAdd;

const pickupValidationSchema = Yup.object().shape({
  address: Yup.string().required('Pickup address is required'),
  date: Yup.string().required('Date is required'),
  // time: Yup.string().required('Time is required'),
  time: Yup.string()
    .required('Time is required')
    .test('is-future-time', 'Past time is not allowed', function (value) {
      const {date} = this.parent;
      if (!value || !date) return true;

      const selectedDateTime = dayjs(`${date} ${value}`, 'DD-MM-YYYY h:mm a');
      const now = dayjs();

      return selectedDateTime.isSame(now) || selectedDateTime.isAfter(now);
    }),

  adults: Yup.number().required('Adults is required'),
  childs: Yup.number().required('Childs is required'),
  handsBags: Yup.number().required('Hands Bags is required'),
  bigBags: Yup.number().required('Big Bags is required'),
  numnber: Yup.string().test(
    'is-valid-phone-number',
    'Please enter a valid phone number',
    (value, param) => {
      if (!value) return true;
      return validatePhoneNumber(value, param?.parent?.countryCode);
    },
  ),
  notes: Yup.string().optional(),
});

const dropValidationSchema = Yup.object().shape({
  address: Yup.string().required('Drop off Address is required'),
  date: Yup.string().optional(),
  time: Yup.string().optional(),
  adults: Yup.number().optional(),
  childs: Yup.number().optional(),
  handsBags: Yup.number().optional(),
  bigBags: Yup.number().optional(),
  phone: Yup.string().optional(),
  notes: Yup.string().optional(),
});

const typeObj = {
  pickup: {
    title: 'Pickup',
    value: 'pickup',
  },
  dropoff: {
    title: 'Dropoff',
    value: 'dropoff',
  },
};
