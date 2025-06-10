import { StyleSheet } from "react-native";
import { colors } from "../../../utils";

export const __styles = StyleSheet.create({


  taskView: {
    backgroundColor:colors.lightBG,
    marginHorizontal: 10,
    padding: 10,
    borderWidth:1,
    borderColor:colors.primary+"22",
    borderRadius: 10,
    marginBottom:10,
    marginTop:5
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: "flex-start",
    borderRadius: 30,
    marginLeft:15
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary

  }
})