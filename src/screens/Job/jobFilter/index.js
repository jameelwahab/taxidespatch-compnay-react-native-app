import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useRef} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import MyInputs from '../../../components/MyInputs';
import {Flex} from '../../../UIComponents/FlexViews';
import {Formik} from 'formik';
import {formRatioBtn, MyButton} from '../../../components/Buttons';
import MyCalender from '../../../components/MyCalender';
import {colors, icons} from '../../../utils';
import dayjs from 'dayjs';
import routes from '../../../navigations/routes';
import * as Yup from 'yup';
import {filtersDateList, payoutTypeList} from '../../../utils/constant';
import MyModalList from '../../../components/MyModalList';
import {Regular} from '../../../components/Typography';

const JobFilter = ({navigation, route}) => {
  const {callBackFilter, selectedTab, from, filterData} = route?.params;
  console.log(from, 'from_____');
  const ref_calender = useRef(null);
  const ref_driver_type_selection = useRef(null);

  const validationSchema = Yup.object()
    .shape({
      startDate: Yup.date().nullable(),
      endDate: Yup.date().nullable(),
    })
    .test('dates-check', 'Invalid dates', function (values) {
      const {startDate, endDate, type} = values;

      if (!startDate && !endDate) return true;
      if (startDate && !endDate) {
        return this.createError({
          path: 'endDate',
          message: 'End date is required',
        });
      }

      if (!startDate && endDate) {
        return this.createError({
          path: 'startDate',
          message: 'Start date is required',
        });
      }

      if (startDate && endDate && endDate < startDate) {
        return this.createError({
          path: 'endDate',
          message: 'End date must be after start date',
        });
      }

      return true;
    });

  const jobFilterValidationSchema = Yup.object().shape({
    startDate: Yup.date().nullable().required('Start date is required'),
    endDate: Yup.date()
      .nullable()
      .required('End date is required')
      .min(Yup.ref('startDate'), 'End date must be after start date'),
  });

  return (
    <RootView>
      <MyHeader title="Filter" />
      <Flex flex={1}>
        <Formik
          initialValues={{
            startDate: filterData?.startDate ? filterData?.startDate : null,
            endDate: filterData?.endDate ? filterData?.endDate : null,
            type: filterData?.filterType || null,
          }}
          validationSchema={
            !!from ? validationSchema : jobFilterValidationSchema
          }
          onSubmit={values => {
            console.log(values);
            if (!values.startDate && !values.endDate && !values.type) return;
            if (from == 'payout') {
              if (
                values.endDate == null &&
                values.startDate == null &&
                values.type == null
              )
                return navigation.goBack();
              callBackFilter?.(values);
              navigation.goBack();
              return;
            }
            // if (from == 'dashboard') {
            //   callBackFilter?.(values);
            //   return navigation.popTo(routes.dashboard, {values});
            // }
            if (callBackFilter) {
              callBackFilter(values, selectedTab, true);
            }
            navigation.goBack(routes.joblist);
          }}>
          {({
            values,
            handleChange,
            errors,
            touched,
            handleSubmit,
            setFieldValue,
          }) => {
            return (
              <>
                {from == 'payout' ||
                  (from == 'dashboard' && (
                    <MyInputs
                      labelRightView={() => {
                        if (!!values?.type) {
                          return (
                            <TouchableOpacity
                              hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                              onPress={() => setFieldValue('type', null)}>
                              <Regular underlined color={colors.tomato}>
                                Clear
                              </Regular>
                            </TouchableOpacity>
                          );
                        }
                      }}
                      label="Select Drivers Type"
                      value={values?.type?.title || ''}
                      placeholder="select drivers type"
                      rightIcon={() => icons.down2(colors.primary, 17)}
                      onPress={() =>
                        ref_driver_type_selection?.current?.openModal()
                      }
                      errorMessage={errors.type}
                      showError={touched?.type && errors?.type}
                    />
                  ))}
                <MyInputs
                  labelRightView={() => {
                    if (!!values?.startDate) {
                      return (
                        <TouchableOpacity
                          hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                          onPress={() => setFieldValue('startDate', null)}>
                          <Regular underlined color={colors.tomato}>
                            Clear
                          </Regular>
                        </TouchableOpacity>
                      );
                    }
                  }}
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
                  labelRightView={() => {
                    if (!!values?.endDate) {
                      return (
                        <TouchableOpacity
                          hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                          onPress={() => setFieldValue('endDate', null)}>
                          <Regular underlined color={colors.tomato}>
                            Clear
                          </Regular>
                        </TouchableOpacity>
                      );
                    }
                  }}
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

                <MyButton title="Apply" handlePress={handleSubmit} />

                <MyCalender
                  ref={ref_calender}
                  onDateSelected={(date, type) => {
                    setFieldValue(type, date);
                  }}
                />
                <MyModalList
                  list={from == 'payout' ? payoutTypeList : filtersDateList}
                  title="Select one from below"
                  ref={ref_driver_type_selection}
                  onSelected={val => {
                    setFieldValue('type', val);
                  }}
                  from="filter"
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
