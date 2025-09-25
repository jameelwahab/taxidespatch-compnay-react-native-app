import dayjs from 'dayjs';
import {useFormik} from 'formik';
import React, {useEffect, useRef, useState} from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import * as Yup from 'yup';
import {MyButton} from '../../../components/Buttons';
import CircleIconView from '../../../components/CircleIconView';
import MyHeader from '../../../components/MyHeader';
import MyInputs from '../../../components/MyInputs';
import MyLoader from '../../../components/MyLoader';
import MyModalList from '../../../components/MyModalList';
import OptionModal from '../../../components/OptionModal';
import RootView from '../../../components/RootView';
import {Description, Regular, Title} from '../../../components/Typography';
import {ADD_JOB, CAR_CATEGORIES, UPDATE_JOB} from '../../../DAL';
import breakReference from '../../../functions/breakReference';
import isArray from '../../../functions/isArray';
import {showSuccessToast} from '../../../functions/showToast';
import routes from '../../../navigations/routes';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {colors, icons} from '../../../utils';
import {__styles} from './__styles';
import ConfirmationModal from '../../../components/ConfirmationModal';
import useBackHandler from '../../../hooks/useBackHandler';
import _ from 'lodash';

const JobAdd = ({navigation, route}) => {
  const job = route?.params?.job;
  const ref_confirmation = useRef();
  const {callback} = route?.params;
  const ref_options = useRef();
  const width = useWindowDimensions().width;
  const ref_car_selection = useRef(null);
  const [carCategoriesList, setCarCategoriesList] = useState([]);
  const [loading, setLoading] = useState(false);

  const getCarTypesListFromServer = async () => {
    let res = await CAR_CATEGORIES({navigation});
    if (res.code == 200) {
      setCarCategoriesList(res.vehicle_categories);
    }
  };

  useEffect(() => {
    getCarTypesListFromServer();
  }, []);

  const updateJobToServer = async body => {
    let res = await UPDATE_JOB({navigation, body, jobId: job?._id});
    console.log(res);
    if (res.code == 200) {
      route?.params?.callback?.(res?.job?._id, res?.job);
      showSuccessToast(res?.message);
      navigation.goBack();
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const addJobToServer = async body => {
    let res = await ADD_JOB({navigation, body});
    if (res.code == 200) {
      console.log('res', res);
      if (callback) {
        callback(null, res?.job);
      }
      showSuccessToast(res?.message);
      navigation.goBack();
      // navigation.navigate(routes.jobDetail, {jobId: res?.job?._id});
      setLoading(false);
    } else {
      setLoading(false);
    }
  };

  const onSubmitForm = values => {
    setLoading(true);
    let body = {
      name: values?.referenceName,
      description: values?.detail,
      vehicle_category_id: values?.carType?._id,
      job_fare: values?.jobFare,
      driver_fare: values?.driverFare,
      payment_method: values?.paymentOption,
      job_routes: values?.routes,
    };
    if (job) {
      updateJobToServer(body);
    } else {
      addJobToServer(body);
    }
  };

  const {handleSubmit, values, handleChange, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        referenceName: job?.name || '',
        detail: job?.description || '',
        carType: job?.vehicle_category_info || null,
        jobFare: job?.job_fare.toString() || '',
        driverFare: job?.driver_fare.toString() || '',
        paymentOption: job?.payment_method || 'cash',
        routes: isArray(job?.job_routes)
          ? job?.job_routes.map(item => {
              if (item?.purpose == 'pickup') {
                return {
                  purpose: item?.purpose,
                  location: {
                    address: item?.location?.address,
                    lat: item?.location?.lat,
                    lng: item?.location?.lng,
                    placeId: item?.location?.placeId || '',
                  },
                  date: dayjs(item?.date).format('YYYY-MM-DD'),
                  time: item?.time,
                  number_of_adults: item?.number_of_adults,
                  number_of_children: item?.number_of_children,
                  number_of_handbags: item?.number_of_handbags,
                  number_of_big_bags: item?.number_of_big_bags,
                  number_of_xl_bags: item?.number_of_xl_bags,
                  contact_number: item?.contact_number,
                  note: item?.note || '',
                  passenger_name: item?.passenger_name || '',
                };
              } else {
                return {
                  purpose: item?.purpose,
                  location: {
                    address: item?.location?.address,
                    lat: item?.location?.lat,
                    lng: item?.location?.lng,
                    placeId: item?.location?.placeId || '',
                  },
                  note: item?.note || '',
                };
              }
            })
          : [],
      },
      validationSchema: validationSchema,
      onSubmit: onSubmitForm,
    });

  useEffect(() => {
    if (route?.params?.route) {
      console.log(route?.params, 'new route');
      if (route?.params?.index || route?.params?.index == 0) {
        values?.routes?.splice(route?.params?.index, 1, route?.params?.route);
        setFieldValue('routes', values?.routes);
      } else {
        setFieldValue('routes', [...values?.routes, route?.params?.route]);
      }
    }
  }, [route]);

  const alphabets = [
    'A',
    'B',
    'C',
    'D',
    'E',
    'F',
    'G',
    'H',
    'I',
    'J',
    'K',
    'L',
    'M',
    'N',
    'O',
    'P',
    'Q',
    'R',
    'S',
    'T',
    'U',
    'V',
    'W',
    'X',
    'Y',
    'Z',
  ];

  const onSelect = (item, selectedItem) => {
    const {value} = item;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'edit') {
        navigation.navigate(routes?.addLocation, {
          data: selectedItem.item,
          index: selectedItem.index,
          defaultParams: route?.params,
        });
      } else if (value == 'delete') {
        Alert.alert('Delete', 'Are you sure you want to delete this route', [
          {text: 'No'},
          {
            text: 'Yes',
            onPress: () => {
              setFieldValue(
                'routes',
                values?.routes?.filter(
                  (_, index) => index !== selectedItem.index,
                ),
              );
            },
          },
        ]);
      }
    }, 400);
  };

  const informationView = () => {
    return (
      <View style={{width, paddingHorizontal: 10}}>
        <MyInputs
          label="Detail"
          placeholder="Any instruction or detail about job"
          value={values?.detail}
          handleChange={handleChange('detail')}
          errorMessage={errors?.detail}
          showError={touched?.detail && errors?.detail}
        />

        <MyInputs
          label="Car Type"
          value={values?.carType?.name || ''}
          placeholder="Add your car type"
          rightIcon={() => icons.down2(colors.primary, 17)}
          onPress={() => ref_car_selection.current.openModal()}
          errorMessage={errors?.carType}
          showError={touched?.carType && errors?.carType}
        />

        <Row>
          <Flex flex={1}>
            <MyInputs
              label="Job's Fare"
              isNumber={true}
              placeholder="200..."
              rightIcon={() => icons?.pound(colors.primary, 15)}
              value={values?.jobFare}
              handleChange={handleChange('jobFare')}
              errorMessage={errors?.jobFare}
              showError={touched?.jobFare && errors?.jobFare}
            />
          </Flex>
          <Flex flex={1} ml={10}>
            <MyInputs
              label="Driver's Fare"
              isNumber={true}
              placeholder="200..."
              rightIcon={() => icons?.pound(colors.primary, 15)}
              value={values?.driverFare}
              handleChange={handleChange('driverFare')}
              errorMessage={errors?.driverFare}
              showError={touched?.driverFare && errors?.driverFare}
            />
          </Flex>
        </Row>
        <MyInputs
          label="Reference"
          placeholder="Add a reference name for this booking"
          value={values?.referenceName}
          handleChange={handleChange('referenceName')}
          errorMessage={errors?.referenceName}
          showError={touched?.referenceName && errors?.referenceName}
        />
        <View style={{marginTop: 10}}>
          <Regular fontFamily="B">Payment option</Regular>

          <Row alignItems="center">
            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
                onPress={() => setFieldValue('paymentOption', 'cash')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'cash'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={15} style={{marginLeft: 5}}>
                    Cash
                  </Regular>
                </Row>
              </Pressable>
            </Flex>

            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
                onPress={() => setFieldValue('paymentOption', 'account')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'account'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={15} style={{marginLeft: 5}}>
                    Account
                  </Regular>
                </Row>
              </Pressable>
            </Flex>

            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
                onPress={() => setFieldValue('paymentOption', 'card')}
                style={{marginTop: 10, alignSelf: 'flex-start'}}>
                <Row alignItems="center">
                  <View
                    style={{
                      width: 5,
                      height: 5,
                      padding: 4,
                      backgroundColor: colors.white,
                      borderWidth: 5,
                      borderColor:
                        values?.paymentOption == 'card'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={15} style={{marginLeft: 5}}>
                    Card
                  </Regular>
                </Row>
              </Pressable>
            </Flex>
          </Row>
        </View>

        <Flex mt={15}>
          <Row alignItems="baseline">
            <Regular fontFamily="B">{'Job Routes'}</Regular>
            {errors?.routes && touched?.routes && (
              <Description
                fontSize={12}
                style={{marginLeft: 5}}
                fontFamily="R"
                color={colors.danger}>
                ({errors?.routes})
              </Description>
            )}
          </Row>
        </Flex>
      </View>
    );
  };

  const footerView = () => {
    return (
      <View style={{paddingHorizontal: 10}}>
        <MyButton
          handlePress={() =>
            navigation.navigate(routes?.addLocation, {
              noTypeLocation: values?.routes?.length == 0,
              defaultParams: route?.params,
            })
          }
          title="Add Route"
        />
      </View>
    );
  };

  const routeView = (item, index) => {
    return (
      <View style={{width: 20, marginRight: 5, alignItems: 'center'}}>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor: index == 0 ? colors.lightBG : colors.icons,
            flex: 1,
          }}
        />
        <View
          style={{
            width: 20,
            height: 20,
            backgroundColor: item?.purpose == 'pickup' ? '#428D4D' : '#D73131',
            borderRadius: 20 / 2,
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <Regular fontSize={13} color={colors.white} fontFamily="B">
            {alphabets[index]}
          </Regular>
        </View>
        <View
          style={{
            borderLeftWidth: 1,
            borderLeftColor:
              index == values?.routes?.length - 1
                ? colors.lightBG
                : colors.icons,
            flex: 1,
          }}
        />
      </View>
    );
  };

  const __renderItem = ({item, index}) => {
    return (
      <Row paddingHorizontal={10}>
        {routeView(item, index)}
        <Flex flex={1}>
          <Pressable style={[__styles.taskView, {padding: 10}]}>
            <Row>
              <Flex flex={3} style={__styles.rightBox}>
                <Row>
                  <Flex flex={1}>
                    <Title fontFamily="B" style={{textTransform: 'capitalize'}}>
                      {item?.purpose == 'pickup' ? 'Pickup' : 'Dropoff'}
                    </Title>
                  </Flex>

                  {item?.purpose != 'dropoff' && (
                    <>
                      <Regular color={colors.secondary} fontFamily="B">
                        {dayjs(item?.date, 'YYYY-MM-DD').format(
                          'MMM DD, YYYY',
                        ) + ' '}
                      </Regular>
                      <Flex ml={5}>
                        <Regular
                          style={{textTransform: 'uppercase'}}
                          color={colors.secondary}
                          fontFamily="B">
                          {item?.time + ' '}
                        </Regular>
                      </Flex>
                    </>
                  )}

                  <TouchableOpacity
                    onPress={() =>
                      ref_options?.current?.openModal(optionList, {
                        index: index,
                        item: breakReference(item),
                      })
                    }
                    hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                    style={{
                      height: 20,
                      width: 20,
                      borderRadius: 20 / 2,
                      backgroundColor: colors.primaryLight,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: 5,
                    }}>
                    {icons.threeDots(colors.black, 12)}
                  </TouchableOpacity>
                </Row>

                <Flex mt={2} style={{paddingRight: 10}}>
                  <Row>
                    <View style={{marginTop: 2}}>
                      {icons.location(
                        item?.purpose != 'dropoff'
                          ? colors.pickerPointer
                          : colors.dropPointer,
                        14,
                      )}
                    </View>
                    <Regular fontSize={14} style={{marginLeft: 2}}>
                      {item?.location?.address}
                    </Regular>
                  </Row>
                </Flex>

                <View style={{marginTop: 5}}>
                  <Row>
                    <Flex flex={1}>
                      {!!item?.contact_number && (
                        <Flex mt={2}>
                          <Row style={{marginRight: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.phoneFilled(colors.primary, 10)}
                              color={colors.primary}
                              size={18}
                            />
                            <Flex ml={3}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.contact_number}
                              </Regular>
                            </Flex>
                          </Row>
                        </Flex>
                      )}

                      {!!item?.passenger_name && (
                        <Flex mt={!!item?.contact_number ? 5 : 0}>
                          <Row style={{marginRight: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.person(colors.primary, 10)}
                              color={colors.primary}
                              size={18}
                            />
                            <Flex ml={5}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.passenger_name}
                              </Regular>
                            </Flex>
                          </Row>
                        </Flex>
                      )}
                    </Flex>

                    {item.purpose != 'dropoff' && (
                      <>
                        {!!item?.number_of_adults && (
                          <Row alignItems="center">
                            <CircleIconView
                              icon={() => icons.person(colors.secondary, 10)}
                              color={colors.secondary}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.number_of_adults}
                              </Regular>
                            </Flex>
                          </Row>
                        )}

                        {!!item?.number_of_children && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.child(colors.secondary, 10)}
                              color={colors.secondary}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.number_of_children}
                              </Regular>
                            </Flex>
                          </Row>
                        )}
                        {!!item?.number_of_handbags && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.handBag(colors.dropPointer, 10)}
                              color={colors.dropPointer}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.number_of_handbags}
                              </Regular>
                            </Flex>
                          </Row>
                        )}

                        {!!item?.number_of_big_bags && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() =>
                                icons.travelBag(colors.dropPointer, 10)
                              }
                              color={colors.dropPointer}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.number_of_big_bags}
                              </Regular>
                            </Flex>
                          </Row>
                        )}

                        {!!item?.number_of_xl_bags && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.luggage(colors.dropPointer, 10)}
                              color={colors.dropPointer}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.number_of_xl_bags}
                              </Regular>
                            </Flex>
                          </Row>
                        )}
                      </>
                    )}
                  </Row>
                </View>

                {!!item?.note && (
                  <View style={{marginTop: 5}}>
                    <Regular>
                      <Regular fontFamily="B" color={colors.primary}>
                        Note:{' '}
                      </Regular>
                      {item?.note}
                    </Regular>
                  </View>
                )}
              </Flex>
            </Row>
          </Pressable>
        </Flex>
      </Row>
    );
  };

  const rightView = () => {
    return (
      <TouchableOpacity
        onPress={handleSubmit}
        style={{
          backgroundColor: colors.secondary,
          borderRadius: 5,
          paddingHorizontal: 15,
          height: 30,
          justifyContent: 'center',
          // paddingVertical: 5,
        }}>
        <Regular fontFamily="B" color={colors.white}>
          SAVE
        </Regular>
      </TouchableOpacity>
    );
  };

  const isSameRoutes = (routes1, routes2) => {
    if (routes1.length !== routes2.length) return false;

    for (let i = 0; i < routes1.length; i++) {
      const r1 = routes1[i];
      const r2 = routes2[i];

      if (r1.purpose != r2.purpose) return false;
      else if (r1.location?.placeId !== r2.location?.placeId) return false;
      else if (r1.note != r2.note) return false;

      if (r1.purpose === 'pickup') {
        if (
          dayjs(r1.date).format('YYYY-MM-DD') !==
          dayjs(r2.date).format('YYYY-MM-DD')
        )
          return false;
        else if (r1.time !== r2.time) return false;
        else if (r1?.contact_number != r2?.contact_number) return false;
        else if (r1?.passenger_name != r2?.passenger_name) return false;
        else if (r1?.number_of_adults != r2?.number_of_adults) return false;
        else if (r1?.number_of_children != r2?.number_of_children) return false;
        else if (r1?.number_of_handbags != r2?.number_of_handbags) return false;
        else if (r1?.number_of_big_bags != r2?.number_of_big_bags) return false;
        else if (r1?.number_of_xl_bags != r2?.number_of_xl_bags) return false;
      }
    }
    return true;
  };

  const onBackPress = () => {
    if (!!job) {
      if (
        job?.vehicle_category_info?._id != values?.carType?._id ||
        job?.description != values?.detail ||
        job?.driver_fare != values?.driverFare ||
        job?.job_fare != values?.jobFare ||
        job?.name != values?.referenceName ||
        isSameRoutes(job?.job_routes, values?.routes) === false
      ) {
        ref_confirmation?.current?.show({
          title: 'Discard changes?',
          desc: 'Going back will lose data you have entered',
          onAgree: () => navigation.goBack(),
        });
      } else {
        navigation.goBack();
      }
    } else if (
      !!values?.carType ||
      !!values?.detail ||
      !!values?.driverFare ||
      !!values?.jobFare ||
      !!values?.referenceName ||
      values?.routes?.length > 0
    ) {
      ref_confirmation?.current?.show({
        title: 'Discard changes?',
        desc: 'Going back will lose data you have entered',
        onAgree: () => navigation.goBack(),
      });
    } else {
      navigation.goBack();
    }
    return true;
  };

  useBackHandler(onBackPress);

  return (
    <RootView paddingHorizontal={0}>
      <Flex flex={1}>
        <View style={{paddingHorizontal: 10}}>
          <MyHeader
            customBackPress={onBackPress}
            title={job ? 'Edit Job' : 'Add Job'}
            rightView={rightView}
          />
        </View>
        <Flex flex={1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 30}}
            data={values?.routes}
            keyExtractor={item => item.address}
            renderItem={__renderItem}
            ListHeaderComponent={informationView()}
            ListFooterComponent={footerView()}
          />
        </Flex>

        <MyLoader enable={loading} />
      </Flex>

      <MyModalList
        list={carCategoriesList}
        title="Please select the car type"
        ref={ref_car_selection}
        onSelected={data => setFieldValue('carType', data)}
      />

      <OptionModal onSelect={onSelect} ref={ref_options} />
      <ConfirmationModal ref={ref_confirmation} />
    </RootView>
  );
};

export default JobAdd;

const validationSchema = Yup.object().shape({
  referenceName: Yup.string().optional(),
  detail: Yup.string().optional(),
  carType: Yup.object()
    .nullable(false)
    .required('Car type is required')
    .shape({
      name: Yup.string().required('Car type is required'),
      _id: Yup.string().required('Car type is required'),
    }),
  // jobFare: Yup.number().required('Job fare is required'),
  // driverFare: Yup.number()
  //   .required('Driver fare is required')
  //   .test(
  //     'is-less-than-jobFare',
  //     // 'Driver fare must be less than Job fare',
  //     'Must be less than Job fare',
  //     function (value) {
  //       const {jobFare} = this.parent;
  //       if (!value || !jobFare) return true;
  //       return value < jobFare;
  //     },
  //   ),
  // jobFare: Yup.number()
  //   .typeError('Job fare must be a number')
  //   .required('Job fare is required')
  //   .test('no-dot-semicolon', 'Dots and semicolons are not allowed', value => {
  //     if (value === undefined || value === null) return true;
  //     return !/[.;]/.test(value.toString());
  //   }),
  jobFare: Yup.string()
    .required('Job fare is required')
    .matches(/^\d+(\.\d+)?$/, 'Enter a valid number')
    .test('not-only-dot-or-semicolon', 'Invalid value', value => {
      if (!value) return false;
      return !(value === '.' || value === ';');
    }),

  // driverFare: Yup.number()
  //   .typeError('Driver fare must be a number')
  //   .required('Driver fare is required')
  //   .test('no-dot-semicolon', 'Dots and semicolons are not allowed', value => {
  //     if (value === undefined || value === null) return true;
  //     return !/[.;]/.test(value.toString());
  //   })
  driverFare: Yup.string()
    .required('Driver fare is required')
    .matches(/^\d+(\.\d+)?$/, 'Enter a valid number')
    .test('not-only-dot-or-semicolon', 'Invalid value', value => {
      if (!value) return false;
      return !(value === '.' || value === ';');
    })
    .test(
      'is-less-than-jobFare',
      'Must be less than Job fare',
      function (value) {
        const {jobFare} = this.parent;
        if (!value || !jobFare) return true;

        const driverFareNum = parseFloat(value);
        const jobFareNum = parseFloat(jobFare);

        if (isNaN(driverFareNum) || isNaN(jobFareNum)) return false;

        return driverFareNum < jobFareNum;
      },
    ),

  paymentOption: Yup.string().required('Payment option is required'),
  routes: Yup.array()
    .of(
      Yup.object({
        purpose: Yup.string()
          .oneOf(['pickup', 'dropoff'])
          .required('Purpose is required'),
      }),
    )
    .min(2, 'At least one pickup and one dropoff are required')
    .test(
      'has-pickup-dropoff',
      'Must include at least one pickup and one dropoff',
      stops => {
        if (!Array.isArray(stops)) return false;
        const purposes = stops.map(s => s.purpose);
        return purposes.includes('pickup') && purposes.includes('dropoff');
      },
    )
    .test('first-is-pickup', 'First stop must be pickup', stops => {
      if (!Array.isArray(stops) || stops.length === 0) return false;
      return stops[0].purpose === 'pickup';
    })
    .test('last-is-dropoff', 'Last stop must be dropoff', stops => {
      if (!Array.isArray(stops) || stops.length === 0) return false;
      return stops[stops.length - 1].purpose === 'dropoff';
    }),
});

const optionList = () => [
  {
    title: 'Edit',
    icon: () => icons.edit2(colors.icon),
    value: 'edit',
  },
  {
    title: 'Delete',
    icon: () => icons.trashFilled(colors.icon),
    value: 'delete',
  },
];
