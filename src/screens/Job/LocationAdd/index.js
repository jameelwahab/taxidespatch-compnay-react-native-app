import { View, Text, ScrollView } from 'react-native'
import React, { useRef, useState } from 'react'
import RootView from '../../../components/RootView'
import MyHeader from '../../../components/MyHeader'
import { Flex, Row } from '../../../UIComponents/FlexViews'
import MyInputs from '../../../components/MyInputs'
import SelectionView from '../../../components/SelectionView'
import { colors, icons } from '../../../utils'
import { MyButton } from '../../../components/Buttons'
import { Label, Regular, Title } from '../../../components/Typography'
import PhoneInput from '../../../components/PhoneInput'
import MyCheckBox from '../../../components/MyCheckBox'
import MyKeyboardAvoidingView from '../../../components/MyKeyboardAvoidingView'
import CounterView from '../../../components/CounterView'
import { useFormik } from 'formik'
import MyCalender from '../../../components/MyCalender'
import dayjs from 'dayjs'
import MyDateTimePicker from '../../../components/MyDateTimePicker'
import routes from '../../../navigations/routes'

const LocationAdd = ({ navigation }) => {
	const [type, setType] = useState({ title: "Pickup", value: "pickup" });
	const ref_calender = useRef(null)
	const [dateTime, setDateTime] = useState({
		isVisible: false,
		time: ""
	})

	const closeTimePicker = () => setDateTime({ isVisible: false })

	const { values, handleChange, setFieldValue } = useFormik({
		initialValues: {
			address: "", date: "", time: "", adults: "", childs: "", handsBags: "", bigBags: "", numnber: "", notes: ""
		}
	})

	return (
		<RootView>
			<MyHeader />
			<Flex flex={1}>
				<MyKeyboardAvoidingView>

					<SelectionView
						label="Select Purpose"
						value={type}
						onPress={(val) => setType(val)}
						list={[{ title: "Pickup", value: "pickup" }, { title: "Drop", value: "drop" },]}
					/>

					<MyInputs
						label={type?.value == "pickup" ? "Pickup Address" : "Drop off Address"}
						value={values.address}
						// handleChange={handleChange("address")}
						onPress={()=>navigation.navigate(routes?.mapScreen)}
						rightIcon={() => icons.location(colors.primary)}
					/>



					{type?.value == "pickup" ?
						<Row>
							<Flex flex={1}>
								<MyInputs
									label="Date"
									value={values.date}
									onPress={() => ref_calender.current.openModal(undefined, "date")}
									placeholder="DD-MM-YYYY"
									rightIcon={() => icons.calendar(colors.primary)}
								/>
							</Flex>
							<Flex flex={1} ml={10}>
								<MyInputs
									label="Time"
									value={values.time}
									onPress={() => setDateTime({ isVisible: true })}
									placeholder="hh:mm"
									rightIcon={() => icons.clock(colors.primary)}
								/>
							</Flex>
						</Row> : null}

					{type?.value == "pickup" &&
						<View style={{ marginTop: 5 }}>
							<Label>Pessengers</Label>
							<View style={{ height: 5 }} />
							<CounterView label="Adults" val={1} />
							<View style={{ height: 10 }} />
							<CounterView label="Childs" val={0} />
						</View>}


					{type?.value == "pickup" &&
						<View style={{ marginTop: 5 }}>
							<Label>Luggages</Label>
							<View style={{ height: 5 }} />
							<CounterView label="Hand Bags" val={0} />
							<View style={{ height: 10 }} />
							<CounterView label="Big Bags" val={0} />
						</View>}


					{type?.value == "pickup" &&
						<PhoneInput
							label="Phone Number"
							placeholder="301XXXXXXX"
						/>}


					<MyInputs
						label={"Notes"}
						multiline={true}
					/>




					<Flex mt={10} >
						<MyButton title='Add'
							handlePress={() => navigation.goBack()}
						/>
					</Flex>

				</MyKeyboardAvoidingView >

				<MyCalender
					ref={ref_calender}
					onDateSelected={(date, type) => setFieldValue(type, dayjs(date).format("DD-MM-YYYY"))}
				/>

				<MyDateTimePicker
					isVisible={dateTime.isVisible}
					onCancel={closeTimePicker}
					onConfirm={(date) => {
						setFieldValue("time", dayjs(date).format("h:mm a"))
						setDateTime({ isVisible: false })
					}}
					mode='time'
				/>

			</Flex >
		</RootView >
	)
}

export default LocationAdd

