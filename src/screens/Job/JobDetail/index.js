import {
  View,
  TouchableOpacity,
  Pressable,
  Alert,
  ScrollView,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../../components/Typography';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {__styles} from './__styles';
import {
  bucketUrl,
  colors,
  defaultLocation,
  icons,
  statusColors,
} from '../../../utils';
import {IconsBtnWithTitle} from '../../../components/Buttons';
import OptionModal from '../../../components/OptionModal';
import routes from '../../../navigations/routes';
import CircleIconView from '../../../components/CircleIconView';
import {DELETE_JOB, JOB_DETAIL} from '../../../DAL';
import MyLoader from '../../../components/MyLoader';
import isObject from '../../../functions/isObject';
import EmptyView from '../../../components/EmptyView';
import dayjs from 'dayjs';
import {showInfoToast, showSuccessToast} from '../../../functions/showToast';
import MyImage from '../../../components/MyImage';
import {optionList, status} from '../../../utils/constant';
import MapView, {Marker} from 'react-native-maps';
import CancelModal from './CancelModal';
import isArray from '../../../functions/isArray';
import ImageZoomer from '../../../components/ImageZoomer';
import {SEND_JOB_REQUEST, UPDATE_PAYMENT_STATUS} from '../../../DAL/jobs';
import UserAvatar from '../../../components/UserAvatar';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import share from 'react-native-share';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {viewDocument} from '@react-native-documents/viewer';
import ConfirmationModal from '../../../components/ConfirmationModal';
import CreatePdf from '../../../functions/CreatePdf';
import downloadFile from '../../../functions/downloadFile';
import PaymentStatusView from '../../../components/PaymentStatusView';
import PaymentConfirmationModal from '../../../components/PaymentConfirmationModal';
import {useFocusEffect} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import {selectCompanySettings} from '../../../redux/reducers/companySettingsSlice';

const {logo} = require('../../../assets/base64/logo');
const {menIcon} = require('../../../assets/base64/menIcon');
const {boyIcon} = require('../../../assets/base64/boyIcon');
const {bagIcon} = require('../../../assets/base64/bagIcon');
const {smLuggageIcon} = require('../../../assets/base64/smLuggageIcon');
const {lgLuggageIcon} = require('../../../assets/base64/lgLuggageIcon');

const imageSize = (Dimensions.get('window').width - 55) / 4;
const JobDetail = ({navigation, route}) => {
  const {jobId, callback} = route?.params;
  const companySettings = useSelector(selectCompanySettings);
  const ref_paymentConfirmationModal = useRef();
  const ref_options = useRef();
  const ref_cancelModal = useRef();
  const ref_confirmModal = useRef();
  const [driver, setDriver] = useState(undefined);
  const [job, setJob] = useState(undefined);
  const [loader, setLoader] = useState(false);
  const [isShowing, setIsShowing] = useState(true);
  const [selectedImg, setSelectedImg] = useState({
    isVisible: false,
    img: [],
    index: 0,
  });

  useFocusEffect(
    useCallback(() => {
      setIsShowing(true);

      return () => {
        setTimeout(() => {
          setIsShowing(false);
        }, 300);
      };
    }, []),
  );
  const callbackForThisScreen = (jobId, job) => {
    console.log('callback______');
    callback?.(jobId, job);
    setJob(job);
  };

  const callbackForRefreshJobDetail = () => {
    setLoader(true);
    getJobDetail();
  };

  const getJobDetail = async () => {
    const res = await JOB_DETAIL({
      navigation,
      jobId: jobId,
    });
    if (res.code == 200) {
      setJob(res.job);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  useEffect(() => {
    setLoader(true);
    getJobDetail();
  }, []);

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

  const deleteJob = async () => {
    setLoader(true);
    const res = await DELETE_JOB({navigation, jobId: jobId});
    if (res.code == 200) {
      showSuccessToast(res?.message);
      setLoader(false);
      navigation.goBack();
      route?.params?.callback?.(jobId);
    } else {
      setLoader(false);
    }
  };

  const assignDriverToJob = async driver => {
    console.log(driver, 'driver to assign');
    setLoader(true);
    const res = await SEND_JOB_REQUEST({
      navigation,
      jobId: jobId,
      driverId:
        driver?.driver_type == 'external' ? driver?._id : driver?.user_id,
    });
    if (res.code == 200) {
      callback?.(jobId, res?.job);
      setJob(res?.job);

      showSuccessToast(res?.message);
      setLoader(false);
    } else {
      setLoader(false);
    }
  };

  const onDriverSelect = driver => {
    assignDriverToJob(driver);
  };

  const paymentStatusUpdate = () => {
    console.log('callBack_____');
    ref_paymentConfirmationModal?.current?.show({
      // title: 'Approve Job Cancellation',
      title: 'Manage Payout',
      desc: 'Driver canceled the job as passenger wasn’t present. Do you want to release or cancel the payout?',
      job,
      onAction: action => updatePaymentStatus(action),
    });
  };

  const updatePaymentStatus = async action => {
    console.log(job._id);
    try {
      setLoader(true);

      const res = await UPDATE_PAYMENT_STATUS({
        navigation,
        id: job?._id,
        data: {
          payment_status: action?.action,
          no_show_job_fare: action?.values?.companyFare,
          no_show_driver_fare: action?.values?.driverFare,
        },
      });
      if (res.code == 200) {
        getJobDetail();
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoader(false);
    }
  };

  function pdfShareAlert() {
    ref_confirm?.current?.show({
      title: 'Download PDF',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: createAndSharePDF,
    });
  }

  const previewPdf = async () => {
    try {
      setLoader(true);
      const resp = await CreatePdf(job, true, false, companySettings);
      if (resp?.html) {
        navigation.navigate(routes.prereviewPdf, {
          title: 'PDF Preview',
          url: resp.html,
          job: job,
        });
      }
    } catch (error) {
      console.log(error, 'error in previewThePdf');
    }
    setLoader(false);
  };

  async function downloadPdf() {
    try {
      setLoader(true);
      const resp = await CreatePdf(job, false, false, companySettings);
      if (resp?.filePath) {
        downloadFile(resp);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    }
    setLoader(false);
  }

  const onSelect = item => {
    const {value} = item;
    console.log(value, '_____');
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'edit') {
        navigation.navigate(routes?.addJob, {
          job: job,
          callback: callbackForThisScreen,
        });
      } else if (value == 'delete') {
        ref_confirmModal.current?.show({
          title: 'Delete',
          desc: 'Are you sure you want to delete this job?',
          onAgree: deleteJob,
        });
      } else if (value == 'cancel') {
        ref_cancelModal?.current?.openModal(jobId, 'cancelled');
      } else if (value == 'preview') {
        previewPdf();
      } else if (value == 'download') {
        downloadPdf();
      } else if (value == 'pending') {
        ref_cancelModal?.current?.openModal(jobId, 'pending');
      } else if (value == 'complete') {
        if (job?.job_status == 'pending') {
          showInfoToast(
            'Please assign a driver before marking this job as completed.',
            'Driver Assignment Required',
          );
          return;
        }
        if (job?.job_status == 'waiting') {
          showInfoToast(
            'The assigned driver must accept the job before it can be completed.',
            'Job Acceptance Pending',
          );
          return;
        }
        ref_cancelModal?.current?.openModal(jobId, 'completed');
      } else if (value == 'noshow') {
        navigation.navigate(routes.remarks, {
          paramsData: {
            jobId: job._id,
            jobStatus: 'passenger_not_available',
            callback: callbackForRefreshJobDetail,
          },
        });
      } else if (value == 'managePayout') {
        paymentStatusUpdate(item);
      }
    }, 400);
  };

  const detailView = (icon, title, value, isCapitalize = true) => {
    return (
      <Row marginTop={10} alignItems="center">
        <Flex mt={0} ml={0}>
          <Regular fontSize={12} fontFamily="B">
            {title}
          </Regular>
          <Description
            style={{textTransform: isCapitalize ? 'capitalize' : 'none'}}
            fontSize={12}>
            {value}
          </Description>
        </Flex>
      </Row>
    );
  };

  const paymentStatusView = () => {
    return (
      <Flex mt={10}>
        <Regular fontSize={12} fontFamily="B">
          Payment Status
        </Regular>
        {/* <PaymentStatusView title="Payment Paid" paid={true} /> */}
      </Flex>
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
              index == job?.job_routes.length - 1
                ? colors.lightBG
                : colors.icons,
            flex: 1,
          }}
        />
      </View>
    );
  };

  const driverView = () => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          {!!job?.driver_info?.image ? (
            <MyImage
              source={{uri: bucketUrl + job?.driver_info?.image}}
              style={{width: 40, height: 40}}
              imageStyle={{borderRadius: 40 / 2}}
            />
          ) : (
            <UserAvatar
              first_name={job?.driver_info?.first_name}
              last_name={job?.driver_info?.last_name}
              width={40}
              height={40}
              size={15}
            />
          )}

          <Flex flex={1} ml={10}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(routes?.driverDetail, {
                  driverId: job?.driver_info?.driver_id,
                  edit: false,
                });
              }}>
              <Title fontSize={14} color={colors.primary}>
                {job?.driver_info?.first_name +
                  ' ' +
                  job?.driver_info?.last_name}
              </Title>
              <Row alignItems="center">
                <Regular fontSize={10} fontFamily="s">
                  {job?.vehicle_info?.make +
                    ' ' +
                    job?.vehicle_info?.variant +
                    ' ' +
                    job?.vehicle_info?.model +
                    ' '}
                </Regular>
                <Description fontSize={10}>
                  ({job?.vehicle_category_info?.name})
                </Description>
              </Row>
            </TouchableOpacity>
          </Flex>

          {(job?.job_status == 'assigned' ||
            job?.job_status == 'pending' ||
            job?.job_status == 'waiting') && (
            <View style={{justifyContent: 'center'}}>
              <IconsBtnWithTitle
                style={{
                  marginTop: 0,
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                }}
                noShadow
                nofloating
                icon={() => icons.change(colors.white, 15)}
                handlePress={() => {
                  console.log(job, 'job');
                  navigation.navigate(routes?.selectDriver, {
                    driverId: job?.driver_info?._id,
                    onDriverSelect,
                    jobId,
                    vehicalCatId: job?.vehicle_category_info,
                  });
                }}
                title={'Change'}
              />
            </View>
          )}

          {job?.job_status == 'passenger_not_available' && (
            <PaymentStatusView
              // handlePress={() => paymentStatusUpdate()}
              pending={job?.payment_status == 'pending'}
              paid={job?.payment_status == 'paid'}
              // cancel={job?.payment_status == 'cancle'}
            />
          )}
        </Row>
      </View>
    );
  };

  const externalDriverView = () => {
    return (
      <View style={__styles.profile_container}>
        <Row alignItems="center">
          <UserAvatar first_name={job?.external_driver_info.name} />
          <Flex flex={1} ml={10}>
            <View>
              <Title fontSize={14} color={colors.primary}>
                {job?.external_driver_info?.name}
              </Title>
              <Row alignItems="center">
                <Regular fontSize={12} fontFamily="S">
                  {job?.external_driver_info?.vehical_number}
                </Regular>
                <Description>
                  ({job?.external_driver_info?.address})
                </Description>
              </Row>
              <Description>
                {job?.external_driver_info?.contact_number}
              </Description>
            </View>
          </Flex>
          {job?.job_status == 'assigned' && (
            <View style={{justifyContent: 'center'}}>
              <IconsBtnWithTitle
                style={{
                  marginTop: 0,
                  paddingVertical: 8,
                  paddingHorizontal: 10,
                }}
                noShadow
                nofloating
                icon={() => icons.change(colors.white, 15)}
                handlePress={() =>
                  navigation.navigate(routes?.selectDriver, {
                    driver,
                    onDriverSelect,
                    jobId,
                    vehicalCatId: job?.vehicle_category_info,
                  })
                }
                title={'Change'}
              />
            </View>
          )}

          {job?.job_status == 'passenger_not_available' && (
            <PaymentStatusView
              // handlePress={() => paymentStatusUpdate()}
              pending={job?.payment_status == 'pending'}
              paid={job?.payment_status == 'paid'}
              // cancel={job?.payment_status == 'cancle'}
            />
          )}
        </Row>
      </View>
    );
  };

  const jobCompletedView = () => {
    return (
      <Flex mt={10}>
        <Row alignItems="center" style={{gap: 5}}>
          <Title>{`Driver Remarks`}</Title>
          {job?.is_manual && (
            <Description fontFamily="mi">{`(Added by Manager)`}</Description>
          )}
        </Row>
        <View style={[__styles.profile_container, {marginTop: 5}]}>
          <Title fontSize={12} fontFamily="B">
            Notes
          </Title>
          <Description>{job?.feedback?.note}</Description>

          {isArray(job?.feedback?.images) && (
            <Flex>
              <Title fontSize={12} fontFamily="B" marginTop={10}>
                {'Attachments'}
              </Title>
              <Row marginTop={5} flexWrap="wrap">
                {job?.feedback?.images.map((item, index) => (
                  <Pressable
                    key={index}
                    onPress={() =>
                      setSelectedImg({
                        isVisible: true,
                        img: job?.feedback?.images,
                        index,
                      })
                    }
                    style={{
                      height: imageSize,
                      width: imageSize,
                      borderRadius: 10,
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: colors.primary + 22,
                      marginRight: (index + 1) % 4 == 0 ? 0 : 5,
                      marginTop: 5,
                    }}>
                    <MyImage
                      key={index}
                      source={{uri: bucketUrl + item}}
                      style={{width: '100%', height: '100%'}}
                    />
                  </Pressable>
                ))}
              </Row>
            </Flex>
          )}
        </View>
      </Flex>
    );
  };

  const jobStatus = () => {
    return (
      <Flex mt={10}>
        <Regular fontSize={12} fontFamily="B">
          {'Status'}
        </Regular>
        <View
          style={{
            alignSelf: 'flex-start',
            paddingHorizontal: 8,
            paddingVertical: 1,
            backgroundColor: statusColors[job?.job_status]?.bg,
            borderRadius: 10,
          }}>
          <Description
            style={{textTransform: 'capitalize'}}
            fontFamily="B"
            color={statusColors[job?.job_status]?.text}>
            {/* {job?.job_status == 'waiting'
              ? 'Waiting Approval'
              : job?.job_status} */}
            {/* {job?.job_status} */}
            {job?.job_status === 'waiting'
              ? 'Waiting Approval'
              : job?.job_status == 'passenger_not_available'
              ? 'No Show'
              : job?.job_status}
          </Description>
          {job?.action_info?.action_by == '1' && (
            <Description
              fontSize={10}
              style={{
                textAlign: 'center',
                color: colors.white,
                fontStyle: 'italic',
              }}>
              By Self
            </Description>
          )}

          {/* <Text style={{fontSize: 10,fontFamily:""}}>By Admin</Text> */}
        </View>
      </Flex>
    );
  };

  const mapView = () => {
    return (
      <Pressable
        onPress={() =>
          navigation.navigate(routes?.driverTracking, {
            jobId: jobId,
            location: job?.driver_current_location,
            callback: (location, jobId) => {
              console.log(location, jobId, 'callback ƒlocation');
              if (jobId == job?._id) {
                setJob({...job, driver_current_location: location});
              }
            },
          })
        }
        style={{
          marginTop: 5,
          height: 120,
          borderRadius: 10,
          overflow: 'hidden',
          borderWidth: 1,
          borderColor: colors.primary + '22',
        }}>
        <View pointerEvents="none" style={{flex: 1}}>
          <MapView
            style={{flex: 1}}
            // style={StyleSheet.absoluteFillObject}
            // region={defaultLocation}
            region={
              isObject(job?.driver_current_location)
                ? {
                    latitude: job?.driver_current_location?.lat,
                    longitude: job?.driver_current_location?.lng,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                  }
                : defaultLocation
            }>
            {isObject(job?.driver_current_location) && (
              <Marker
                coordinate={{
                  latitude: job?.driver_current_location?.lat,
                  longitude: job?.driver_current_location?.lng,
                }}
                image={require('../../../assets/icons/carpin.png')}
              />
            )}
          </MapView>
        </View>
      </Pressable>
    );
  };

  const trackView = () => {
    return (
      <Flex mt={10}>
        <Row alignItems="center" justifyContent="space-between">
          <Title>{'Driver Status'}</Title>
        </Row>

        <View style={[__styles.profile_container, {marginTop: 5}]}>
          <Row>
            <Flex flex={0.3}>
              <Regular fontFamily="B">
                {dayjs(job?.job_tracking?.date).format('hh:mm A')}
              </Regular>
              <Regular>
                {dayjs(job?.job_tracking?.date).format('MMM DD')}
              </Regular>
            </Flex>
            <Flex flex={0.7}>
              <Row>
                <Flex flex={1}>
                  <Regular fontFamily="B">
                    {job?.job_tracking?.route_status == 'heading_toward' ||
                    job?.job_tracking?.route_status == 'reached'
                      ? status[
                          job?.job_tracking?.route_status +
                            '_' +
                            job?.job_tracking?.route?.purpose
                        ]
                      : status[job?.job_tracking?.route_status]}
                  </Regular>
                  <Regular>{job?.job_tracking?.location?.address}</Regular>
                </Flex>
              </Row>
            </Flex>
          </Row>
        </View>

        <Flex alignItems="flex-end">
          <TouchableOpacity
            onPress={() =>
              navigation.navigate(routes?.tracking, {jobId: jobId})
            }
            style={{padding: 5}}>
            <Regular color={colors.primary} fontFamily="B" underlined>
              View all history
            </Regular>
          </TouchableOpacity>
        </Flex>

        {(job?.job_status == 'completed' ||
          job?.job_status == 'passenger_not_available') &&
          (!!job?.feedback?.note || isArray(job?.feedback?.images)) &&
          jobCompletedView()}

        {job?.job_status == 'live' && (
          <>
            <Row
              marginTop={15}
              alignItems="center"
              justifyContent="space-between">
              <Title>{"Driver's Location"}</Title>
            </Row>
            {isShowing && mapView()}
          </>
        )}
      </Flex>
    );
  };

  const isJobisOnPendingOrAssigned = () => {
    return (
      (isObject(job) && job?.job_status == 'pending') ||
      job?.job_status == 'assigned' ||
      job?.job_status == 'waiting'
    );
  };

  const cancelReasonView = () => {
    if (job?.job_status == 'cancelled' && !!job?.note) {
      return (
        <Row marginTop={10} alignItems="center">
          <Flex mt={0} ml={0}>
            <Regular fontSize={12} color={colors.dropPointer} fontFamily="B">
              {/* {'Cancellation Reason'} */}
              {'Cancel Reason'}
            </Regular>
            <Description
              style={{fontStyle: 'italic'}}
              color={colors.dropPointer}
              fontSize={12}>
              {job?.note}
            </Description>
          </Flex>
        </Row>
      );
    } else return null;
  };

  const filterTheOptions = () => {
    let nlist = [...optionList];
    nlist = nlist.filter(x => {
      if (x?.onShow?.includes(job?.job_status)) {
        if (x?.value === 'managePayout' && job?.payment_status !== 'pending') {
          return false;
        }
        if (job?.is_manual && x?.forExternalDriver) {
          return true;
        } else if (!job?.is_manual && x?.forInternalDriver) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    });
    return nlist;
  };

  const paymentReleaseView = () => {
    return (
      <Flex mt={5} pb={20}>
        <Title>Payment Status</Title>
        <Row marginTop={10} style={__styles.row_container}>
          <Flex flex={1}>
            <TouchableOpacity
              style={[__styles.bt_wrapper, {backgroundColor: colors.tomato}]}>
              <Regular color={colors.white}>Cancel</Regular>
            </TouchableOpacity>
          </Flex>
          <Flex flex={1}>
            <TouchableOpacity style={__styles.bt_wrapper}>
              <Regular color={colors.white}>Release</Regular>
            </TouchableOpacity>
          </Flex>
        </Row>
      </Flex>
    );
  };

  return (
    <RootView paddingHorizontal={10}>
      <MyHeader
        title="Job Overview"
        rightIcon={() => icons.threeDots(colors.white, 13)}
        rightIconOnPress={() =>
          ref_options?.current?.openModal(filterTheOptions())
        }
      />
      <Flex flex={1}>
        {isObject(job) ? (
          <ScrollView showsVerticalScrollIndicator={false}>
            {isObject(job?.driver_info || job?.external_driver_info) &&
              (job?.job_status == 'live' ||
                job?.job_status == 'completed' ||
                job?.job_status == 'passenger_not_available') &&
              trackView()}

            {(isObject(job?.driver_info) ||
              job?.job_status == 'pending' ||
              job?.job_status == 'completed' ||
              job?.job_status == 'cancelled' ||
              job?.job_status == 'assigned' ||
              job?.job_status == 'passenger_not_available') && (
              <Flex mt={15}>
                <Row alignItems="center" justifyContent="space-between">
                  <Title
                    style={{marginBottom: isObject(job?.driver_info) ? 5 : 0}}>
                    {isObject(job?.driver_info) ||
                    isObject(job?.external_driver_info)
                      ? 'Assigned Driver'
                      : 'Assign Driver'}
                  </Title>
                </Row>
              </Flex>
            )}

            {/* {isObject(job?.driver_info) ? (
              driverView()
            ) : job?.job_status == 'pending' ||
              job?.job_status == 'assigned' ? (
              <Flex>
                <View style={{paddingHorizontal: 10}}>
                  <Pressable
                    onPress={() =>
                      navigation.navigate(routes?.selectDriver, {
                        onDriverSelect,
                        jobId,
                      })
                    }
                    style={__styles.addView}>
                    {icons.plus(colors.white)}
                    <Title color={colors.white}>{'Select Driver'}</Title>
                  </Pressable>
                </View>
              </Flex>
            ) : null} */}
            {isObject(job?.driver_info) ? (
              driverView()
            ) : isObject(job?.external_driver_info) ? (
              externalDriverView()
            ) : job?.job_status == 'pending' ||
              job?.job_status == 'assigned' ? (
              <Flex>
                <View style={{paddingHorizontal: 10}}>
                  <Pressable
                    onPress={() =>
                      navigation.navigate(routes?.selectDriver, {
                        onDriverSelect,
                        jobId,
                        vehicalCatId: job?.vehicle_category_info,
                      })
                    }
                    style={__styles.addView}>
                    {icons.plus(colors.white)}
                    <Title color={colors.white}>{'Select Driver'}</Title>
                  </Pressable>
                </View>
              </Flex>
            ) : null}

            {/* <Title>{"Ava Thompson"}</Title> */}

            <Flex mt={15}>
              <Title>{'Job Information'}</Title>
            </Flex>

            <View style={__styles.taskView}>
              {!!job?.name && <Title fontSize={20}>{job?.name}</Title>}

              <Row
                marginTop={5}
                alignItems="center"
                justifyContent="space-between">
                <Row alignItems="center">
                  {icons.clock(colors.secondary, 15)}
                  <Flex ml={3}>
                    <Regular>
                      {dayjs(
                        job?.job_routes.find(x => x?.purpose == 'pickup')?.date,
                      ).format('MMM DD, YYYY') +
                        ' ' +
                        job?.job_routes.find(x => x?.purpose == 'pickup')?.time}
                    </Regular>
                  </Flex>
                </Row>
                {/* <TouchableOpacity
                  style={{
                    height: 25,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Regular color={colors.primary} fontFamily="B" underlined>
                    PDF
                  </Regular>
                  <Row style={{gap: 10}} alignItems="center">
                    <TouchableOpacity
                      style={__styles.btn_wrapper}
                      onPress={() =>
                        navigation.navigate(routes.prereviewPdf, {
                          title: 'PDF Prereview',
                          url: pdfHtml,
                        })
                      }>
                      {icons.eyeOpen(colors.icon, 16)}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={__styles.btn_wrapper}
                      onPress={() => pdfShareAlert()}>
                      {icons.download(colors.icon, 16)}
                    </TouchableOpacity>
                  </Row>
                </TouchableOpacity> */}
              </Row>

              {cancelReasonView()}

              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    `Job Fare`,
                    `${companySettings.currency == '$' ? '$' : '£'}${
                      job?.job_fare
                    }`,
                  )}
                </Flex>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    'Car Type',
                    job?.vehicle_category_info?.name,
                  )}
                </Flex>
              </Row>
              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(
                    icons.pound,
                    `Driver's Fare`,
                    `${companySettings.currency == '$' ? '$' : '£'}${
                      job?.driver_fare
                    }`,
                  )}
                </Flex>
                <Flex flex={1}>{jobStatus()}</Flex>
              </Row>
              {job?.payment_status == 'paid' &&
                job?.job_status == 'passenger_not_available' && (
                  <Row marginTop={5}>
                    <Flex flex={1}>
                      {detailView(
                        icons.payout,
                        `Company Released Fare`,
                        `${companySettings.currency == '$' ? '$' : '£'}${
                          job?.no_show_job_fare
                        }`,
                      )}
                    </Flex>

                    <Flex flex={1}>
                      {detailView(
                        icons.payout,
                        `Driver Released Fare`,
                        `${companySettings.currency == '$' ? '$' : '£'}${
                          job?.no_show_driver_fare
                        }`,
                      )}
                    </Flex>
                  </Row>
                )}
              <Row marginTop={5}>
                <Flex flex={1}>
                  {detailView(icons.pound, 'Payment Type', job?.payment_method)}
                </Flex>
              </Row>
              {!!job?.description &&
                detailView(icons.pound, 'Detail', job?.description, false)}

              {/* {detailView(icons.pound, 'Detail', job?.description, false)} */}
              {/* 
              <Flex mt={10}>


                <Regular fontSize={12} fontFamily="B">
                  Pdf
                </Regular>

                <Row marginTop={5} style={{gap: 10}} alignItems="center">
                  <TouchableOpacity
                    style={__styles.btn_wrapper}
                    onPress={() =>
                      navigation.navigate(routes.prereviewPdf, {
                        title: 'PDF Preview',
                        url: pdfHtml,
                      })
                    }>
                    <Row alignItems="center">
                      {icons.eyeOpen(colors.secondary, 14)}
                      <Flex ml={5}>
                        <Description fontFamily="B" color={colors.secondary}>
                          Preview
                        </Description>
                      </Flex>
                    </Row>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[__styles.btn_wrapper, {marginLeft: 10}]}
                    onPress={() => pdfShareAlert()}>
                    <Row alignItems="center">
                      {icons.download(colors.secondary, 14)}
                      <Flex ml={2}>
                        <Description fontFamily="B" color={colors.secondary}>
                          Download
                        </Description>
                      </Flex>
                    </Row>
                  </TouchableOpacity>
                </Row>
              </Flex> */}
            </View>

            <Row marginTop={15}>
              <Title>{'Routes'}</Title>
            </Row>
            <Flex mt={5}>
              {job?.job_routes.map((item, index) => {
                return (
                  <Row key={index}>
                    {routeView(item, index)}
                    <Flex flex={1}>
                      <Pressable style={[__styles.taskView, {padding: 10}]}>
                        <Row>
                          <Flex flex={3} style={__styles.rightBox}>
                            <Row>
                              <Flex flex={1}>
                                <Title
                                  fontFamily="B"
                                  style={{textTransform: 'capitalize'}}>
                                  {item?.purpose}
                                </Title>
                              </Flex>

                              {item.purpose == 'pickup' && (
                                <>
                                  <Regular
                                    color={colors.secondary}
                                    fontFamily="B">
                                    {dayjs(item?.date).format('MMM DD, YYYY') +
                                      ','}
                                  </Regular>

                                  <Flex ml={5}>
                                    <Regular
                                      color={colors.secondary}
                                      fontFamily="B">
                                      {item?.time}
                                    </Regular>
                                  </Flex>
                                </>
                              )}
                            </Row>

                            <Flex mt={5}>
                              <Row>
                                <View style={{marginTop: 2}}>
                                  {icons.location(
                                    item.purpose == 'pickup'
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
                                  {item?.contact_number && (
                                    <Flex mt={2}>
                                      <Row
                                        style={{marginRight: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.phoneFilled(
                                              colors.primary,
                                              10,
                                            )
                                          }
                                          color={colors.primary}
                                          size={18}
                                        />
                                        <Flex ml={3}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.contact_number}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    </Flex>
                                  )}

                                  {!!item?.passenger_name && (
                                    <Flex mt={!!item?.contact_number ? 5 : 0}>
                                      <Row
                                        style={{marginRight: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.person(colors.primary, 10)
                                          }
                                          color={colors.primary}
                                          size={18}
                                        />
                                        <Flex ml={5}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.passenger_name}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    </Flex>
                                  )}
                                </Flex>
                                {console.log(item, 'item')}

                                {item.purpose == 'pickup' && (
                                  <>
                                    {!!item?.number_of_adults && (
                                      <Row alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.person(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_adults}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_children && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.child(colors.secondary, 10)
                                          }
                                          color={colors.secondary}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_children}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_handbags && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.handBag(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_handbags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_big_bags && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.travelBag(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_big_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}

                                    {!!item?.number_of_xl_bags && (
                                      <Row
                                        style={{marginLeft: 10}}
                                        alignItems="center">
                                        <CircleIconView
                                          icon={() =>
                                            icons.luggage(
                                              colors.dropPointer,
                                              10,
                                            )
                                          }
                                          color={colors.dropPointer}
                                          size={18}
                                        />
                                        <Flex ml={2}>
                                          <Regular
                                            fontFamily="M"
                                            color={colors.primary}>
                                            {item?.number_of_xl_bags}
                                          </Regular>
                                        </Flex>
                                      </Row>
                                    )}
                                  </>
                                )}
                              </Row>
                            </View>

                            {item?.note && (
                              <View style={{marginTop: 5}}>
                                <Regular>
                                  <Regular
                                    fontFamily="B"
                                    color={colors.primary}>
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
              })}
            </Flex>

            {/* {job?.job_status == 'passenger_not_available' &&
              paymentReleaseView()} */}
          </ScrollView>
        ) : (
          !loader && <EmptyView />
        )}

        <MyLoader enable={loader} />
      </Flex>

      <OptionModal onSelect={onSelect} ref={ref_options} />
      <CancelModal ref={ref_cancelModal} callback={callbackForThisScreen} />
      <ConfirmationModal ref={ref_confirmModal} />
      <PaymentConfirmationModal ref={ref_paymentConfirmationModal} />
      <ImageZoomer
        visible={selectedImg.isVisible}
        list={selectedImg.img}
        closeModal={() => setSelectedImg({isVisible: false, img: []})}
      />
    </RootView>
  );
};

export default JobDetail;
