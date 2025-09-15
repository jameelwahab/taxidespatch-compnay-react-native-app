import { Platform, StyleSheet, Text, View } from 'react-native';
import ConfirmationModal from '../../../components/ConfirmationModal';
import React, { useState } from 'react';
import RootView from '../../../components/RootView.js';
import MyHeader from '../../../components/MyHeader.js';
import WebView from 'react-native-webview';
import { colors } from '../../../utils/colors.js';
import { icons } from '../../../utils/icons.js';
import MyLoader from '../../../components/MyLoader.js';
import ReactNativeBlobUtil from 'react-native-blob-util';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import { viewDocument } from '@react-native-documents/viewer';
import { showSuccessToast } from '../../../functions/showToast.js';

const PreviewPDF = ({ navigation, route }) => {
  const { title, data, url } = route.params;
  const [loader, setLoader] = useState(false);
  const ref_confirmation = React.useRef();

  const createAndSharePDF = async () => {
    setLoader(true);
    try {
      let options = {
        html: url,
        fileName: 'Statement',
        directory: 'Documents',
      };

      let file = await RNHTMLtoPDF.convert(options);
      if (Platform.OS === 'android') {
        try {
          let res = await ReactNativeBlobUtil.MediaCollection.copyToMediaStore(
            {
              name: options.fileName + '.pdf',
              parentFolder: '',
              mimeType: 'application/pdf',
            },
            'Download',
            file.filePath,
          );
          if (res) {
            showSuccessToast('PDF download successfully!', 'Success');
          }
        } catch (e) {
          console.log(e, 'android error copy');
        }
      } else if (Platform.OS == 'ios') {
        try {
          const shareOptions = {
            url: `file://${file.filePath}`,
          };
          await share.open(shareOptions);
        } catch (error) {
          console.log('Error while sharing:', error);
        }
      }
    } catch (error) {
      console.log('Error generating PDF:', error);
      setLoader(false);
    } finally {
      setLoader(false);
    }
  };


  const pdfDownloadAlert = () => {
    ref_confirmation?.current?.show({
      title: 'Download PDF?',
      desc: 'Are you sure you want to download the PDF?',
      onAgree: createAndSharePDF,
    });
  };
  return (
    <RootView paddingHorizontal={0}>
      <View paddingHorizontal={10}>
        <MyHeader
          title={title || 'Web View Screen'}
          rightIcon={() => icons.download(colors.white, 16)}
          rightIconOnPress={() => pdfDownloadAlert()}
        />
      </View>
      <View style={{ flex: 1 }}>
        <WebView
          style={{ flex: 1, backgroundColor: colors.lightBG }}
          source={{ html: url }}
        />
      </View>
      <MyLoader enable={loader} />
      <ConfirmationModal ref={ref_confirmation} />
    </RootView>
  );
};

export default PreviewPDF;

const styles = StyleSheet.create({});
