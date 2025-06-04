import { StyleSheet } from "react-native";
import { colors } from "../../../utils";

export const __styles = StyleSheet.create({
  addView: {
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: "dashed",
    borderRadius: 10,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: 10
  },

  taskView: {
    // backgroundColor: "#F3DD69",
    backgroundColor:colors.lightBG,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    // paddingBottom:5,

    borderRadius: 10,
    shadowColor: "#000",
    // backgroundColor: colors.white,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    // marginHorizontal: 2,

    elevation: 3,

    // marginTop: 10,
    marginBottom:10,
    marginTop:5
  },
  chip: {
    // borderWidth: 1,
    // borderColor: colors.primary,
    alignSelf: "flex-start",
    borderRadius: 30,
    marginRight:15
    // paddingHorizontal: 10,
    // paddingVertical: 2,
    // backgroundColor: colors.primary

  }
})