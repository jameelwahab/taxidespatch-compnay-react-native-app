import RootView from '../../../components/RootView.js';
import MyHeader from '../../../components/MyHeader.js';
import WebView from 'react-native-webview';
import {View} from 'react-native';
import {colors} from '../../../utils/colors.js';
import strings from '../../../utils/strings.js';

const WebViewScreen = ({navigation, route}) => {
  const {title, data, url} = route.params;

  return (
    <RootView paddingHorizontal={0}>
      <View paddingHorizontal={10}>
        <MyHeader title={title || strings.webViewScreen} />
      </View>
      <View style={{flex: 1}}>
        <WebView
          style={{flex: 1, backgroundColor: colors.lightBG}}
          source={{uri: url}}
        />
      </View>
    </RootView>
  );
};

export default WebViewScreen;
