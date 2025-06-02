import { View } from "react-native"
import { Description, Regular } from "./Typography"
import { Row } from "../UIComponents/FlexViews"
import { colors, icons } from "../utils"

const ImageUploader = ({
	style = undefined,
	label = "Upload Image",
}) => {
	return (
		<View style={style}>
			<Regular fontFamily="B">{label}</Regular>
			<View style={{ backgroundColor: colors.lightBG, paddingHorizontal: 10, paddingVertical: 5, marginTop: 5, borderRadius: 10 }}>
				<Row alignItems="center" justifyContent="space-between">
					<Row alignItems="center">
						{icons.johnSmith(undefined, 50, 10)}
						<Description fontFamily="s" style={{ marginLeft: 5, }}>{"No image selected"}</Description>
					</Row>
					{icons.edit()}
				</Row>
			</View>
		</View>
	)
}

export default ImageUploader
