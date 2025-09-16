import { View, Text } from 'react-native'
import React from 'react'
import routes from '../navigations/routes'

const notificationHandler = ({
  navigation,
  notification
}) => {
  if (notification?.data?.job_id) {
    navigation.reset({
      index: 1,
      routes: [{
        name: routes.drawer,
        // state: {
        //   index: 0,
        //   routes: [{ screen: routes.joblist }]
        // }
      },
      {
        name: routes.jobDetail,
        params: {
          jobId: notification?.data?.job_id,
          callback: () => { }
        }
      }],
    })
  }
}

export default notificationHandler