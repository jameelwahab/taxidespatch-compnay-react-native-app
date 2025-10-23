import {Platform, StyleSheet, Text, View} from 'react-native';
import ConfirmationModal from '../../../components/ConfirmationModal';
import React, {useState} from 'react';
import RootView from '../../../components/RootView.js';
import MyHeader from '../../../components/MyHeader.js';
import WebView from 'react-native-webview';
import {colors} from '../../../utils/colors.js';
import {icons} from '../../../utils/icons.js';
import MyLoader from '../../../components/MyLoader.js';
import downloadFile from '../../../functions/downloadFile.js';
import {makePdfFromHtml} from '../../../functions/CreatePdf.js';
import strings from '../../../utils/strings.js';

const PreviewPDF = ({navigation, route}) => {
  const {title, url, job} = route.params;
  const [loader, setLoader] = useState(false);
  const ref_confirmation = React.useRef();

  const createAndSharePDF = async () => {
    try {
      setLoader(true);
      let file = await makePdfFromHtml(url, job);
      if (file?.filePath) {
        downloadFile(file);
      }
    } catch (error) {
      console.log(error, 'error in downloadThePdf');
    }
    setLoader(false);
  };

  const pdfDownloadAlert = () => {
    ref_confirmation?.current?.show({
      title: strings.downloadPDF,
      desc: strings.downloadPDFAlertMessage,
      onAgree: createAndSharePDF,
    });
  };
  return (
    <RootView paddingHorizontal={0}>
      <View paddingHorizontal={10}>
        <MyHeader
          title={title || strings.webViewScreen}
          rightIcon={() => icons.download(colors.white, 16)}
          rightIconOnPress={() => pdfDownloadAlert()}
        />
      </View>
      <View style={{flex: 1}}>
        <WebView
          style={{flex: 1, backgroundColor: colors.lightBG}}
          source={{html: url}}
        />
      </View>
      <MyLoader enable={loader} />
      <ConfirmationModal ref={ref_confirmation} />
    </RootView>
  );
};

export default PreviewPDF;

const styles = StyleSheet.create({});
