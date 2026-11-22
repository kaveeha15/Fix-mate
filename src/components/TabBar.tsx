import { BG, BORDER, MID, PURPLE } from '@/constants/Colors';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Dimensions, LayoutChangeEvent, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TabButton from './TabButton';

const TabBar = ({ state, descriptors, emitter, navigateToTab }: { state: any; descriptors: any, emitter: any, navigateToTab: any }) => {
    const router = useRouter();
    const primaryColor = PURPLE
    const inactiveColor = MID

    //Visible Routes
    const visibleRoutes = state.routes.filter((r: any) => !["_sitemap", "+not-found"].includes(r.name))

    const [dimentions, setDimentions] = useState({ height: 20, width: 100 })
    const insets = useSafeAreaInsets()
    const buttonWidth = dimentions.width / visibleRoutes.length
    const targetX = buttonWidth * state.index

    const animatedOverlayStyle = useAnimatedStyle(() => ({
        transform: [
            {
                translateX: withSpring(targetX, {
                    damping: 10,
                    mass: 0.7,
                    stiffness: 150,
                    overshootClamping: false
                })
            }
        ]
    }))

    const onTabBarLayout = useCallback((e: LayoutChangeEvent) => {
        setDimentions({
            height: e.nativeEvent.layout.height,
            width: e.nativeEvent.layout.width
        })
    }, [])

    const handlePress = (routeName: string, routeKey: string, isFocused: boolean, index: number) => {

        const targetHref = routeName === 'index' ? '/' : `/${routeName}`;
        router.navigate(targetHref as any);

    }

    return (
        <View onLayout={onTabBarLayout} style={[styles.container, { marginBottom: insets.bottom }]} >

            <Animated.View style={[{
                position: 'absolute',
                backgroundColor: MID,
                borderRadius: 10,
                margin: 10,
                padding: 10,
                height: dimentions.height - 20,
                width: buttonWidth - 20,
                borderWidth: 1,
                borderColor: BORDER
            },
                animatedOverlayStyle
            ]} />


            {state.routes.map((route: any, index: number) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const targetHref = route.name === 'index' ? '/' : `/${route.name}`;

                    if (!isFocused) {
                        router.navigate({
                            pathname: targetHref as any,
                            params: route.params,
                        });
                    }
                };

                const onLongPress = () => {
                    // Optional: add custom long-press logic here if needed
                };

                return (
                    <TabButton
                        key={route.name}
                        index={index}
                        routeKey={route.key}
                        handlePress={handlePress}
                        isFocused={isFocused}
                        routeName={route.name}
                        color={isFocused ? primaryColor : inactiveColor}
                        label={label}
                    />
                );
            })}
        </View>
    );
};

const { width, height } = Dimensions.get('screen')
const styles = StyleSheet.create({

    container: {
        alignSelf: 'center',
        position: 'absolute',
        bottom: 0,
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        backgroundColor: BG,
        borderTopWidth: 0,
        borderWidth: 0.7,
        borderColor: PURPLE,
        paddingVertical: 15,
        borderRadius: 16,
        width: width - 20,
        overflow: 'hidden',

    },


})

export default TabBar;