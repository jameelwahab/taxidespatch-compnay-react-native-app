import React, {useEffect, useRef, useState} from 'react';
import {View, StatusBar, StyleSheet, Image} from 'react-native';
import {colors, defaultLocation} from '../../../utils';
import MapView, {Marker} from 'react-native-maps';
import isObject from '../../../functions/isObject';
import {useSelector} from 'react-redux';
import {selectUser} from '../../../redux/reducers/userSlice';
import MyHeader from '../../../components/MyHeader';
import RootView from '../../../components/RootView';
import {Flex} from '../../../UIComponents/FlexViews';


const DriverTracking = ({navigation, route}) => {
  const {jobId, location} = route.params;
  const [driverLocation, setDriverLocation] = useState(
    isObject(location) ? location : null,
  );
  const {socket} = useSelector(selectUser);
  const mapRef = useRef(null);

  const socketEvents = () => {
    console.log(socket,"socket")
    if (socket?.connected) {
      enableSocket?.();
    }
    socket.on('connect', () => {
      if (__DEV__) {
        console.log(
          `%c<----Socket-Connected---->\n`,
          'background:#AD7EF7; color: #FFF',
          socket,
        );
      }
      enableSocket?.();
    });

    socket.on('connect_error', () => {
      if (__DEV__) {
        console.log(
          `%c<----Socket-Error---->\n`,
          'background:#EF944D; color: #000',
          socket,
        );
      }
      socket.connect();
    });

    socket.on('disconnect', data => {
      if (__DEV__) {
        console.log('disconnected', data);
      }
      disableSocket?.();
    });
  };

  const enableSocket = () => {
    if (socket) {
      console.log('location_updated');
      socket.on('location_updated', data => {
        // console.log(data, '--> location_updated data socket', jobId);
        console.log(data?.job_id, jobId);
        if (data?.job_id == jobId) {
          console.log(data?.location, setDriverLocation,'here');
          setDriverLocation(data?.location);
          console.log(mapRef.current,"mapRef.current")
          mapRef.current?.animateToRegion({
            latitude: data?.location?.lat,
            longitude: data?.location?.lng,
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          });
          callback?.(data?.location, jobId);
        }
      });
    }
  };
  const disableSocket = () => {
    if (socket) {
      socket.off('location_updated');
    }
  };

  useEffect(() => {
    console.log(jobId);
    socketEvents();
  }, []);

  return (
    <RootView paddingHorizontal={0}>
      <Flex ph={10}>
        <MyHeader title="Driver Tracking" />
      </Flex>
      <Flex flex={1}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={
            isObject(driverLocation)
              ? {
                  latitude: driverLocation?.lat,
                  longitude: driverLocation?.lng,
                  latitudeDelta: 0.01,
                  longitudeDelta: 0.01,
                }
              : defaultLocation
          }>
          {console.log(isObject(driverLocation), 'isObject(driverLocation)')}
          {isObject(driverLocation) && (
            <Marker
              coordinate={{
                latitude: driverLocation?.lat,
                longitude: driverLocation?.lng,
              }}
 anchor={{ x: 0.5, y: 1 }}
               image={require('../../../assets/icons/carpin.png')}
             />
              // {/* <Image
              //   source={require('../../../assets/icons/carpin.png')}
              //   style={{
              //     width: 40,
              //     height: 40,
              //     resizeMode: 'contain',
              //     transform:[{rotate: '5deg'}]
              //   }}
              //   resizeMode="contain"
              // />
              // </Marker> */}
          )}
        </MapView>
      </Flex>
    </RootView>
  );
};

export default DriverTracking;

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
