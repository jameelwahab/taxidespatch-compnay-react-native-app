import {forwardRef, useImperativeHandle, useState} from 'react';
import {SafeAreaView, TouchableHighlight, View} from 'react-native';
import Modal from 'react-native-modal';
import {Regular, Title} from './Typography';
import {colors, icons} from '../utils';
import {Row} from '../UIComponents/FlexViews';
import {IconButton} from './Buttons';
import {FlatList} from 'react-native-gesture-handler';

const MyModalList = forwardRef(({list = [], title, onSelected, from}, ref) => {
  console.log(from, 'from____');
  const [isVisible, setIsVisible] = useState(false);

  useImperativeHandle(
    ref,
    () => {
      return {
        openModal,
      };
    },
    [],
  );

  const openModal = () => {
    setIsVisible(true);
  };

  const closeModal = () => setIsVisible(false);

  return (
    <Modal
      isVisible={isVisible}
      onBackdropPress={closeModal}
      onBackButtonPress={closeModal}
      useNativeDriverForBackdrop={true}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      animationInTiming={300}
      animationOutTiming={300}
      style={{margin: 0}}>
      <View
        style={{
          backgroundColor: colors.white,
          marginTop: 'auto',
          padding: 15,
          borderTopRightRadius: 8,
          borderTopLeftRadius: 8,
        }}>
        <SafeAreaView>
          <Row alignItems="center" justifyContent="space-between">
            <Title>{title}</Title>
            <IconButton
              color={colors.primary + '22'}
              icon={() => icons.cross(colors.primary, 17)}
              handlePress={closeModal}
            />
          </Row>

          {!!from ? (
            list.map(item => {
              return (
                <TouchableHighlight
                  key={item?.value}
                  onPress={() => {
                    onSelected(item);
                    closeModal();
                  }}
                  style={{paddingVertical: 10}}
                  underlayColor={colors.lightBG}>
                  <Regular fontFamily="S">{item?.title}</Regular>
                </TouchableHighlight>
              );
            })
          ) : (
            <FlatList
              data={list}
              style={{marginHorizontal: -15}}
              KeyExtector={(item, index) => item?._id}
              renderItem={({item}) => (
                <TouchableHighlight
                  onPress={() => {
                    onSelected(item);
                    closeModal();
                  }}
                  style={{padding: 15}}
                  underlayColor={colors.lightBG}>
                  <Regular fontFamily="S">{item?.name}</Regular>
                </TouchableHighlight>
              )}
            />
          )}
        </SafeAreaView>
      </View>
    </Modal>
  );
});

export default MyModalList;
