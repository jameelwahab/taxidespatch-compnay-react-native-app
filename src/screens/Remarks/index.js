import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import RootView from '../../components/RootView';
import MyHeader from '../../components/MyHeader';
import {object, string} from 'yup';
import {useFormik} from 'formik';
import isArray from '../../functions/isArray';
import {UPLOAD_MULTIPLE_IMAGE} from '../../DAL';
import MyKeyboardAvoidingView from '../../components/MyKeyboardAvoidingView';
import ImageUploader from '../../components/ImageUploader';
import MyInputs from '../../components/MyInputs';
import {MyButton} from '../../components/Buttons';
import MyLoader from '../../components/MyLoader';
import {UPDATE_JOB_STATUS} from '../../DAL/jobs';

const Remarks = ({navigation, route}) => {
  const {paramsData} = route?.params;
  console.log(paramsData, 'paramsData');
  const [loading, setLoading] = useState(false);

  const scheme = object().shape({
    notes: string().required('Notes are required'),
  });
  const {values, handleChange, handleSubmit, errors, touched, setFieldValue} =
    useFormik({
      initialValues: {
        notes: '',
        imgs: [],
      },
      validationSchema: scheme,
      onSubmit: async val => {
        setLoading(true);

        try {
          const img_res =
            val.imgs != undefined ? await uploadImg(val.imgs) : undefined;
          console.log(img_res, 'img_res____');

          let res = await UPDATE_JOB_STATUS({
            navigation,
            data: {
              job_id: paramsData.jobId,
              note: val.notes,
              job_status: paramsData.jobStatus,
              images: img_res,
            },
          });

          if (res.code == 200) {
            if (paramsData.callback) {
              paramsData.callback();
            }
            navigation.goBack();
          }
        } finally {
          setLoading(false);
        }
      },
    });

  async function uploadImg(imagesToUpload) {
    const file = new FormData();

    // Saare images ek hi array me le aao

    imagesToUpload.forEach(img => {
      file.append('file', {
        uri: img.uri,
        name: img.name,
        type: img.type,
      });
    });

    let resp = await UPLOAD_MULTIPLE_IMAGE({file});
    if (resp.code == 200) {
      return resp.path;
    }
  }
  return (
    <RootView>
      <MyHeader title="Add Remarks" />
      <MyKeyboardAvoidingView scrollEnabled>
        <ImageUploader
          defaultImg={isArray(values?.imgs) ? values?.imgs : null}
          label="Upload Images"
          multiple={true}
          style={{marginVertical: 10}}
          onImageSelected={res => {
            setFieldValue('imgs', res);
          }}
        />
        <MyInputs
          label="Notes*"
          value={values.notes}
          placeholder={'Enter reason or details...'}
          handleChange={handleChange('notes')}
          multiline={true}
          textAlignVertical={'top'}
          style={{height: 150, includeFontPadding: false}}
          showError={!!errors.notes && touched.notes}
          errorMessage={errors.notes}
        />
        <MyButton
          title="Submit"
          handlePress={handleSubmit}
          style={{marginTop: 60}}
          loading={loading}
        />
        <MyLoader enable={loading} />
      </MyKeyboardAvoidingView>
    </RootView>
  );
};

export default Remarks;

const styles = StyleSheet.create({});
