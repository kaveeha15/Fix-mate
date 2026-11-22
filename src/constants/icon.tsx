
import Ionicons from '@react-native-vector-icons/ionicons'
import React, { JSX } from 'react'

export const Icons = {
  index: (props: any): JSX.Element => <Ionicons name='home' {...props} />,
  request: (props: any): JSX.Element => <Ionicons name='card' {...props} />,
  profile: (props: any): JSX.Element => <Ionicons name='bag' {...props} />

}


