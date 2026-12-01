
import Ionicons from '@react-native-vector-icons/ionicons'
import React, { JSX } from 'react'
import MaterialIcons from '@react-native-vector-icons/material-icons'
import MaterialCommunityIcons from "@react-native-vector-icons/material-design-icons";


export const Icons = {
  index: (props: any): JSX.Element => <Ionicons name='home' {...props} />,
  request: (props: any): JSX.Element => <Ionicons name='card' {...props} />,
  profile: (props: any): JSX.Element => <Ionicons name='bag' {...props} />

}


export const servicesIcons = {

  WidgetsOutlinedIcon: (props?: any): JSX.Element => <MaterialCommunityIcons name='widgets-outline' {...props} />,
  plumbing: (props?: any): JSX.Element => <MaterialCommunityIcons name='pipe-valve' {...props} />,
  electrical: (props?: any): JSX.Element => <MaterialIcons name='electric-bolt' {...props} />,
  house_paintning: (props?: any): JSX.Element => <MaterialIcons name='format-paint' {...props} />,
  ac: (props?: any): JSX.Element => <MaterialCommunityIcons name='air-conditioner' {...props} />,
  car_repair: (props?: any): JSX.Element => <MaterialIcons name='car-repair' {...props} />,
  cleaning_services: (props?: any): JSX.Element => <MaterialIcons name='cleaning-services' {...props} />,
  roofing: (props?: any): JSX.Element => <MaterialIcons name='roofing' {...props} />,
  furniture: (props?: any): JSX.Element => <MaterialCommunityIcons name='table-furniture' {...props} />,
}