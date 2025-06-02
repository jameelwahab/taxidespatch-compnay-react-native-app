import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { colors, icons } from '../../utils';
import { Description, Heading, Regular, Title } from '../../components/Typography';
import { ScrollView, StyleSheet, TouchableHighlight, View } from 'react-native';
import { Flex, Row } from '../../UIComponents/FlexViews';
import { ComponentList } from './ComponentList';

export default function CustomDrawerContent(props) {
  const { state, navigation } = props;
  const current = state.routes[state?.index]

  const drawerHeader = () => {
    return (
      <View style={{ padding: 5, marginBottom: 20 }}>
        <Row alignItems="center" >
          <View style={__styles.profileView}>
            {icons.profile(undefined, 50)}
          </View>
          <Flex ml={10}>
            <Heading color={colors.text} >John Smith</Heading>
            <Regular fontFamily='L'  >JohnSmith98@gmail.com</Regular>
          </Flex>
        </Row>
      </View>
    )
  }



  return (
    <DrawerContentScrollView >
      {drawerHeader()}
      {ComponentList.map((x) => {
        const isSelected = current?.name == x?.name;
        return (
          <TouchableHighlight
            underlayColor={colors.primaryLight}
            style={__styles.itemView}
            onPress={() => navigation.jumpTo(x?.name)} >
            <View style={[__styles.itemInnerView, { backgroundColor: isSelected ? colors.primaryLight : undefined, }]} >
              {x?.icon(isSelected ? colors.primary : colors.icon, 18)}
              <Flex ml={10}>
                <Title fontFamily={isSelected ? "B" : "M"} color={isSelected ? colors.primary : colors.icon} >{x?.title}</Title>
              </Flex>
            </View>
          </TouchableHighlight>
        )
      })}
    </DrawerContentScrollView >
  );
}

const __styles = StyleSheet.create({
  itemView: {
    height: 40, borderRadius: 10,
    marginTop: 10
  },
  itemInnerView: {
    flexDirection: "row",
    alignItems: "center",
    height: 40,
    borderRadius: 10,
    paddingHorizontal: 10
  },
  profileView: {
    borderRadius: 50 / 2,
    overflow: "hidden"
  }
})