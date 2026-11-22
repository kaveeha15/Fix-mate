
import { Icons } from '@/constants/icon';
import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
interface TabBouttonProps {
  label: string,
  handlePress: (routeName: string, routeKey: string, isFocused: boolean, index: number) => void,
  isFocused: boolean,
  routeName: keyof typeof Icons
  routeKey: string,
  index: number,
  color: string
}

const TabButton = ({
  label,
  handlePress,
  isFocused,
  routeName,
  routeKey,
  index,
  color,
}: TabBouttonProps) => {


  const transform = useSharedValue(0)

  useEffect(() => {

    transform.value = withSpring(isFocused ? 1 : 0, {
      damping: 12,
      stiffness: 120,
      mass: 1
    })

  }, [isFocused])



  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: 1 + transform.value * 0.1 },
      { translateY: interpolate(transform.value, [0, 1], [5, 0]) }
    ],
  }))

  const animatedTextStyle = useAnimatedStyle(() => ({
    opacity: transform.value,
    transform: [
      { scale: 1 + transform.value * 0.1 }
    ],
  }))

  return (

    <Pressable style={styles.item} onPress={() => handlePress(routeName, routeKey, isFocused, index)}>
      <Animated.View style={animatedIconStyle} >
        {
          Icons[routeName]({ color, size: 24 })
        }
      </Animated.View>

      <Animated.Text style={[{ color }, animatedTextStyle]} >{label}</Animated.Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  item: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 4,

  }
})
export default TabButton