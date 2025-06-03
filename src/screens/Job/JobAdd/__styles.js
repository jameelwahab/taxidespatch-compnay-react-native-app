import { StyleSheet } from "react-native";
import { colors } from "../../../utils";

export const __styles = StyleSheet.create({

  locationRootView: {
    padding: 10,
    backgroundColor: colors.primaryLight,
    borderRadius: 10
  },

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
    backgroundColor: "#F3DD69",
    padding: 10,
    marginTop: 10,
    borderRadius: 10
  }
})