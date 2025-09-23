import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import React, {forwardRef, useImperativeHandle, useRef, useState} from 'react';
import {SafeAreaView, useSafeAreaInsets} from 'react-native-safe-area-context';
import Modal from 'react-native-modal';
import {Title} from '../../../components/Typography';
import {Flex, Row} from '../../../UIComponents/FlexViews';
import {colors, icons} from '../../../utils';
import {useFormik} from 'formik';
import * as Yup from 'yup';
import MyInputs from '../../../components/MyInputs';
import {MyButton} from '../../../components/Buttons';
import {showSuccessToast} from '../../../functions/showToast';
import {CANCEL_JOB} from '../../../DAL';
import {useNavigation} from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import {KeyboardStickyView} from 'react-native-keyboard-controller';
import {UPDATE_JOB_STATUS} from '../../../DAL/jobs';

const CancelModal = forwardRef(({callback}, ref) => {
  const navigation = useNavigation();
  const jobId = useRef({value: '', status: ''});
  const {bottom} = useSafeAreaInsets();
  const [isVisible, setIsVisible] = useState(false);
  const [loader, setLoader] = useState(false);

  const openModal = (job_id, status) => {
    jobId.current.value = job_id;
    jobId.current.status = status;
    setIsVisible(true);
    setLoader(false);
  };

  const closeModal = () => {
    if (loader) {
      return;
    }
    resetForm?.();
    setIsVisible(false);
  };

  const submit = async values => {
    const obj = {
      job_id: jobId.current.value,
      note: values?.reason,
      job_status: jobId.current.status,
    };
    setLoader(true);
    let res = await UPDATE_JOB_STATUS({
      navigation,
      data: {
        job_id: jobId.current.value,
        note: values?.reason,
        job_status: jobId.current.status,
      },
    });
    setLoader(false);
    if (res.code == 200) {
      callback?.(res?.job?._id, res?.job);
      closeModal();
      showSuccessToast(res?.message);
      jobId.current.value = '';
    }
  };

  const {values, errors, touched, handleChange, handleSubmit, resetForm} =
    useFormik({
      initialValues: {reason: ''},
      validationSchema: Yup.object().shape({
        reason: Yup.string().optional(),
      }),
      onSubmit: submit,
    });

  useImperativeHandle(ref, () => ({
    openModal,
    closeModal,
  }));

  return (
    <Modal
      isVisible={isVisible}
      onBackButtonPress={closeModal}
      onBackdropPress={isVisible ? closeModal : undefined}
      useNativeDriverForBackdrop={true}
      hideModalContentWhileAnimating={true}
      statusBarTranslucent={true}
      style={{margin: 0, justifyContent: 'flex-end'}}
      backdropTransitionOutTiming={0}
      deviceWidth={Dimensions.get('window').width + StatusBar.currentHeight}
      deviceHeight={Dimensions.get('window').height + StatusBar.currentHeight}
      animationInTiming={300}
      animationOutTiming={300}>
      <KeyboardStickyView style={{}}>
        <View style={__modalStyle.root}>
          <View
            style={[
              __modalStyle.innerView,
              {
                paddingBottom:
                  Platform.OS == 'ios' ? bottom : StatusBar.currentHeight + 30,
              },
            ]}>
            <View>
              <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <Row alignItems="center" justifyContent="space-between">
                  <Flex flex={1}>
                    <Title fontSize={18}>
                      {statusOptions[jobId?.current?.status]}
                    </Title>
                  </Flex>
                  <TouchableOpacity
                    onPress={closeModal}
                    disabled={loader}
                    style={{
                      padding: 5,
                      backgroundColor: colors.divider,
                      borderRadius: 50,
                    }}>
                    {icons.cross(colors.icon, 17)}
                  </TouchableOpacity>
                </Row>
              </View>

              <MyInputs
                label="Reason"
                name="reason"
                placeholder={statusPlaceholderOption[jobId?.current?.status]}
                value={values.reason}
                handleChange={handleChange('reason')}
                errorMessage={errors.reason}
                showError={touched?.reason && errors?.reason}
                multiline={true}
              />

              <MyButton
                loading={loader}
                title="Submit"
                handlePress={handleSubmit}
              />
            </View>
          </View>
        </View>
      </KeyboardStickyView>
      {isVisible && <Toast />}
    </Modal>
  );
});

export default CancelModal;
const __modalStyle = StyleSheet.create({
  root: {
    // backgroundColor:"pink"
  },
  innerView: {
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 10,
  },
});

let statusOptions = {
  pending: 'Move to Pending',
  completed: 'Complete the Job',
  cancelled: 'Cancelling the Job',
};
let statusPlaceholderOption = {
  pending: 'Reason for pending the job',
  completed: 'Reason for complete the job',
  cancelled: 'Reason for cancel the job',
};
