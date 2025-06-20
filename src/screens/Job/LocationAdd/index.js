import {View, Text, ScrollView} from 'react-native';
import React, {useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyInputs from '../../../components/MyInputs';
import SelectionView from '../../../components/SelectionView';
import {colors, icons} from '../../../utils';
import {MyButton} from '../../../components/Buttons';
import {Label, Regular, Title} from '../../../components/Typography';
import PhoneInput from '../../../components/PhoneInput';
import MyCheckBox from '../../../components/MyCheckBox';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import CounterView from '../../../components/CounterView';
import {useFormik} from 'formik';
import MyCalender from '../../../components/MyCalender';
import dayjs from 'dayjs';
import MyDateTimePicker from '../../../components/MyDateTimePicker';
import routes from '../../../navigations/routes';
import * as Yup from 'yup';

const LocationAdd = ({navigation, route}) => {
  const data = route?.params?.data;
  const index = route?.params?.index;

  const [type, setType] = useState(
    data?.purpose ? typeObj[data?.purpose] : typeObj.pickup,
  );
  const ref_calender = useRef(null);
  const [dateTime, setDateTime] = useState({
    isVisible: false,
    time: '',
  });

  const closeTimePicker = () => setDateTime({isVisible: false});

  const onSubmitForm = values => {
    let routeObj = {};
    if (type?.value == 'pickup') {
      routeObj = {
        purpose: type?.value,
        location: {
			address: values?.address,
			lat: 24.8607,
			lng: 67.0011,
		},
        date: dayjs(values?.date, 'DD-MM-YYYY').format('YYYY-MM-DD'),
        time: values?.time,
        number_of_adults: values?.adults,
        number_of_children: values?.childs,
        number_of_handbags: values?.handsBags,
        number_of_big_bags: values?.bigBags,
        contact_number: values?.countryCode + values?.numnber,
        note: values?.notes,
		  
      };
    } else {
      routeObj = {
        purpose: type?.value,
        location: {
			address: values?.address,
			lat: 24.8607,
			lng: 67.0011,
		},
        note: values?.notes,
      };
    }
    navigation.popTo(routes?.addJob, {route: routeObj,index:index,callback:route?.params?.callback});
  };
  console.log(data, 'data');
  const {handleSubmit, values, handleChange, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        address: data?.location || '',
        date: !!data?.date
          ? dayjs(data?.date, 'YYYY-MM-DD').format('DD-MM-YYYY')
          : '',
        time: data?.time || '',
        adults: data?.number_of_adults || 1,
        childs: data?.number_of_children || 0,
        handsBags: data?.number_of_handbags || 0,
        bigBags: data?.number_of_big_bags || 0,
        numnber: data?.contact_number || '',
        notes: data?.note || '',
        countryCode: '',
      },
      validationSchema:
        type?.value == 'pickup' ? pickupValidationSchema : dropValidationSchema,
      onSubmit: onSubmitForm,
    });

  return (
    <RootView>
      <MyHeader />
      <Flex flex={1}>
        <MyKeyboardAvoidingView>
          <SelectionView
            label="Select Purpose"
            value={type}
            onPress={val => setType(val)}
            list={Object.values(typeObj)}
          />

          <MyInputs
            label={
              type?.value == 'pickup' ? 'Pickup Address' : 'Drop off Address'
            }
            value={values.address}
            handleChange={handleChange('address')}
            // onPress={()=>navigation.navigate(routes?.mapScreen)}
            rightIcon={() => icons.location(colors.primary)}
            errorMessage={errors.address}
            showError={touched.address && errors.address}
          />

          {type?.value == 'pickup' ? (
            <Row>
              <Flex flex={1}>
                <MyInputs
                  label="Date"
                  value={values.date}
                  onPress={() =>
                    ref_calender.current.openModal(undefined, 'date')
                  }
                  placeholder="DD-MM-YYYY"
                  rightIcon={() => icons.calendar(colors.primary)}
                  errorMessage={errors.date}
                  showError={touched.date && errors.date}
                />
              </Flex>
              <Flex flex={1} ml={10}>
                <MyInputs
                  label="Time"
                  value={values.time}
                  onPress={() => setDateTime({isVisible: true})}
						// style={{textTransform: 'uppercase'}}
                  placeholder="hh:mm AM/PM"
                  rightIcon={() => icons.clock(colors.primary)}
                  errorMessage={errors.time}
                  showError={touched.time && errors.time}
                />
              </Flex>
            </Row>
          ) : null}

          {type?.value == 'pickup' && (
            <View style={{marginTop: 5}}>
              <Label>Pessengers</Label>
              <View style={{height: 5}} />
              <CounterView
                label="Adults"
                val={values?.adults}
                onValChange={val => setFieldValue('adults', val)}
              />
              <View style={{height: 10}} />
              <CounterView
                label="Childs"
                val={values?.childs}
                onValChange={val => setFieldValue('childs', val)}
              />
            </View>
          )}

          {type?.value == 'pickup' && (
            <View style={{marginTop: 5}}>
              <Label>Luggages</Label>
              <View style={{height: 5}} />
              <CounterView
                label="Hand Bags"
                val={values?.handsBags}
                onValChange={val => setFieldValue('handsBags', val)}
              />
              <View style={{height: 10}} />
              <CounterView
                label="Big Bags"
                val={values?.bigBags}
                onValChange={val => setFieldValue('bigBags', val)}
              />
            </View>
          )}

          {type?.value == 'pickup' && (
            <PhoneInput
              handleChange={handleChange('numnber')}
              label="Phone Number"
              placeholder=""
              countryCode={values?.countryCode}
              onCountryChange={code => setFieldValue('countryCode', code)}
              errorMessage={errors.phone}
              showError={touched.phone && errors.phone}
            />
          )}

          <MyInputs
            label={'Notes'}
            multiline={true}
            errorMessage={errors.notes}
            showError={touched.notes && errors.notes}
          />

          <Flex mt={10}>
            <MyButton title="Add" handlePress={handleSubmit} />
          </Flex>
        </MyKeyboardAvoidingView>

        <MyCalender
          ref={ref_calender}
          onDateSelected={(date, type) =>
            setFieldValue(type, dayjs(date).format('DD-MM-YYYY'))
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
  time: Yup.string().required('Time is required'),
  adults: Yup.number().required('Adults is required'),
  childs: Yup.number().required('Childs is required'),
  handsBags: Yup.number().required('Hands Bags is required'),
  bigBags: Yup.number().required('Big Bags is required'),
  phone: Yup.string().optional(),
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
