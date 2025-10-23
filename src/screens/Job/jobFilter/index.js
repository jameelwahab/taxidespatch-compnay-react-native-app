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
import strings from '../../../utils/strings';

const JobFilter = ({navigation, route}) => {
  const {callBackFilter, selectedTab, from, filterData} = route?.params;
  const ref_calender = useRef(null);
  const ref_driver_type_selection = useRef(null);

  const validationSchema = Yup.object()
    .shape({
      startDate: Yup.date().nullable(),
      endDate: Yup.date().nullable(),
    })
    .test(strings.dates_check, strings.invalidDates, function (values) {
      const {startDate, endDate, type} = values;

      if (!startDate && !endDate) return true;
      if (startDate && !endDate) {
        return this.createError({
          path: strings.endDateValue,
          message: strings.endDateRequired,
        });
      }

      if (!startDate && endDate) {
        return this.createError({
          path: strings.startDateValue,
          message: strings.startDateRequired,
        });
      }

      if (startDate && endDate && endDate < startDate) {
        return this.createError({
          path: strings.endDateValue,
          message: strings.endDateMustbeAfterStartDate,
        });
      }

      return true;
    });

  const jobFilterValidationSchema = Yup.object().shape({
    startDate: Yup.date().nullable().required(strings.startDateRequired),
    endDate: Yup.date()
      .nullable()
      .required(strings.endDateRequired)
      .min(
        Yup.ref(strings.startDateValue),
        strings.endDateMustbeAfterStartDate,
      ),
  });

  return (
    <RootView>
      <MyHeader title={strings.filter} />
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
            if (from == strings.payoutValue) {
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
                {from == strings.payoutValue && (
                  <MyInputs
                    labelRightView={() => {
                      if (!!values?.type) {
                        return (
                          <TouchableOpacity
                            hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                            onPress={() =>
                              setFieldValue(strings.typeValue, null)
                            }>
                            <Regular underlined color={colors.tomato}>
                              Clear
                            </Regular>
                          </TouchableOpacity>
                        );
                      }
                    }}
                    label={strings.selectDriversTypeLable}
                    value={values?.type?.title || ''}
                    placeholder={strings.selectDriversTypePlaceholder}
                    rightIcon={() => icons.down2(colors.primary, 17)}
                    onPress={() =>
                      ref_driver_type_selection?.current?.openModal()
                    }
                    errorMessage={errors.type}
                    showError={touched?.type && errors?.type}
                  />
                )}
                <MyInputs
                  labelRightView={() => {
                    if (!!values?.startDate) {
                      return (
                        <TouchableOpacity
                          hitSlop={{top: 5, left: 5, bottom: 5, right: 5}}
                          onPress={() =>
                            setFieldValue(strings.startDateValue, null)
                          }>
                          <Regular underlined color={colors.tomato}>
                            {strings.clear}
                          </Regular>
                        </TouchableOpacity>
                      );
                    }
                  }}
                  label={strings.startDate}
                  placeholder={strings.startDatePlaceholder}
                  rightIcon={() => icons.calendar(colors.primary)}
                  onPress={() =>
                    ref_calender.current.openModal(
                      undefined,
                      strings.startDateValue,
                    )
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
                          onPress={() =>
                            setFieldValue(strings.endDateValue, null)
                          }>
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
                    ref_calender.current.openModal(
                      undefined,
                      strings.endDateValue,
                    )
                  }
                  value={
                    values.endDate
                      ? dayjs(values.endDate).format(strings.DD_MM_YYYY)
                      : ''
                  }
                  showError={!!errors.endDate && touched.endDate}
                  errorMessage={errors.endDate}
                />

                <MyButton title={strings.apply} handlePress={handleSubmit} />

                <MyCalender
                  ref={ref_calender}
                  onDateSelected={(date, type) => {
                    setFieldValue(type, date);
                  }}
                />
                <MyModalList
                  list={
                    from == strings.payoutValue
                      ? payoutTypeList
                      : filtersDateList
                  }
                  title={strings.selectOneFromBelow}
                  ref={ref_driver_type_selection}
                  onSelected={val => {
                    setFieldValue(strings.typeValue, val);
                  }}
                  from={strings.filterValue}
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
