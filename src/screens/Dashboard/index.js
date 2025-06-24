import {
  Pressable,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native';
import RootView from '../../components/RootView';
import {colors, icons} from '../../utils';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {
  Description,
  Heading,
  Regular,
  Title,
} from '../../components/Typography';
import MyHeader from '../../components/MyHeader';
import {FlatList} from 'react-native-gesture-handler';
import {useState, useEffect, useCallback} from 'react';
import routes from '../../navigations/routes';
import Divider from '../../UIComponents/Divider';
import JobView from '../../MajorComponents/JobView';
import {DASHBOARD} from '../../DAL';
import MyLoader from '../../components/MyLoader';
import {isObject} from 'formik';
import EmptyView from '../../components/EmptyView';
import MyRefreshControl from '../../components/MyRefreshControl';
import {useFocusEffect} from '@react-navigation/native';
import CircleIconView from '../../components/CircleIconView';
import {setSettings} from '../../redux/reducers/settingSlice';
import {useDispatch} from 'react-redux';
import {setUser} from '../../redux/reducers/userSlice';
import {storage} from '../../functions/mmkv';

const Dashboard = ({navigation}) => {
  const [jobtab, setJobTab] = useState(0);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const dispatch = useDispatch();

  const getDashboardData = async () => {
    let res = await DASHBOARD({navigation});
    if (res.code == 200) {
      setData(res?.dashboard);
      storage.set('user', JSON.stringify(res?.dashboard?.company));
      dispatch(setUser(res?.dashboard?.company));
      dispatch(
        setSettings({
          privacyURL: res?.dashboard?.privacy_policy,
          termsURL: res?.dashboard?.privacy_policy,
        }),
      );
    }
    setLoading(false);
    setRefreshing(false);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    getDashboardData();
  };

  useFocusEffect(
    useCallback(() => {
      getDashboardData();
    }, []),
  );

  useEffect(() => {
    setLoading(true);
    getDashboardData();
  }, []);

  const statsView = () => {
    const jobs = [
      {
        title: 'Live Jobs',
        icon: icons.job,
        valueKey: 'live_jobs_count',
      },
      {
        title: 'Completed Jobs',
        icon: icons.checkfill,
        valueKey: 'completed_jobs_count',
      },
    ];

    return (
      <View style={{paddingBottom: 10}}>
        <View style={{marginTop: 10}}>
          <Row alignItems="center" justifyContent="space-between">
            {jobs.map((el, index) => (
              <View
                key={index}
                style={{
                  flex: 1,
                  backgroundColor: colors.white,
                  marginRight: index != 0 ? 5 : 0,
                  marginLeft: index != 0 ? 5 : 0,
                  borderRadius: 10,
                  padding: 10,
                }}>
                <Title color={colors.primary}>{el.title}</Title>
                <Row alignItems="center" style={{}}>
                  {/* <Heading fontSize={30} color={colors.icons}>£</Heading> */}
                  <CircleIconView
                    icon={() => icons.job(colors.primary, 15)}
                    color={colors.secondary}
                    size={30}
                  />
                  {/* {icons.pound(colors.black, 25)} */}
                  <Heading
                    style={{marginLeft: 10}}
                    fontSize={30}
                    color={colors.black}>
                    {data[el?.valueKey]}
                  </Heading>
                </Row>
                {/* 
                <View
                  style={{
                    backgroundColor: colors.white,
                    alignItems: 'flex-end',
                    marginTop: 5,
                  }}>
                  <Description color={colors.secondary}>
                    Since last month
                  </Description>
                </View> */}
              </View>
              // <View
              //   key={index}
              //   style={[
              //     {
              //       backgroundColor:
              //         index == 0
              //           ? '#A3D3CD'
              //           : index == 1
              //           ? '#DCEFAF'
              //           : '#E4B4B5',
              //       flex: 1,
              //       paddingVertical: 10,
              //       paddingHorizontal: 10,
              //       borderRadius: 10,
              //       marginLeft: index != 0 ? 10 : 0,
              //     },
              //     __styles.some_shadow,
              //   ]}>
              //   <Row
              //     justifyContent="flex-end"
              //     alignItems="flex-end"
              //     style={{flex: 1}}>
              //     {el.icon(
              //       index == 2
              //         ? '#b8474f'
              //         : index == 1
              //         ? '#b6db57'
              //         : index == 0
              //         ? '#65b3ab'
              //         : undefined,
              //     )}
              //   </Row>
              //   <View style={{marginTop: 0}}>
              //     {console.log(el, 'cjecl')}
              //     {console.log(data, 'data')}
              //     <Heading align="right" fontSize={35} color={colors.black}>
              //       {index == 2 ? '£' : ''}
              //       {data[el?.valueKey]}
              //     </Heading>
              //     <Regular fontFamily="b" fontSize={11}>
              //       {el.title}
              //     </Regular>
              //   </View>
              // </View>
            ))}
          </Row>
        </View>
      </View>
    );
  };

  const tabView = (list, selected, setSelected) => {
    if (list.length == 0) return null;
    return (
      <View
        style={{
          backgroundColor: colors.white,
          padding: 2,
          borderRadius: 10,
          borderWidth: 1,
          borderColor: colors.primary + '22',
        }}>
        <Row alignItems="center" justifyContent="center">
          {list.map((el, index) => (
            <TouchableOpacity
              onPress={() => setSelected(index)}
              key={index}
              style={{
                flex: 1,
                alignItems: 'center',
                backgroundColor: index == selected ? colors.primary : undefined,
                paddingVertical: 7,
                borderRadius: 10,
              }}>
              <Regular
                fontSize={14}
                fontFamily="b"
                color={index == selected ? colors.white : undefined}>
                {el}
              </Regular>
            </TouchableOpacity>
          ))}
        </Row>
      </View>
    );
  };

  const listHeaderComponent = () => {
    return (
      <View>
        {statsView()}
        <Heading color={colors.black} style={{marginBottom: 5}}>
          {'Jobs'}
        </Heading>
        {tabView(['Live Jobs', 'Pending'], jobtab, val => setJobTab(val))}
        <View style={{marginBottom: 5}} />
      </View>
    );
  };

  const jobsListing = () => {
    return (
      <View style={{}}>
        <FlatList
          refreshControl={
            <MyRefreshControl onRefresh={onRefresh} refreshing={refreshing} />
          }
          ListHeaderComponent={listHeaderComponent()}
          showsVerticalScrollIndicator={false}
          data={data ? (jobtab == 0 ? data.live_jobs : data.pending_jobs) : []}
          KeyExtractor={item => item._id}
          ListEmptyComponent={!loading && <EmptyView />}
          renderItem={({item, index}) => (
            <JobView item={item} index={index} type="dashboard" />
          )}
        />
      </View>
    );
  };

  return (
    <RootView isInBottomTab paddingHorizontal={0}>
      <MyHeader title="Dashboard" hideBackButton />

      <Flex flex={1} ph={10}>
        {isObject(data) ? jobsListing() : !loading && <EmptyView />}
        <MyLoader enable={loading} />
      </Flex>
    </RootView>
  );
};

const __styles = StyleSheet.create({
  profile_container: {
    backgroundColor: colors.primaryLight,
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    marginTop: 10,
  },

  taskView: {
    backgroundColor: colors.lightBG,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.primary + '22',
    borderRadius: 10,
    marginBottom: 10,
    marginTop: 5,
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: 'flex-start',
    borderRadius: 30,
    marginLeft: 15,
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary
  },
  some_shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
  },
});

const referene = [
  {
    referene: 'Liam Carter',
    date: 'May 29',
    status: 'pending',
    time: '09:30 PM',
    phone: '+44 12 2324 6723',
    locationsArr: [
      {
        type: 'pickup',
        address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
      },
      {type: 'pickup', address: 'Scheme 2 Farid Town, Sahiwal, Pakistan'},
      {
        type: 'drop',
        address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
      },
    ],
    person: 2,
    locations: 2,
    bag: 1,
    price: 80,
  },
  {
    referene: 'Rosario Warren',
    date: 'Jul 05',
    time: '01:30 PM',
    phone: '+44 10 0294 2048',
    locationsArr: [
      {
        type: 'pickup',
        address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
      },
      {
        type: 'drop',
        address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
      },
    ],
    person: 1,
    status: 'assigned',
    locations: 5,
    bag: 1,
    price: 150,
    driver: {
      id: 3,
      name: 'Michael Johnson',
      profile:
        'https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
      car: 'Ford Mustang',
      carType: '7 Seater',
      number: '+44 7500 112233',
      earned: 20,
      date: 'May 29, 09:30PM',
      jobs: 1,
      stutus: 'On Job',
      stutusColor: '#A8D14B',
    },
  },

  {
    referene: 'Shelly Hernandez',
    date: 'Apr 30',
    time: '11:30 AM',
    phone: '+44 23 2238 1039',
    status: 'live',
    locationsArr: [
      {
        type: 'pickup',
        address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
      },
      {
        type: 'drop',
        address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
      },
    ],
    driver: {
      id: 4,
      name: 'David Goggin',
      profile:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s',
      car: 'Chevrolet Silverado',
      number: '+44 7500 445566',
      carType: '7 Seater',
      earned: 250,
      date: 'May 29, 09:30PM',
      jobs: 10,
      stutus: 'Finished',
      stutusColor: '#3B864B',
    },
    person: 5,
    locations: 2,
    bag: 2,
    price: 250,
    estimated: 120,
  },

  {
    referene: 'Rigoberto Ortega',
    date: 'Jun 31',
    time: '11:30 AM',
    phone: '+44 23 2238 1039',
    status: 'completed',
    locationsArr: [
      {
        type: 'pickup',
        address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
      },
      {
        type: 'drop',
        address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
      },
    ],
    driver: {
      id: 5,
      name: 'David Brown',
      profile:
        'https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
      car: 'BMW 3 Series',
      number: '+44 7600 778899',
      carType: 'Saloon',
      earned: 300,
      date: 'May 29, 09:30PM',
      jobs: 2,
      stutus: 'Pending',
      stutusColor: '#EBBD46',
    },
    person: 5,
    locations: 2,
    bag: 2,
    price: 250,
    estimated: 120,
  },

  {
    referene: 'Gerard Fischer',
    date: 'Sep 31',
    time: '01:30 AM',
    phone: '+44 23 2238 1039',
    status: 'cancelled',
    locationsArr: [
      {
        type: 'pickup',
        address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
      },
      {
        type: 'drop',
        address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
      },
    ],

    person: 5,
    locations: 2,
    bag: 2,
    price: 250,
    estimated: 120,
  },
];

let statusColors = {
  cancelled: {
    bg: '#DE4841',
    text: '#FFFFFF',
  },
  pending: {
    bg: '#EBBD46',
    text: '#000000',
  },
  live: {
    // bg: "#EBBD46",
    bg: '#A8D14B',
    text: '#000000',
  },
  completed: {
    bg: '#3B864B',
    text: '#FFFFFF',
  },
  assigned: {
    bg: '#428EDA',
    text: '#FFFFFF',
  },
};

const list = [
  {
    name: 'John Smith',
    profile:
      'https://img.freepik.com/free-photo/smart-looking-teacher_53876-23045.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Toyota Corolla',
    number: '+44 7400 123456',
    earned: 80,
    date: 'May 29, 09:30PM',
    jobs: 5,
    onJob: false,
  },
  {
    name: 'Jane Doe',
    profile:
      'https://img.freepik.com/free-photo/close-up-portrait-young-bearded-man-white-shirt-jacket-posing-camera-with-broad-smile-isolated-gray_171337-629.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Honda Civic',
    number: '+44 7400 654321',
    earned: 150,
    date: 'May 29, 09:30PM',
    jobs: 2,
    onJob: true,
  },
  {
    name: 'Michael Johnson',
    profile:
      'https://img.freepik.com/free-photo/front-view-business-male-with-laptop_23-2148479543.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Ford Mustang',
    number: '+44 7500 112233',
    earned: 20,
    date: 'May 29, 09:30PM',
    jobs: 1,
    onJob: false,
  },
  {
    name: 'David Goggin',
    profile:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGHWlh8ku0QRuIe5x3lhBknlQg4six1_9W_A&s',
    car: 'Chevrolet Silverado',
    number: '+44 7500 445566',
    earned: 250,
    date: 'May 29, 09:30PM',
    jobs: 10,
    onJob: true,
  },
  {
    name: 'David Brown',
    profile:
      'https://img.freepik.com/free-photo/business-man-by-skyscraper_1303-13655.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'BMW 3 Series',
    number: '+44 7600 778899',
    earned: 300,
    date: 'May 29, 09:30PM',
    jobs: 2,

    onJob: false,
  },
  {
    name: 'Sarah Wilson',
    profile:
      'https://img.freepik.com/free-photo/young-asian-woman-sitting-office-chair-desk-with-laptop-posing-with-clasped-hands_1098-17571.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Mercedes-Benz C-Class',
    number: '+44 7700 998877',
    earned: 50,
    date: 'May 29, 09:30PM',
    jobs: 6,
    onJob: true,
  },
  {
    name: 'Chris Lee',
    profile:
      'https://img.freepik.com/free-photo/high-angle-business-man-with-glasses_23-2148446242.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Audi A4',
    number: '+44 7700 556677',
    earned: 120,
    date: 'May 29, 09:30PM',
    jobs: 9,
    onJob: false,
  },
  {
    name: 'Ashley Martin',
    profile:
      'https://img.freepik.com/free-photo/close-up-woman-wearing-glasses_23-2148815602.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Tesla Model 3',
    number: '+44 7800 334455',
    earned: 50,
    date: 'May 29, 09:30PM',
    jobs: 7,
    onJob: true,
  },
  {
    name: 'Daniel Anderson',
    profile:
      'https://img.freepik.com/free-photo/handsome-happy-bearded-man_74855-2827.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Hyundai Elantra',
    number: '+44 7800 667788',
    earned: 80,
    date: 'May 29, 09:30PM',
    jobs: 1,
    onJob: false,
  },
  {
    name: 'Olivia Thomas',
    profile:
      'https://img.freepik.com/free-photo/brunette-businesswoman-showing-her-tablet_23-2148142790.jpg?uid=R199324511&ga=GA1.1.1320713312.1746686271&semt=ais_items_boosted&w=740',
    car: 'Subaru Outback',
    number: '+44 7900 990011',
    earned: 300,
    date: 'May 29, 09:30PM',
    jobs: 6,
    onJob: true,
  },
];

export default Dashboard;
