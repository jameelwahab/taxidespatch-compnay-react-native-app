import {View, Text, TouchableOpacity} from 'react-native';
import React from 'react';
import {useNavigation, useRoute} from '@react-navigation/native';
import {bucketUrl, colors, icons, statusColors} from '../utils';
import {Row, Flex} from '../UIComponents/FlexViews';
import CircaleIconView from '../components/CircleIconView';
import {Regular, Title, Description} from '../components/Typography';
import clipName from '../functions/clipName';
import routes from '../navigations/routes';
import dayjs from 'dayjs';
import MyImage from '../components/MyImage';
import UserImage from '../components/UserImage';

const JobView = ({item, index, type, callback}) => {
  const navigation = useNavigation();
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

  const driverView = () => {
    return (
      <View style={{
        backgroundColor: colors.primaryLight,
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.primary + '22',
        marginTop: 10,
      }}>
        <Row alignItems="center">
          <UserImage
            image={item?.driver_info?.image}
            name={item?.driver_info?.first_name }
            size={30}
            borderWidth={0}
            borderColor={colors.primary}
          />

          <Flex flex={1} ml={10}>
            <View>
              <Regular color={colors.primary}>{item?.driver_info?.first_name + ' ' + item?.driver_info?.last_name }</Regular>
              <Row alignItems="center">
                <Regular fontFamily="S">{item?.vehicle_info?.make + " "  + item?.vehicle_info?.variant + " " + item?.vehicle_info?.model}</Regular>
                <Description>({item?.vehicle_category_info?.name})</Description>
              </Row>
            </View>
          </Flex>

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
        </Row>
      </View>
    );
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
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
      {type == 0 && (
        <Row justifyContent="center">
          <View
            style={{
              backgroundColor: statusColors[item?.job_status]?.bg,
              width: 100,
              height: 20,
              alignItems: 'center',
              borderBottomEndRadius: 5,
              borderBottomLeftRadius: 5,
            }}>
            <Regular
              color={statusColors[item?.job_status]?.text}
              style={{textTransform: 'capitalize'}}>
              {item?.job_status}
            </Regular>
          </View>
        </Row>
      )}

      <Row marginTop={type == 0 ? 5 : 10} alignItems="center">
        {/* <View style={{ backgroundColor: colors.secondary, width: 30, height: 30, borderRadius: 50, alignItems: 'center', justifyContent: 'center' }}>
          <Description color={colors.white}>{clipName(item?.name)}</Description>
        </View> */}
        <View style={{marginLeft: 5}}>
          <Title style={{}}>{item?.name}</Title>
        </View>
      </Row>

      <View style={{marginTop: 10, paddingHorizontal: 5}}>
        <View style={{}}>
          <Row style={{}} alignItems="center" justifyContent="space-between">
            <Flex flex={1}>
              {/* <View style={{ backgroundColor: colors.lightBG, borderRadius: 10, padding: 5, }}> */}
              <Regular fontFamily="B">Price</Regular>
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
              <Regular fontFamily="b">Fare</Regular>
              <Row marginTop={5} alignItems="center">
                <CircaleIconView
                  icon={() => icons.pound(colors.primary, 10)}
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
                  icon={() => icons.pound(colors.primary, 10)}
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
                <Row style={{paddingRight: 15}}>
                  <CircaleIconView
                    icon={() => icons.handBag(colors.dropPointer, 8)}
                    color={colors.dropPointer}
                    size={15}
                  />
                  <Description style={{marginLeft: 5}}>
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
                  <Description style={{marginLeft: 5}}>
                    {item?.job_routes.reduce(
                      (total, item) => total + item?.number_of_handbags,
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
      </View>

      <View style={{marginTop: 15}}>
        {item?.job_routes.map((x, i) => (
          <Row alignItems="center" marginTop={5} key={i}>
            {icons.location(x?.purpose == 'pickup' ? '#428D4D' : '#D73131', 15)}
            <Flex ml={5}>
              <Description fontFamily="s" numberOfLines={1}>
                {x?.location?.address}
              </Description>
            </Flex>
          </Row>
        ))}
      </View>


      {item?.driver_info && driverView()}
    </TouchableOpacity>
  );
};
export default JobView;
