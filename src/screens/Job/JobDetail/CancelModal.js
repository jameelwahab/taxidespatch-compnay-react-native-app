import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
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
import { CANCEL_JOB } from '../../../DAL';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';

const CancelModal = forwardRef(({callback}, ref) => {
   const navigation = useNavigation()
  const jobId = useRef({value: ''});
  const {bottom} = useSafeAreaInsets();
  const [isVisible, setIsVisible] = useState(false);
  const [loader, setLoader] = useState(false);

  const submit = values => {
   console.log(values,"values")
    setLoader(true);
    let res = CANCEL_JOB({navigation, jobId:jobId.current.value, reason: values?.reason});
    setLoader(false);
    if (res.status == 200) {
      callback(jobId.current.value);
      closeModal();
      showSuccessToast("Job cancelled successfully");
      jobId.current.value = '';
    }
  };

  const {values, errors, touched, handleChange, handleSubmit,resetForm} = useFormik({
    initialValues: {reason: ''},
    validationSchema: Yup.object().shape({
      reason: Yup.string().optional(),
    }),
    onSubmit: submit,
  });

  const openModal = job_id => {
    jobId.current.value = job_id;
    setIsVisible(true);
    setLoader(false);
  };

  const closeModal = () => {
   if(loader){
    return
   }
   resetForm?.()
    setIsVisible(false);
  };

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
      // useNativeDriver={true}
      hideModalContentWhileAnimating={true}
      statusBarTranslucent={true}
      style={{margin: 0}}
      backdropTransitionOutTiming={0}
      animationInTiming={300}
      avoidKeyboard={true}
      animationOutTiming={300}>
      <View style={__modalStyle.root}>
        <View style={[__modalStyle.innerView, {paddingBottom: bottom}]}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Row alignItems="center" justifyContent="space-between">
              <Flex flex={1}>
                <Title fontSize={18}>Cancel Job</Title>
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
            placeholder="Reason for canceling the job"
            value={values.reason}
            handleChange={handleChange('reason')}
            errorMessage={errors.reason}
            showError={touched?.reason && errors?.reason}
            multiline={true}
          />

          <MyButton loading={loader} title="Submit" handlePress={handleSubmit} />
        </View>
      </View>
      {isVisible && <Toast />}
    </Modal>
  );
});

export default CancelModal;
const __modalStyle = StyleSheet.create({
  root: {
    marginTop: 'auto',
  },
  innerView: {
    backgroundColor: 'white',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    padding: 10,
  },
});
