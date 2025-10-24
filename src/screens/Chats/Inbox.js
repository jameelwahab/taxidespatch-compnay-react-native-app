import {
  FlatList,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import RootView from '../../components/RootView';
import InboxHeader from './InboxHeader';
import {Flex, Row} from '../../UIComponents/FlexViews';
import {Description, Regular} from '../../components/Typography';
import {colors, icons} from '../../utils';
import MyInputs from '../../components/MyInputs';
import {KeyboardAvoidingView} from 'react-native-keyboard-controller';

import {getSoftMenuBarHeight} from 'react-native-extra-dimensions-android';
import MyChatImageView from '../../components/MyChatImageView';
import OptionModal from '../../components/OptionModal';
import ConfirmationModal from '../../components/ConfirmationModal';
import {chatOptionList, InboxchatOptionList} from '../../utils/constant';
// import Slider from '@react-native-community/slider';
import {Slider} from '@rneui/themed';
import ProgressBar from 'react-native-progress/Bar';
import dayjs from 'dayjs';
import ImageSelector from '../../components/ImageSelector';
import ImageZoomer from '../../components/ImageZoomer';
import Sound, {
  AudioEncoderAndroidType,
  AudioSourceAndroidType,
  AVEncoderAudioQualityIOSType,
  RecordBackType,
  PlayBackType,
} from 'react-native-nitro-sound';
import {requestMicroPhonePermission} from '../../functions/microphonePermission';
import SelectedImagesView from '../../components/SelectedImagesView';
import isArray from '../../functions/isArray';
import TrackPlayer, {
  Event,
  State,
  useProgress,
  useTrackPlayerEvents,
} from '@vmsilva/react-native-track-player';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {setupAudio} from '../../components/setupAudioPlayer';
import useBackHandler from '../../hooks/useBackHandler';
const MAX_DURATION = 300;
const Inbox = ({navigation}) => {
  const ref_options = useRef();
  const ref_confirm = useRef();
  const ref_seeking = useRef(false);
  const progress = useProgress();
  const sliderValueRef = useRef(0);
  const [text, setText] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [recording, setRecording] = useState(false);
  const [progressBar, setProgressBar] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [showCameraModal, setShowCameraModel] = useState(false);
  const [audioPath, setAudioPath] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedImages, setSelectedImages] = useState(null);
  const [imageZoomerVisible, setImageZoomerVisible] = useState(false);
  const [imageZoomerList, setImageZoomerList] = useState(null);
  const [isAudioId, setIsAudioId] = useState(undefined);
  const [recorderTime, setRecorderTime] = useState({
    recordTimeInMillis: 0,
    recordTime: '00:00',
  });
  const [loading, setLoading] = useState({
    overall: false,
    paginating: false,
    audio: false,
    message: false,
  });

  // console.log(progress);

  const [messageList, setMessageList] = useState([
    // {
    //   key: '37',
    //   from: 'driver',
    //   message: '',
    //   voice: 'voice',
    //   path: '',
    //   duration: '12',
    // },
    // {
    //   key: '36',
    //   from: 'manager',
    //   message: '',
    //   voice: 'voice',
    //   path: '',
    //   duration: '122',
    // },

    {key: '1', from: 'driver', message: 'Hello manager, I am online now.'},
    {key: '2', from: 'manager', message: 'Great, I have a new job for you.'},
    {key: '3', from: 'driver', message: 'Please share the details.'},
    {
      key: '4',
      from: 'manager',
      message: 'Pickup from Main Street, drop at City Mall.',
    },
    {key: '5', from: 'driver', message: 'How urgent is this job?'},
    {
      key: '6',
      from: 'manager',
      message: 'Very urgent, customer is already waiting.',
    },
    {key: '7', from: 'driver', message: 'Okay, I am on my way.'},
    {key: '8', from: 'manager', message: 'Please confirm once you reach.'},
    {key: '9', from: 'driver', message: 'Reached pickup location.'},
    {key: '10', from: 'manager', message: 'Good, inform me after drop.'},
    {key: '11', from: 'driver', message: 'Customer onboard now.'},
    {key: '12', from: 'manager', message: 'Perfect, safe driving!'},
    {key: '13', from: 'driver', message: 'Traffic is heavy today.'},
    {key: '14', from: 'manager', message: 'No worries, keep me updated.'},
    {key: '15', from: 'driver', message: 'Halfway to the drop location.'},
    {key: '16', from: 'manager', message: 'Okay, thanks for the update.'},
    {key: '17', from: 'driver', message: 'Almost reached destination.'},
    {
      key: '18',
      from: 'manager',
      message:
        'Good job, let me know once done.Do we have any upcoming jobs today?',
    },
    {key: '19', from: 'driver', message: 'Customer dropped safely.'},
    {key: '20', from: 'manager', message: 'Excellent work!'},
    {key: '21', from: 'driver', message: 'Shall I wait for the next job?'},
    {key: '22', from: 'manager', message: 'Yes, please stay online.'},
    {key: '23', from: 'driver', message: 'Do we have any upcoming jobs today?'},
    {key: '24', from: 'manager', message: 'Yes, one more after 6 PM.'},
    {key: '25', from: 'driver', message: 'Noted, I will be ready.'},
    {key: '26', from: 'manager', message: 'Keep your phone active for alerts.'},
    {key: '27', from: 'driver', message: 'Sure, battery is full.'},
    {key: '28', from: 'manager', message: 'That’s great to hear.'},
    {key: '29', from: 'driver', message: 'Thank you for assigning jobs.'},
    {key: '30', from: 'manager', message: 'We appreciate your hard work.'},
  ]);

  // const setupAudio = async () => {
  //   try {
  //     await TrackPlayer.setupPlayer();
  //     console.log('TrackPlayer is ready to use');
  //   } catch (error) {
  //     console.error('Error setting up TrackPlayer:', error);
  //   }
  // };

  const filterOption = () => {
    const valuesToFilter = ['delete'];
    const filtered = InboxchatOptionList.filter(item =>
      valuesToFilter.includes(item.value),
    );
    return filtered;
  };

  const footer = () => {
    return (
      <Flex
        ph={10}
        style={[
          styles.footer_container,
          {height: isArray(selectedImages) ? 150 : 70},
        ]}
        justifyContent="center">
        {isArray(selectedImages) && (
          <SelectedImagesView
            defaultImg={selectedImages}
            onImageSelected={res => setSelectedImages(res)}
          />
        )}
        <Row alignItems="center">
          <Flex flex={1}>
            {!recording && (
              <MyInputs
                placeholder="Type a message"
                leftIcon={icons.images}
                handleChange={text => setText(text)}
                onLeftIconPress={() => setShowCameraModel(true)}
                style={{marginTop: 0}}
              />
            )}
            {recording && (
              <Row alignItems="center" style={{gap: 10}}>
                <Description color={colors.messageDate}>
                  {recorderTime.recordTime}
                </Description>
                <ProgressBar width={210} progress={progressBar} />
                <Flex flex={1} alignItems="flex-end" style={{marginRight: 5}}>
                  <TouchableOpacity
                    style={styles.input_right_btn_wrappeer}
                    onPress={stopRecording}>
                    <Flex>{icons.cross(colors.white)}</Flex>
                  </TouchableOpacity>
                </Flex>
              </Row>
            )}
          </Flex>
          <Flex alignItems="flex-end">
            {!!text || recording || isArray(selectedImages) ? (
              <TouchableOpacity
                style={styles.input_right_btn_wrappeer}
                onPress={() => {
                  sendMessage();
                }}>
                <Flex ml={3}>{icons.sendMessage(colors.white)}</Flex>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.input_right_btn_wrappeer}
                onPress={() => startRecording()}>
                <Flex>{icons.microPhone(colors.white)}</Flex>
              </TouchableOpacity>
            )}
          </Flex>
        </Row>
      </Flex>
    );
  };

  const voiceView = item => {
    const isCurrent = isAudioId === item.key;
    return (
      <>
        <Flex
          ph={10}
          // style={[
          //   styles.voice_view_container,
          //   {
          //     backgroundColor:
          //       item.from == 'manager' ? colors.myMsg : colors.otherMsg,
          //   },
          // ]}
          style={[
            item.from == 'manager'
              ? styles.manager_message
              : styles.driver_message,
          ]}>
          <Row alignItems="center" style={{gap: 10}}>
            <TouchableOpacity
              onPress={() => handlePlay(item)}
              style={styles.play_pause_btn_Wrapper}>
              {isCurrent && isPlaying
                ? icons.pause(
                    item.from == 'manager' ? colors.otherMsg : colors.myMsg,
                    25,
                  )
                : icons.play(
                    item.from == 'manager' ? colors.otherMsg : colors.myMsg,
                    25,
                  )}
            </TouchableOpacity>
            <Flex>
              <Slider
                style={styles.slider_container}
                maximumValue={progress.duration}
                value={isCurrent ? progress.position : 0}
                onSlidingStart={async () => await TrackPlayer.pause()}
                onValueChange={async val => {
                  {
                    await TrackPlayer.seekTo(val);
                  }
                }}
                onSlidingComplete={() => {
                  isPlaying && TrackPlayer.play();
                }}
                minimumTrackTintColor={
                  item.from == 'manager' ? colors.otherMsg : colors.myMsg
                }
                maximumTrackTintColor={colors.separator}
                thumbTintColor={
                  item.from == 'manager' ? colors.otherMsg : colors.myMsg
                }
                thumbStyle={{width: 15, height: 15}}
              />
            </Flex>
          </Row>
          <Row
            justifyContent="space-between"
            style={styles.voice_duration_container}
            marginTop={5}>
            <Description
              color={
                item.from == 'manager' ? colors.white : colors.messageDate
              }>
              {isCurrent
                ? dayjs(progress.position * 1000).format('mm:ss')
                : dayjs(item.duration * 1000).format('mm:ss')}
            </Description>
            <Row>
              <Description
                color={
                  item.from == 'manager' ? colors.white : colors.messageDate
                }>
                5:15 PM
              </Description>
              {item.from == 'manager' && (
                <Flex ml={3}>{icons.checkMark(colors.messageDate, 14)}</Flex>
              )}
            </Row>
          </Row>
        </Flex>
        {item.from == 'manager' && (
          <TouchableOpacity
            onPress={() => ref_options?.current?.openModal(filterOption)}
            style={[styles.threeDots_wrapper]}>
            {icons.threeDots(colors.icons, 10)}
          </TouchableOpacity>
        )}
      </>
    );
  };

  const __renderItem = ({item, index}) => {
    return (
      <Row
        style={[
          styles.driver_message_container,
          styles.manager_message_container,
        ]}
        justifyContent={item.from == 'manager' ? 'flex-end' : 'flex-start'}>
        {!!item.message && (
          <>
            <Flex
              style={[
                item.from == 'manager'
                  ? styles.manager_message
                  : styles.driver_message,
              ]}>
              <Regular
                color={item.from == 'manager' ? colors.white : colors.black}>
                {item.message}
              </Regular>

              <Row marginTop={3} alignItems="center" justifyContent="flex-end">
                <Description
                  color={
                    item.from == 'manager' ? colors.white : colors.messageDate
                  }>
                  5:15 PM
                </Description>
                <Flex ml={3}>
                  {item.from == 'manager' &&
                    icons.checkMark(colors.messageDate, 14)}
                </Flex>
              </Row>
            </Flex>
            {item.from == 'manager' && (
              <TouchableOpacity
                onPress={() =>
                  ref_options?.current?.openModal(InboxchatOptionList)
                }
                style={[styles.threeDots_wrapper]}>
                {icons.threeDots(colors.icons, 10)}
              </TouchableOpacity>
            )}
          </>
        )}
        {!!item.image && (
          <>
            <MyChatImageView
              img={item.image}
              item={item}
              onSelect={res => {
                setImageZoomerList(res);
                setImageZoomerVisible(true);
              }}
            />
            {item.from == 'manager' && (
              <TouchableOpacity
                onPress={() => ref_options?.current?.openModal(filterOption)}
                style={[styles.threeDots_wrapper]}>
                {icons.threeDots(colors.icons, 10)}
              </TouchableOpacity>
            )}
          </>
        )}
        {!!item.voice && voiceView(item)}
      </Row>
    );
  };

  const chat = () => {
    return (
      <Flex flex={1}>
        <FlatList
          data={messageList}
          keyExtractor={item => item.key.toString()}
          inverted={true}
          renderItem={__renderItem}
          contentContainerStyle={{
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: Platform.OS == 'ios' && 15,
            paddingRight: Platform.OS == 'android' && 15,
          }}
          ItemSeparatorComponent={<View style={{height: 10}} />}
        />
      </Flex>
    );
  };

  const handleOptionSelect = opt => {
    const {value} = opt;
    ref_options?.current?.closeModal();
    if (value == 'delete') {
      setTimeout(() => {
        ref_confirm?.current?.show({
          title: 'Delete Message',
          desc: 'Are you sure you want to delete this message?',
          // onAgree: () => deleteJob(item._id),
        });
      }, 400);
    }
  };

  const handlePlay = async item => {
    try {
      const {state} = await TrackPlayer.getPlaybackState();

      if (state === State.Playing && isAudioId === item?.key) {
        TrackPlayer.pause();
        setIsPlaying(false);
        return;
      }

      if (isAudioId === item?.key) {
        TrackPlayer.play();
        setIsPlaying(true);
        return;
      }

      await TrackPlayer.reset();
      setIsAudioId(item.key);

      const track = {
        mediaId: item.key,
        url: item.path,
        title: 'Audio',
        artist: 'User',
        isLooping: false,
        // duration: item.time ? item.time / 1000 : undefined,
      };

      await TrackPlayer.add(track);
      TrackPlayer.play();
      setIsPlaying(true);
    } catch (err) {
      console.error('TrackPlayer error:', err);
      setIsPlaying(false);
      setIsAudioId(undefined);
    }
  };

  const startRecording = async () => {
    const hasPermission = await requestMicroPhonePermission();
    if (!hasPermission) return;
    setRecording(true);
    try {
      const generateAudioName = () => {
        return ReactNativeBlobUtil.fs.dirs.CacheDir + '/' + dayjs().valueOf();
      };
      const path = `${generateAudioName()}.aac`;
      const audioSet = {
        // Android-specific settings
        AudioEncoderAndroid: AudioEncoderAndroidType.AAC,
        AudioSourceAndroid: AudioSourceAndroidType.MIC,

        // iOS-specific settings
        AVEncoderAudioQualityKeyIOS: AVEncoderAudioQualityIOSType.high,
        AVNumberOfChannelsKeyIOS: 2,

        // Cross-Platform Configuration
        AudioSamplingRate: 44100,
        AudioEncodingBitRate: 128000,
        AudioChannels: 1,
      };
      const meteringEnabled = false;
      const uri = await Sound?.startRecorder(path, audioSet, meteringEnabled);
      console.log('Recorder started at:', uri);
      Sound?.addRecordBackListener(e => {
        setRecorderTime({
          recordTimeInMillis: e.currentPosition,
          recordTime: dayjs(e.currentPosition).format('mm:ss'),
        });
        const currentSeconds = Math.floor(e.currentPosition / 1000);
        const currentProgress = Math.min(currentSeconds / MAX_DURATION, 1);
        setProgressBar(currentProgress);
        if (currentSeconds >= MAX_DURATION) {
          Sound?.pauseRecorder();
        }
      });
    } catch (error) {
      console.error('Start recording error:', error);
    }
  };

  const stopRecording = async () => {
    try {
      let miliis = recorderTime.recordTimeInMillis;

      Sound?.removeRecordBackListener();
      const result = await Sound?.stopRecorder();
      console.log('Recording stopped:', result);
      // Reset values
      setProgressBar(0);
      setRecording(false);
      setRecorderTime({
        recordTimeInMillis: 0,
        recordTime: '00:00',
      });
      return {
        uri: result,
        time: miliis,
      };
    } catch (error) {
      console.error('Stop recording error:', error);
    }
  };

  const sendMessage = async () => {
    if (isArray(selectedImages)) {
      const object = {
        key: messageList.length + 1,
        from: 'manager',
        message: '',
        image: selectedImages,
      };
      setMessageList([object, ...messageList]);
      setSelectedImages(null);
      return;
    }

    let audio = await stopRecording();
    let audioObj = {
      uri: audio.uri,
      name: audio.uri.split('/').pop(),
      type: 'audio/aac',
    };

    let data = {
      key: messageList.length + 1,
      from: 'manager',
      message: '',
      voice: 'voice',
      path: audio?.uri,
      duration: audio?.time / 1000,
    };
    setMessageList([data, ...messageList]);
  };

  // useTrackPlayerEvents([Event.PlaybackProgressUpdated], async event => {
  //   const {position, duration} = event;

  //   if (duration > 0 && position >= duration - 0.1) {
  //     console.log('Audio ending via progress');
  //     await TrackPlayer.pause();
  //     await TrackPlayer.seekTo(0);
  //     setIsAudioId(undefined);
  //   }
  // });

  // useTrackPlayerEvents([Event.PlaybackQueueEnded], async event => {
  //   if (event.type === Event.PlaybackQueueEnded) {
  //     console.log('Audio playback ended');
  //     await TrackPlayer.pause();
  //     await TrackPlayer.seekTo(0);
  //     setIsAudioId(undefined);
  //     setIsPlaying(false);
  //   }
  // });

  useEffect(() => {
    TrackPlayer.getPlaybackState().then(res => {
      console.log(res, progress.position, progress.duration);
      // if (
      //   Platform.OS == 'ios' &&
      //   res.state == 'paused' &&
      //   progress.position >= progress.duration - 0.1
      // ) {
      //   TrackPlayer.pause();
      //   setIsAudioId(undefined);
      // }
      if (res.state == 'ended') {
        TrackPlayer.pause();
        setIsAudioId(undefined);
        setIsPlaying(false);
      }
    });
  }, [TrackPlayer.getPlaybackState()]);

  useBackHandler(() => {
    TrackPlayer.reset();
  });
  useEffect(() => {
    setupAudio();
  }, []);
  return (
    <RootView paddingHorizontal={0}>
      <InboxHeader
        title="Skipper"
        customBackAction={() => {
          navigation.goBack();
          TrackPlayer.reset();
        }}
      />
      <Flex flex={1}>
        <KeyboardAvoidingView
          behavior="padding"
          // keyboardVerticalOffset={
          //   StatusBar.currentHeight + getSoftMenuBarHeight()
          // }
          keyboardVerticalOffset={Platform.OS == 'ios' ? 100 : 77}
          style={{flex: 1}}>
          {chat()}
          {footer()}
        </KeyboardAvoidingView>
      </Flex>
      <OptionModal ref={ref_options} onSelect={handleOptionSelect} />
      <ConfirmationModal ref={ref_confirm} />
      <ImageSelector
        isVisible={showCameraModal}
        closeModal={() => setShowCameraModel(false)}
        multiple={true}
        onImagePicked={res => {
          setSelectedImages(res);
        }}
      />
      <ImageZoomer
        visible={imageZoomerVisible}
        list={imageZoomerList}
        closeModal={() => setImageZoomerVisible(false)}
      />
    </RootView>
  );
};

export default Inbox;

const styles = StyleSheet.create({
  driver_message_container: {},
  driver_message: {
    padding: 8,
    backgroundColor: colors.otherMsg,
    maxWidth: '80%',
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  manager_message: {
    backgroundColor: colors.myMsg,
    padding: 8,
    maxWidth: '80%',
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  footer_container: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    elevation: 0.3,
  },

  input_right_btn_wrappeer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 40 / 2,
    backgroundColor: colors.myMsg,
    marginLeft: 10,
  },
  threeDots_wrapper: {
    width: 20,
    height: 25,
    alignItems: 'center',
    marginTop: 2,
  },
  voice_view_container: {
    borderRadius: 8,
    paddingVertical: 10,
  },
  play_pause_btn_Wrapper: {
    // borderWidth: 1,
  },
  slider_container: {
    width: 200,
    // marginLeft: Platform.OS == 'android' ? -15 : -15,
    // marginRight: Platform.OS === 'android' && 0,
    height: 20,
    // borderWidth: 1,
  },
  voice_duration_container: {
    paddingLeft: 25,
  },
});
