import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useRef} from 'react';

import {Formik} from 'formik';
import dayjs from 'dayjs';
import * as Yup from 'yup';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import {Flex} from '../../UIComponents/FlexViews';
import MyInputs from '../../components/MyInputs';
import {Regular} from '../../components/Typography';
import {MyButton} from '../../components/Buttons';
import MyCalender from '../../components/MyCalender';
import MyModalList from '../../components/MyModalList';
import {filtersDateList} from '../../utils/constant';
import {colors, icons} from '../../utils';
import strings from '../../utils/strings';

const DashBoardFilter = ({navigation, route}) => {
  const {callBackFilter, filters, from, filterData} = route?.params;
  const ref_calender = useRef(null);
  const ref_driver_type_selection = useRef(null);

  const validationSchema = Yup.object()
    .shape({
      startDate: Yup.date().nullable(),
      endDate: Yup.date().nullable(),
    })
    .test(strings.dates_check, strings.invalidDates, function (values) {
      const {startDate, endDate, type} = values;

      if (type?.value === 'customDate') {
        const errors = [];

        if (!startDate) {
          errors.push(
            this.createError({
              path: 'startDate',
              message: strings.startDateRequired,
            }),
          );
        }
        if (!endDate) {
          errors.push(
            this.createError({
              path: 'endDate',
              message: strings.endDateRequired,
            }),
          );
        }

        if (errors.length > 0) {
          throw new Yup.ValidationError(errors);
        }
      }

      if (startDate && !endDate) {
        return this.createError({
          path: 'endDate',
          message: strings.endDateRequired,
        });
      }

      if (!startDate && endDate) {
        return this.createError({
          path: 'startDate',
          message: strings.startDateRequired,
        });
      }

      if (startDate && endDate && endDate < startDate) {
        return this.createError({
          path: 'endDate',
          message: strings.endDateMustbeAfterStartDate,
        });
      }

      return true;
    });

  return (
    <RootView>
      <MyHeader title={strings.filter} />
      <Flex flex={1}>
        <Formik
          initialValues={{
            startDate: filters?.startDate ? filters?.startDate : null,
            endDate: filters?.endDate ? filters?.endDate : null,
            type: filters?.type || null,
          }}
          validationSchema={validationSchema}
          onSubmit={values => {
            if (!values.startDate && !values.endDate && !values.type) return;
            callBackFilter?.(values);
            return navigation.goBack();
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
                <MyInputs
                  labelRightView={() => {
                    if (!!values?.type) {
                      return (
                        <TouchableOpacity
                          hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                          onPress={() => setFieldValue('type', null)}>
                          <Regular underlined color={colors.tomato}>
                            {strings.clear}
                          </Regular>
                        </TouchableOpacity>
                      );
                    }
                  }}
                  label={strings.selectFilterType}
                  value={values?.type?.title || ''}
                  rightIcon={() => icons.down2(colors.primary, 17)}
                  onPress={() =>
                    ref_driver_type_selection?.current?.openModal()
                  }
                  errorMessage={errors.type}
                  showError={touched?.type && errors?.type}
                />

                {values?.type?.value == 'customDate' && (
                  <>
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
                      label={strings.startDate}
                      placeholder={strings.startDatePlaceholder}
                      rightIcon={() => icons.calendar(colors.primary)}
                      onPress={() =>
                        ref_calender.current.openModal(undefined, 'startDate')
                      }
                      value={
                        values.startDate
                          ? dayjs(values.startDate).format(strings.DD_MM_YYYY)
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
                                {strings.clear}
                              </Regular>
                            </TouchableOpacity>
                          );
                        }
                      }}
                      label={strings.endDate}
                      placeholder={strings.endDatePlaceholder}
                      rightIcon={() => icons.calendar(colors.primary)}
                      onPress={() =>
                        ref_calender.current.openModal(undefined, 'endDate')
                      }
                      value={
                        values.endDate
                          ? dayjs(values.endDate).format(strings.DD_MM_YYYY)
                          : ''
                      }
                      showError={!!errors.endDate && touched.endDate}
                      errorMessage={errors.endDate}
                    />
                  </>
                )}

                <MyButton title={strings.apply} handlePress={handleSubmit} />

                <MyCalender
                  ref={ref_calender}
                  onDateSelected={(date, type) => {
                    setFieldValue(type, date);
                  }}
                />
                <MyModalList
                  list={filtersDateList}
                  title={strings.selectFilterType}
                  ref={ref_driver_type_selection}
                  onSelected={val => {
                    setFieldValue('type', val);
                    setFieldValue('startDate', null);
                    setFieldValue('endDate', null);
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

export default DashBoardFilter;

const styles = StyleSheet.create({});
