import {
  View,
  ScrollView,
  useWindowDimensions,
  FlatList,
  Pressable,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useRef, useState} from 'react';
import RootView from '../../../components/RootView';
import MyHeader from '../../../components/MyHeader';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import MyInputs from '../../../components/MyInputs';
import {MyButton} from '../../../components/Buttons';
import {colors, icons} from '../../../utils';
import {Description, Regular, Title} from '../../../components/Typography';
import {__styles} from './__styles';
import routes from '../../../navigations/routes';
import MyModalList from '../../../components/MyModalList';
import OptionModal from '../../../components/OptionModal';
import CircleIconView from '../../../components/CircleIconView';

const JobAdd = ({navigation}) => {
  const ref_swiper = useRef();
  const ref_options = useRef();
  const width = useWindowDimensions().width;
  const [locationList, setLocationList] = useState(taskslist);
  const [payMeth, setPayMeth] = useState('');
  const ref_car_selection = useRef(null);
  const [carType, setCarType] = useState('');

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

  const onSelect = item => {
    const {value} = item;
    ref_options?.current?.closeModal();
    setTimeout(() => {
      if (value == 'edit') {
        navigation.navigate(routes?.addLocation);
      } else if (value == 'delete') {
        Alert.alert('Delete', 'Are you sure you want to delet this job', [
          {text: 'Yes'},
          {text: 'No'},
        ]);
      }
    }, 400);
  };

  const informationView = () => {
    return (
      <View style={{width, paddingHorizontal: 10}}>
        <MyInputs label="Refernce Name" placeholder="John..." />

        <MyInputs
          label="Detail"
          placeholder="Any instruction or detail about job"
        />

        <MyInputs
          label="Car Type"
          value={carType}
          placeholder="Add your car type"
          rightIcon={() => icons.down2(colors.primary, 17)}
          onPress={() => ref_car_selection.current.openModal()}
        />

        <Row>
          <Flex flex={1}>
            <MyInputs
              label="Job's Fare"
              isNumber={true}
              placeholder="200..."
              rightIcon={() => icons?.pound(colors.primary, 15)}
            />
          </Flex>
          <Flex flex={1} ml={10}>
            <MyInputs
              label="Driver's Fare"
              isNumber={true}
              placeholder="200..."
              rightIcon={() => icons?.pound(colors.primary, 15)}
            />
          </Flex>
        </Row>

        <View style={{marginTop: 10}}>
          <Regular fontFamily="B">Payment option</Regular>

          <Row alignItems="center">
            <Flex flex={1}>
              <Pressable
                hitSlop={{left: 10, right: 10, top: 10, bottom: 10}}
                onPress={() => setPayMeth('cash')}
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
                        payMeth == 'cash'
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
                onPress={() => setPayMeth('bank')}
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
                        payMeth == 'bank'
                          ? colors.primary
                          : colors.border + '70',
                      borderRadius: 50,
                    }}
                  />
                  <Regular fontSize={15} style={{marginLeft: 5}}>
                    Bank
                  </Regular>
                </Row>
              </Pressable>
            </Flex>
          </Row>
        </View>

        <Flex mt={10}>
          <Regular fontFamily="B" style={{marginTop: 5}}>
            {'Job Routes'}
          </Regular>
        </Flex>
      </View>
    );
  };

  const footerView = () => {
    return (
      <View style={{paddingHorizontal: 10}}>
        <MyButton
          handlePress={() => navigation.navigate(routes?.addLocation)}
          title="Add Route"
        />
        {/* <Pressable
          onPress={() => navigation.navigate(routes?.addLocation)}
          style={__styles.addView}>
          {icons.plus(colors.primary)}
          <Title color={colors.primary} >{"Add Route"}</Title>
        </Pressable> */}
      </View>
    );
  };

  const __renderLocation = () => {
    return <View style={__styles.locationRootView}></View>;
  };
  const LoctionView = () => {
    return (
      <View style={{width, flex: 1}}>
        <FlatList data={locationList} renderItem={__renderLocation} />
      </View>
    );
  };

  const routeView = (item, index,) => {
	return (
		<View style={{ width: 20, marginRight: 5, alignItems: "center" }} >
			<View style={{ borderLeftWidth: 1, borderLeftColor: (index == 0) ? colors.lightBG : colors.icons, flex: 1 }} />
			<View style={{ width: 20, height: 20, backgroundColor: item?.type == "pickup" ? "#428D4D" : "#D73131", borderRadius: 20 / 2, alignItems: "center", justifyContent: "center", }}>
				<Regular fontSize={13}
					color={colors.white}
					fontFamily='B' >
					{alphabets[index]}
				</Regular>
			</View>
			<View style={{ borderLeftWidth: 1, borderLeftColor: (index == (taskslist.length - 1)) ? colors.white : colors.icons, flex: 1 }} />
		</View>
	)
}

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
                      {item?.type}
                    </Title>
                  </Flex>

                  {item.type != 'drop' && (
                    <Regular color={colors.secondary} fontFamily="B">
                      {item?.date + ','}
                    </Regular>
                  )}
                  <Flex ml={5}>
                    <Regular color={colors.secondary} fontFamily="B">
                      {item?.time}
                    </Regular>
                  </Flex>

                  <TouchableOpacity
                    onPress={() => ref_options?.current?.openModal(optionList)}
                    hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}
                    style={{
                      height: 20,
                      width: 20,
                      borderRadius: 220 / 2,
                      backgroundColor: colors.placeholder,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginLeft: 5,
                    }}>
                    {icons.threeDots(colors.black, 12)}
                  </TouchableOpacity>
                </Row>

                <Flex mt={2}>
                  <Row>
                    <View style={{marginTop: 2}}>
                      {icons.location(
                        item.type != 'drop'
                          ? colors.pickerPointer
                          : colors.dropPointer,
                        14,
                      )}
                    </View>
                    <Regular fontSize={14} style={{marginLeft: 2}}>
                      {item?.address}
                    </Regular>
                  </Row>
                </Flex>

                <View style={{marginTop: 3}}>
                  <Row>
                    <Flex flex={1}>
                      {item?.phone && (
                        <Flex mt={2}>
                          <Row style={{marginRight: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.phoneFilled(colors.primary, 10)}
                              color={colors.primary}
                              size={18}
                            />
                            <Flex ml={3}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.phone}
                              </Regular>
                            </Flex>
                          </Row>
                        </Flex>
                      )}
                    </Flex>

                    {item.type != 'drop' && (
                      <>
                        {item?.person && (
                          <Row alignItems="center">
                            <CircleIconView
                              icon={() => icons.person(colors.secondary, 10)}
                              color={colors.secondary}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.person}
                              </Regular>
                            </Flex>
                          </Row>
                        )}

                        {item?.bags && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.luggage(colors.dropPointer, 10)}
                              color={colors.dropPointer}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {item?.bags}
                              </Regular>
                            </Flex>
                          </Row>
                        )}

                        {item?.handBag && (
                          <Row style={{marginLeft: 10}} alignItems="center">
                            <CircleIconView
                              icon={() => icons.handBag(colors.dropPointer, 10)}
                              color={colors.dropPointer}
                              size={18}
                            />
                            <Flex ml={2}>
                              <Regular fontFamily="M" color={colors.primary}>
                                {1}
                              </Regular>
                            </Flex>
                          </Row>
                        )}
                      </>
                    )}
                  </Row>
                </View>

                {item?.note && (
                  <View style={{marginTop: 3}}>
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
        {/* <Flex flex={1}>
					<Pressable
						style={[__styles.taskView, { padding: 10, backgroundColor: colors.lightBG }]} >

						<Row>
							<Flex flex={3} style={__styles.rightBox} >
								<Row alignItems="center">
									<Flex flex={1}>
										<Title fontFamily='B' style={{ textTransform: "capitalize" }} >{item?.type}</Title>
									</Flex>

									{item.type != "drop" &&
										<Regular color={colors.secondary} fontFamily='B'>{item?.date + ","}</Regular>
									}
									<Flex ml={5}>
										<Regular color={colors.secondary} fontFamily='B'>{item?.time}</Regular>
									</Flex>

									<TouchableOpacity
										onPress={() => ref_options?.current?.openModal(optionList)}
										hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
										style={{ height: 20, width: 20, borderRadius: 220 / 2, backgroundColor: colors.placeholder, alignItems: "center", justifyContent: "center", marginLeft: 5 }} >
										{icons.threeDots(colors.black, 12)}
									</TouchableOpacity>
								</Row>

								<Flex mt={5}>
									<Row>
										<View style={{ marginTop: 3 }}>
											{icons.location(item.type != "drop" ? colors.pickerPointer : colors.dropPointer, 14)}
										</View>
										<Regular fontSize={15} fontFamily='S' style={{ marginLeft: 2 }}>{item?.address}</Regular>
									</Row>
								</Flex>




								<View style={{ marginTop: 5 }}>


									<Row>


										<Flex flex={1}>
											{item?.phone &&
												<Flex mt={2}>
													<Row style={{ marginRight: 10 }} alignItems="center">
														{icons.phoneFilled(colors.primary, 12)}
														<Flex ml={3}>
															<Regular fontFamily='M' color={colors.primary}>{item?.phone}</Regular>
														</Flex>
													</Row>
												</Flex>
											}
										</Flex>

										{item.type != "drop" && <>

											{item?.person &&
												<Row alignItems="center">
													{icons.person(colors.primary, 12)}
													<Flex ml={2}>
														<Regular fontFamily='M' color={colors.primary}>{item?.person}</Regular>
													</Flex>
												</Row>}

											{item?.child &&
												<Row style={{ marginLeft: 10 }} alignItems="center">
													{icons.child(colors.primary, 12)}
													<Flex ml={2}>
														<Regular fontFamily='M' color={colors.primary}>{1}</Regular>
													</Flex>
												</Row>}

											{item?.bags &&
												<Row style={{ marginLeft: 10 }} alignItems="center">
													{icons.luggage(colors.primary, 12)}
													<Flex ml={2}>
														<Regular fontFamily='M' color={colors.primary}>{item?.bags}</Regular>
													</Flex>
												</Row>
											}

											{item?.handBag &&
												<Row style={{ marginLeft: 10 }} alignItems="center">
													{icons.handBag(colors.primary, 12)}
													<Flex ml={2}>
														<Regular fontFamily='M' color={colors.primary}>{1}</Regular>
													</Flex>
												</Row>}
										</>}
									</Row>
								</View>

								{item?.note &&
									<View style={{ marginTop: 3 }}>
										<Regular><Regular fontFamily='B' color={colors.primary}>Note: </Regular>{item?.note}</Regular>
									</View>}
							</Flex>
						</Row>
					</Pressable>
				</Flex> */}
      </Row>
    );
  };

  const seprator = (...extra) => {
    console.log(extra, 'extra');
    return (
      <View>
        <Row marginTop={10} justifyContent="center">
          {icons.down(colors.icon)}
        </Row>
      </View>
    );
  };

  const rightView = () => {
    return (
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: colors.secondary,
          borderRadius: 5,
          paddingHorizontal: 15,
          paddingVertical: 5,
        }}>
        <Regular fontFamily="B" color={colors.white}>
          SAVE
        </Regular>
      </TouchableOpacity>
    );
  };
  return (
    <RootView paddingHorizontal={0}>
      <Flex flex={1}>
        <View style={{paddingHorizontal: 10}}>
          <MyHeader title="Add Job" rightView={rightView} />
        </View>
        <Flex flex={1}>
          <FlatList
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom: 30}}
            data={locationList}
            keyExtractor={item => item.address}
            renderItem={__renderItem}
            ListHeaderComponent={informationView()}
            ListFooterComponent={footerView()}
          />
        </Flex>
      </Flex>

      <MyModalList
        list={['7-seater', 'Saloon', 'Executive']}
        title="Please select the car type"
        ref={ref_car_selection}
        onSelected={data => setCarType(data)}
      />

      <OptionModal onSelect={onSelect} ref={ref_options} />
    </RootView>
  );
};

export default JobAdd;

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

const taskslist = [
  {
    type: 'pickup',
    person: 2,
    child: 1,
    address: 'Saeed Center 1st Floor office no 2, Sahiwal, 57000, Pakistan',
    date: 'May 29',
    time: '09:30 PM',
    phone: '+44 20 7123 4567',
    bags: 1,
    handBag: 1,
  },
  {
    type: 'pickup',
    person: 1,
    child: 0,
    address: 'Scheme 2 Farid Town, Sahiwal, Pakistan',
    date: 'May 29',
    time: '10:00 PM',
    bags: 3,
    handBag: 0,
    note: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
  },
  {
    type: 'drop',
    person: 2,
    address: 'M3MQ+PFR, Naiki Midhali Road, Sahiwal, Pakistan',
    date: 'May 30',
    time: '12:00 PM',
  },
];
