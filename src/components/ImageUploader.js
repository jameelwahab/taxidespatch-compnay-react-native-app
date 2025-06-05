import { Image, Pressable, TouchableOpacity, View } from "react-native"
import { Description, Regular } from "./Typography"
import { Row } from "../UIComponents/FlexViews"
import { colors, icons } from "../utils"
import Model from "react-native-modal"
import ImagePicker from "react-native-image-crop-picker";
import { useState } from "react"
import { IconButton } from "./Buttons"
import ImageSelector from "./ImageSelector"
import ImageView from "react-native-image-viewing";

const ImageUploader = ({
	style = undefined,
	label = "Upload Image",
	multiple = false,
	defaultImg = undefined
}) => {
	const [img, setImg] = useState(defaultImg)
	const [showCameraModel, setShowCameraModel] = useState(false)
	const [selectImg, setSelectImg] = useState({ isVisible: false, img: [] })

	const closeModal = () => setShowCameraModel(false)


	return (
		<View style={style}>
			<Regular fontFamily="B">{label}</Regular>
			<View
				style={{ backgroundColor: colors.lightBG, paddingHorizontal: 10, paddingVertical: 5, marginTop: 5, borderRadius: 10 }}
			>
				<Row alignItems="center" justifyContent="space-between">
					<Row alignItems="center">
						{!!img ?
							<TouchableOpacity
								onPress={() => setSelectImg({ isVisible: true, img: multiple ? img : [{ uri: img.uri }] })}
							>
								<Image source={{ uri: multiple ? img[0].uri : img.uri }} style={{ height: 50, width: 50, borderRadius: 10 }} />
							</TouchableOpacity>
							:
							<View style={{ width: 50, height: 50, alignItems: "center", justifyContent: "center", backgroundColor: colors.primary + '22', borderRadius: 10 }}>
								{icons.images(colors.black + "77")}
							</View>
						}
						<Description fontFamily="s" style={{ marginLeft: 5, }}>{!!img ? (multiple ? (img.length != 1 ? img.length + " selected" : img[0].name) : img.name) : "No image selected"}</Description>
					</Row>
					<Pressable
						onPress={() => setShowCameraModel(true)}
					>
						{icons.upload()}
					</Pressable>
				</Row>
			</View>
			<ImageSelector
				multiple={multiple}
				isVisible={showCameraModel}
				closeModal={closeModal}
				onImagePicked={(res) => setImg(res)}
			/>
			<ImageView
				images={selectImg.img}
				imageIndex={0}
				visible={selectImg.isVisible}
				onRequestClose={() => setSelectImg({ isVisible: false, img: [{ uri: "" }] })}
			/>

		</View>
	)
}

export default ImageUploader
