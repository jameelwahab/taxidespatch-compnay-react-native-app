import {View, TouchableOpacity, Alert} from 'react-native';
import React, {useState} from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {colors, icons, statusColors} from '../utils';
import {Row, Flex} from '../UIComponents/FlexViews';
import CircaleIconView from '../components/CircleIconView';
import {Regular, Title, Description, Heading} from '../components/Typography';
import clipName from '../functions/clipName';
import routes from '../navigations/routes';
import dayjs from 'dayjs';
import MyImage from '../components/MyImage';
import UserImage from '../components/UserImage';
import moreIcon from '../assets/icons/more.png';
import {Menu, MenuDivider, MenuItem} from 'react-native-material-menu';
import {IconButton, IconsBtnWithTitle, MyButton} from '../components/Buttons';
import PaymentStatusView from '../components/PaymentStatusView';
import {selectCompanySettings} from '../redux/reducers/companySettingsSlice';
import {useSelector} from 'react-redux';
import {__jobViewStyles} from './styles';

const JobView = ({ 
  item,
  index,
  type,
  callback,
  onOptionPress,
  onDriverSelect,
  onChosePayment,
}) => {
  const navigation = useNavigation();
  const companySettings = useSelector(selectCompanySettings);

  const [selecteVisibleMenuId, setSelectedVisibleMenuId] = useState(null);
  const route = useRoute();

  const divider = () => (
    <View
      style={{
        height: '100%',
        width: 1,
        backgroundColor: colors.border,
        opacity: 0.2,
      }}
    />
  );

  const firstPickup = item?.job_routes.find(x => x?.purpose == 'pickup');
  const isMenuVisible = selecteVisibleMenuId == item._id;

  const completedJobAlert = jobId => {
    Alert.alert('Completed', 'Are you sure you want to complete the job?', [
      {text: 'Ok'},
      {text: 'Yes'},
    ]);
  };

  const selectDriverView = () => {
    // if (item?.job_status == 'cancelled') return null;
    return (
      <View
        style={{
          backgroundColor: colors.white,
          padding: 10,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: colors.primary + '22',
          backgroundColor: colors.warn + '22',
          marginTop: 10,
        }}>
        <Row alignItems="center">
          <Flex flex={1}>
            <Regular>No Driver Selected</Regular>
          </Flex>

          <View style={{justifyContent: 'center'}}>
            <IconsBtnWithTitle
              style={{
                marginTop: 0,
                paddingVertical: 8,
                paddingHorizontal: 10,
              }}
              noShadow
              nofloating
              icon={() => icons.plus(colors.white, 15)}
              handlePress={() => {
                navigation.navigate(routes?.selectDriver, {
                  driverId: item?.driver_info?._id,
                  onDriverSelect: (driver, jobId) =>
                    onDriverSelect(driver, jobId),
                  jobId: item?._id,
                  vehicalCatId: item?.vehicle_category_info,
                });
              }}
              title={'Select Driver'}
            />
          </View>
        </Row>
      </View>
    );
  };
  const driverView = () => {
    return (
      <View
        style={{
          backgroundColor: colors.primaryLight,
          padding: 5,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: colors.primary + '22',
          marginTop: 10,
        }}>
        <Row alignItems="center">
          {/* {!!item?.driver_info && !item?.is_manual && (
            <UserImage
              image={item?.driver_info?.image}
              name={item?.driver_info?.first_name}
              size={30}
              borderWidth={0}
              borderColor={colors.primary}
            />
          )} */}

          <UserImage
            image={item?.driver_info?.image}
            name={
              item?.is_manual
                ? item?.external_driver_info?.name
                : item?.driver_info?.first_name
            }
            size={30}
            borderWidth={0}
            borderColor={colors.primary}
          />

          <Flex flex={1} ml={10}>
            <Description fontFamily="B" underlined>
              {item?.is_manual ? 'External Driver' : 'Driver'}
            </Description>
            {item?.is_manual ? (
              <>
                <Row alignItems="center" justifyContent="space-between">
                  <View>
                    <Regular color={colors.primary}>
                      {item?.external_driver_info?.name}
                    </Regular>
                    <Regular>
                      {item?.external_driver_info?.vehical_number}
                    </Regular>
                  </View>
                  {/* <View
                    style={{
                      paddingVertical: 3,
                      paddingHorizontal: 5,
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                    }}>
                    <Regular style={colors.primary} fontFamily="S">
                      {'External Driver'}
                    </Regular>
                  </View> */}
                </Row>
              </>
            ) : (
              <>
                {/* <Title>Driver</Title> */}
                <Regular color={colors.primary}>
                  {item?.driver_info?.first_name +
                    ' ' +
                    item?.driver_info?.last_name}
                </Regular>
                <Row alignItems="center" flexWrap="wrap">
                  <Regular fontFamily="S" numberOfLines={1}>
                    {item?.vehicle_info?.make +
                      ' ' +
                      item?.vehicle_info?.variant +
                      ' ' +
                      item?.vehicle_info?.model}
                  </Regular>
                  <Description>
                    ({item?.vehicle_category_info?.name})
                  </Description>
                </Row>

                {/* {item?.action_info?.action_by == '1' &&
                    // item?.job_status != 'live' &&
                    type != 0 && (
                      <Flex mt={12}>
                        <View
                          style={{
                            width: 200,
                            height: 25,
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderRadius: 8,
                            backgroundColor: colors.white,
                          }}>
                          <Regular color={colors.black} fontFamily="S">
                            Status {item?.job_status} by company
                          </Regular>
                        </View>
                      </Flex>
                    )} */}
              </>
            )}
          </Flex>

          {(item?.job_status == 'assigned' ||
            item?.job_status == 'pending' ||
            item?.job_status == 'waiting') && (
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
                  console.log(item, 'job');
                  navigation.navigate(routes?.selectDriver, {
                    driverId: item?.driver_info?._id,
                    onDriverSelect,
                    jobId: item?._id,
                    vehicalCatId: item?.vehicle_category_info,
                  });
                }}
                title={'Change'}
              />
            </View>
          )}
          {/* <Row alignItems="center">
            <View
              style={{
                marginRight: 5,
                height: 10,
                width: 10,
                borderRadius: 10 / 2,
                backgroundColor: "#428D4D",
              }}
            />
            <Regular color={colors.text} fontFamily="B">
              {"Active"}
            </Regular>
          </Row> */}
          {item?.job_status == 'passenger_not_available' && (
            <PaymentStatusView
              handlePress={() => onChosePayment(item)}
              pending={item?.payment_status == 'pending'}
              paid={item?.payment_status == 'paid'}
              // cancel={item?.payment_status == 'cancle'}
            />
          )}
          {/* {item?.job_status == 'passenger_not_available' && item?.is_manual && (
            <PaymentStatusView paid={true} />
          )} */}
        </Row>
      </View>
    );
  };

  const paymentPendingView = () => {
    return (
      <Flex mt={15} style={__jobViewStyles.pending_payout_view_container}>
        <Flex style={__jobViewStyles.pending_payout_view_content}>
          <Regular fontFamily="b" color={colors.yelow}>
            Payout pending
          </Regular>
        </Flex>
      </Flex>
    );
  };
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={() =>
        navigation.navigate(routes.jobDetail, {
          jobId: item?._id,
          type,
          callback,
        })
      }
      style={{
        backgroundColor: colors.white,
        paddingHorizontal: 10,
        paddingBottom: 10,
        borderRadius: 10,
        marginTop: 10,
      }}>
      {/*=======manager update job status=======*/}
      {/* {(item?.job_status === 'live' ||
        item?.job_status === 'assigned' ||
        item?.job_status === 'pending' ||
        item?.job_status === 'cancelled') && (
        <View style={{position: 'absolute', right: 0}}>
          <Menu
            visible={isMenuVisible}
            onRequestClose={() => setSelectedVisibleMenuId(null)}
            anchor={
              <TouchableOpacity
                style={{
                  width: 35,
                  height: 40,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                onPress={() => setSelectedVisibleMenuId(item._id)}>
                <Image
                  source={require('../assets/icons/more.png')}
                  style={{width: 20, height: 20}}
                />
              </TouchableOpacity>
            }>
            {item?.job_status !== 'assigned' &&
              item?.job_status !== 'cancelled' &&
              item?.job_status !== 'pending' && (
                <MenuItem
                  onPress={() => {
                    {
                      setSelectedVisibleMenuId(null);
                      modalOpen(item._id, 'completed');
                    }
                  }}>
                  <Regular fontSize={16}>Complete</Regular>
                </MenuItem>
              )}
            <MenuDivider />
            {item?.job_status !== 'pending' && item?.job_status !== 'live' && (
              <MenuItem
                onPress={() => {
                  setSelectedVisibleMenuId(null);
                  modalOpen(item._id, 'pending');
                }}>
                <Regular fontSize={16}>Pending</Regular>
              </MenuItem>
            )}

            <MenuDivider />
            {item?.job_status !== 'cancelled' && (
              <MenuItem
                onPress={() => {
                  {
                    setSelectedVisibleMenuId(null);
                    modalOpen(item._id, 'completed');
                  }
                }}>
                <Regular fontSize={16}>Cancel</Regular>
              </MenuItem>
            )}
          </Menu>
        </View>
      )} */}

      <IconButton
        icon={() => icons.threeDots(colors.black, 15)}
        handlePress={() => onOptionPress?.(item, index)}
        style={{position: 'absolute', right: 5, top: 8, zIndex: 6}}
      />

      {type == 0 && (
        <Row justifyContent="center" style={{position: 'relative'}}>
          <View
            style={{
              backgroundColor: statusColors[item?.job_status]?.bg,
              width: 120,
              // height: 20,
              alignItems: 'center',
              borderBottomEndRadius: 5,
              borderBottomLeftRadius: 5,
              paddingVertical: 2,
            }}>
            <Regular
              fontFamily="S"
              color={statusColors[item?.job_status]?.text}
              style={{textTransform: 'capitalize'}}>
              {item?.job_status === 'waiting'
                ? 'Waiting Approval'
                : item?.job_status == 'passenger_not_available'
                ? 'No Show'
                : item?.job_status}
            </Regular>
            {item?.action_info?.action_by == '1' && (
              <Description style={{fontStyle: 'italic'}} color="#FFFFFF">
                By Self
              </Description>
            )}
          </View>

          {/*=======manager update job status, manual driver=======*/}

          {/* {item?.is_manual && item?.job_status == 'assigned' && (
            <View style={{position: 'absolute', right: 0}}>
              <Menu
                visible={isMenuVisible}
                onRequestClose={() => setSelectedVisibleMenuId(null)}
                anchor={
                  <TouchableOpacity
                    style={{
                      width: 25,
                      height: 30,
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                    onPress={() => setSelectedVisibleMenuId(item._id)}>
                    <Image
                      source={require('../assets/icons/more.png')}
                      style={{width: 23, height: 23}}
                    />
                  </TouchableOpacity>
                }>
                <MenuItem
                  onPress={() => {
                    setSelectedVisibleMenuId(null);
                    modalOpen(item._id);
                  }}>
                  Finish Job
                </MenuItem>
              </Menu>
            </View>
          )} */}
        </Row>
      )}

      <Row marginTop={type == 0 ? 5 : 10} alignItems="center">
        {!!item?.name && (
          <View style={{marginLeft: 5}}>
            <Title style={{}}>{item?.name}</Title>
          </View>
        )}
      </Row>

      <View style={{marginTop: 10, paddingHorizontal: 5}}>
        <View style={{}}>
          <Row style={{}} alignItems="center" justifyContent="space-between">
            <Flex flex={1}>
              {/* <View style={{ backgroundColor: colors.lightBG, borderRadius: 10, padding: 5, }}> */}
              <Regular fontFamily="B">Payment</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => icons.money(colors.primary, 8)}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description
                    style={{textTransform: 'capitalize'}}
                    fontFamily="s">
                    {item?.payment_method + ' '}
                  </Description>
                </Flex>
              </Row>
              {/* </View> */}
            </Flex>

            {divider()}

            <Flex flex={1} ml={10}>
              <Regular fontFamily="b">Job Fare</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => {
                    return companySettings.currency == '$'
                      ? icons.usd(colors.primary, 10)
                      : icons.pound(colors.primary, 10);
                  }}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description fontFamily="s">{item?.job_fare}</Description>
                </Flex>
              </Row>
            </Flex>

            {divider()}

            <Flex flex={1.3} ml={10}>
              <Regular fontFamily="b">Driver's Fare</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => {
                    return companySettings.currency == '$'
                      ? icons.usd(colors.primary, 10)
                      : icons.pound(colors.primary, 10);
                  }}
                  color={colors.secondary}
                  size={18}
                />
                <Flex ml={3}>
                  <Description fontFamily="s">{item?.driver_fare}</Description>
                </Flex>
              </Row>
              {/* </View> */}
            </Flex>
          </Row>
        </View>

        <View style={{marginTop: 15}}>
          <Row alignItems="center" justifyContent="space-between">
            <Flex flex={1}>
              <Regular fontFamily="b">Passengers</Regular>
              <Row marginTop={5}>
                <Row style={{paddingRight: 15}} alignItems="center">
                  <CircaleIconView
                    icon={() => icons.person(colors.pickerPointer, 8)}
                    color={colors.pickerPointer}
                    size={15}
                  />
                  <Description style={{marginLeft: 5}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_adults,
                      0,
                    )}
                  </Description>
                </Row>

                <Row alignItems="center">
                  <CircaleIconView
                    icon={() => icons.child(colors.pickerPointer, 10)}
                    color={colors.pickerPointer}
                    size={18}
                  />
                  <Description style={{marginLeft: 5}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_children,
                      0,
                    )}
                  </Description>
                </Row>
              </Row>
            </Flex>
            {divider()}

            <Flex flex={1} ml={10}>
              <Row>
                <Regular fontFamily="b">Luggage</Regular>
              </Row>
              <Row marginTop={5}>
                <Row style={{paddingRight: 5}}>
                  <CircaleIconView
                    icon={() => icons.handBag(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{marginLeft: 2}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_handbags,
                      0,
                    )}
                  </Description>
                </Row>

                <Row style={{paddingRight: 5}}>
                  <CircaleIconView
                    icon={() => icons.travelBag(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{marginLeft: 2}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_big_bags,
                      0,
                    )}
                  </Description>
                </Row>
                <Row>
                  <CircaleIconView
                    icon={() => icons.luggage(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{marginLeft: 2}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_xl_bags || 0,
                      0,
                    )}
                  </Description>
                </Row>
              </Row>
            </Flex>

            {divider()}

            <Flex flex={1.3} ml={10}>
              <Regular fontFamily="b">Scheduled at</Regular>
              <Row marginTop={5} alignItems="center">
                {icons.clock(colors.secondary, 12)}
                <Description style={{marginLeft: 5}} fontFamily="s">
                  {firstPickup
                    ? dayjs(firstPickup?.date).format('MMM DD,') +
                      ' ' +
                      firstPickup?.time
                    : 'N/A'}
                </Description>
              </Row>
            </Flex>
          </Row>
        </View>
        {/* {item?.payment_status == 'paid' &&
          item?.job_status == 'passenger_not_available' && (
            <Flex mt={15} style={__jobViewStyles.released_payout_container}>
              <Row
                alignItems="center"
                justifyContent="space-between"
                marginTop={-3.5}>
                <Flex flex={1}>
                  <Regular fontFamily="b">Company Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_job_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>

                <Flex flex={1}>
                  <Regular fontFamily="b">Driver Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_driver_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>
              </Row>
            </Flex>
          )} */}
      </View>
      {item?.payment_status == 'paid' &&
        item?.job_status == 'passenger_not_available' && (
          <Flex mt={15} style={__jobViewStyles.released_payout_container}>
            <Flex style={__jobViewStyles.released_payout_content}>
              <Row
                alignItems="center"
                justifyContent="space-between"
                marginTop={-3}>
                <Flex flex={1}>
                  <Regular fontFamily="b">Company Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_job_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>

                <Flex flex={1}>
                  <Regular fontFamily="b">Driver Released Fare</Regular>
                  <Row marginTop={5} alignItems="center">
                    <CircaleIconView
                      icon={() => {
                        return companySettings.currency == '$'
                          ? icons.usd(colors.primary, 10)
                          : icons.pound(colors.primary, 10);
                      }}
                      color={colors.secondary}
                      size={18}
                    />
                    <Flex ml={3}>
                      <Description fontFamily="s">
                        {item?.no_show_driver_fare}
                      </Description>
                    </Flex>
                  </Row>
                </Flex>
              </Row>
            </Flex>
          </Flex>
        )}
      {/* {item?.payment_status == 'pending' &&
        item?.job_status == 'passenger_not_available' &&
        paymentPendingView()} */}

      <View style={{marginTop: 5}}>
        {item?.job_routes.map((x, i) => (
          <Row alignItems="center" marginTop={5} key={i}>
            {icons.location(x?.purpose == 'pickup' ? '#428D4D' : '#D73131', 15)}
            <Flex ml={5}>
              <Description
                fontFamily="s"
                numberOfLines={1}
                style={{marginRight: 10}}>
                {x?.location?.address}
              </Description>
            </Flex>
          </Row>
        ))}
      </View>

      {/* {item?.driver_info && driverView()} */}
      {item?.driver_info || item?.external_driver_info
        ? driverView()
        : selectDriverView()}
    </TouchableOpacity>
  );
};
export default JobView;
