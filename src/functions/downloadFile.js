import share from 'react-native-share';
import ReactNativeBlobUtil from 'react-native-blob-util';
import {showSuccessToast} from './showToast';
import {viewDocument} from '@react-native-documents/viewer';

const downloadFile = async file => {
  console.log(file, 'file____');
  if (Platform.OS === 'android') {
    try {
      let fileName = file?.filePath?.split('/').pop();
      let res = await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
        {
          name: fileName,
          parentFolder: '',
          mimeType: 'application/pdf',
        },
        'Download', // Media Collection to store the file in ("Audio" | "Image" | "Video" | "Download")
        file.filePath, // Path to the file being copied in the apps own storage
      );
      if (res) {
        showSuccessToast('PDF download successfully!', 'Success');
        const resolvedUri =
          typeof res === 'string' ? res : res?.uri || res?.path;
        if (resolvedUri) {
          await viewDocument({
            uri: resolvedUri,
            mimeType: 'application/pdf',
            headerTitle: fileName,
            grantPermissions: 'read',
          });
        } else {
          console.log('Could not resolve URI for viewer');
        }
      }
    } catch (e) {
      console.log(e, 'android error copy');
    }
  } else if (Platform.OS == 'ios') {
    try {
      const shareOptions = {
        url: `file://${file.filePath}`,
      };
      let iShare = await share.open(shareOptions);
    } catch (error) {
      console.log('Error while sharing:', error);
    }
  }
};

export default downloadFile;
