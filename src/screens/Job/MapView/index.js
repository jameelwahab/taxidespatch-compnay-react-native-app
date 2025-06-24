import React, {useRef, useState} from 'react';

import {
  View,
  Text,
  ImageBackground,
  SafeAreaView,
  StatusBar,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import MyBottomTabs from '../../../navigations/MyBottomTabs';
import {IconButton, MyButton} from '../../../components/Buttons';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {colors, fonts, icons} from '../../../utils';
import MyInputs from '../../../components/MyInputs';
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView';
import RootView from '../../../components/RootView';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MapView, {Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import getCurrentLocation from '../../../functions/getCurrentLocation';
import { GET_ADDRESS_DETAILS_FROM_LAT_LNG, GET_AUTOCOMPLETE_PLACES } from '../../../DAL';

const MapViewScreen = ({navigation}) => {
  const mapRef = useRef(null);
  const {top, left, right, bottom} = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [region, setRegion] = useState({
    latitude: 51.509865, // London's latitude
    longitude: -0.118092, // London's longitude
    latitudeDelta: 0.1, // Zoom level — adjust as needed
    longitudeDelta: 0.1,
  });

  const onMapPress = event => {
    console.log(event.nativeEvent, 'event');
    mapRef.current?.animateToRegion(
      {
        latitude: event.nativeEvent.coordinate.latitude,
        longitude: event.nativeEvent.coordinate.longitude,
        latitudeDelta: region?.latitudeDelta,
        longitudeDelta: region?.longitudeDelta,
      },
      1000,
    );
  };

  const onRegionChangeComplete =async newRegion => {
    console.log(newRegion, 'newRegion');
    setRegion(newRegion);
    const res = await GET_ADDRESS_DETAILS_FROM_LAT_LNG({lat: newRegion.latitude, lng: newRegion.longitude});
    console.log(res, 'res');
  };

  const moveToCurrentLocation = async () => {
    const location = await getCurrentLocation();
    if (location) {
      mapRef.current?.animateToRegion(
        {
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.005,
          longitudeDelta: 0.005,
        },
        1000,
      );
    }
  };

  const onSubmitEditing = async () => {
    const location = await GET_AUTOCOMPLETE_PLACES({searchText: searchText});
   console.log(location, 'location');
  };

    return (
    <View style={{flex: 1}}>
      <StatusBar
        translucent
        backgroundColor={'#FFFFFF00'}
        barStyle={'dark-content'}
      />
      <MapView
        onPoiClick={onMapPress}
        ref={mapRef}
        style={StyleSheet.absoluteFillObject}
        initialRegion={region}
        onPress={onMapPress}
        onRegionChangeComplete={onRegionChangeComplete}
      />

      <View style={styles.headerContainer}>
        <Row marginTop={top + 10} paddingHorizontal={10}>
          <IconButton
            style={{
              height: 40,
              width: 40,
              borderRadius: 40 / 2,
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 1,
              },
              shadowOpacity: 0.2,
              shadowRadius: 1.41,
              elevation: 2,
            }}
            icon={() => icons.back()}
            handlePress={() => navigation.goBack()}
          />
          <Flex flex={1} ml={10}>
            <TextInput
              style={{
                backgroundColor: colors.white,
                borderRadius: 20,
                height: 40,
                shadowColor: '#000',
                shadowOffset: {
                  width: 0,
                  height: 1,
                },
                shadowOpacity: 0.2,
                shadowRadius: 1.41,
                elevation: 2,
                paddingHorizontal: 10,
                fontFamily: fonts.medium,
              }}
              placeholder="Search..."
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect={false}
              autoFocus={false}
              value={searchText}
              returnKeyType="search"
              onChangeText={setSearchText}
              onSubmitEditing={onSubmitEditing}
            />
          </Flex>
        </Row>
      </View>

      <View style={styles.markerFixed}>
        {icons.pin(colors.dropPointer,40)}
        {/* <Text style={{fontSize: 30}}>📍</Text> */}
      </View>
      <TouchableOpacity
        style={styles.currentLocationView}
        onPress={moveToCurrentLocation}>
        {icons.currentLocation()}
      </TouchableOpacity>

      <MyButton
        title="Confirm Location"
        style={{
          marginHorizontal: 10,
          marginTop: 'auto',
          marginBottom: bottom + 10,
        }}
      />
    </View>
  );
};

export default MapViewScreen;

const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
  },
  markerFixed: {
    position: 'absolute',
    top: '48%',
    left: '50%',
    marginLeft: -15,
    marginTop: -30,

  },

  currentLocationView: {
    position: 'absolute',
    bottom: 70,
    right: 20,
    marginTop: 'auto',
    height: 50,
    width: 50,
    borderRadius: 50 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    padding: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
    // zIndex: 1000,
  },
  coordBox: {
    position: 'absolute',
    bottom: 30,
    left: 10,
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    elevation: 2,
  },
});
