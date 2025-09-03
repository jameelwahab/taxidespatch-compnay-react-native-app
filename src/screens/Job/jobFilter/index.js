import {StyleSheet, Text, View} from 'react-native';
import React, {useRef} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyInputs from '../../../components/MyInputs';
import {Flex} from '../../../UIComponents/FlexViews';
import {Formik} from 'formik';
import {MyButton} from '../../../components/Buttons';
import MyCalender from '../../../components/MyCalender';
import {icons} from '../../../utils';
import {colors} from 'react-native-swiper-flatlist/src/themes';
import dayjs from 'dayjs';
import routes from '../../../navigations/routes';
import * as Yup from 'yup';

const JobFilter = ({navigation, route}) => {
  const {callBackFilter, selectedTab} = route?.params;
  const ref_calender = useRef(null);
  console.log(callBackFilter, selectedTab);

  const validationSchema = Yup.object().shape({
    startDate: Yup.date().required('Start date is required'),
    endDate: Yup.date()
      .required('End date is required')
      .min(Yup.ref('startDate'), 'End date must be after start date'),
  });

  return (
    <RootView>
      <MyHeader title="Filter" />
      <Flex flex={1}>
        <Formik
          initialValues={{
            startDate: '',
            endDate: '',
          }}
          validationSchema={validationSchema}
          onSubmit={values => {
            if (callBackFilter) {
              callBackFilter(values, selectedTab, true);
            }
            navigation.goBack(routes.joblist);
          }}>
          {({
            values,
            handleChange,
            setFieldValue,
            errors,
            touched,
            handleSubmit,
          }) => {
            return (
              <>
                <MyInputs
                  label={'Start Date'}
                  placeholder="Enter start date"
                  rightIcon={() => icons.calendar(colors.primary)}
                  onPress={() =>
                    ref_calender.current.openModal(undefined, 'startDate')
                  }
                  value={
                    values.startDate
                      ? dayjs(values.startDate).format('DD-MM-YYYY')
                      : ''
                  }
                  showError={!!errors.startDate && touched.startDate}
                  errorMessage={errors.startDate}
                />

                <MyInputs
                  label={'End Date'}
                  placeholder="Enter end date"
                  rightIcon={() => icons.calendar(colors.primary)}
                  onPress={() =>
                    ref_calender.current.openModal(undefined, 'endDate')
                  }
                  value={
                    values.endDate
                      ? dayjs(values.endDate).format('DD-MM-YYYY')
                      : ''
                  }
                  showError={!!errors.endDate && touched.endDate}
                  errorMessage={errors.endDate}
                />

                <MyButton
                  title="Apply"
                  handlePress={handleSubmit}
                  // handlePress={() => {
                  //   if (callBackFilter) {
                  //     callBackFilter(values, selectedTab, true);
                  //   }
                  //   navigation.goBack(routes.joblist);
                  // }}
                />

                <MyCalender
                  ref={ref_calender}
                  onDateSelected={(date, type) => {
                    setFieldValue(type, date);
                  }}
                />
              </>
            );
          }}
        </Formik>
      </Flex>
    </RootView>
  );
};

export default JobFilter;

const styles = StyleSheet.create({});
