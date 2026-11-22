import TabBar from "@/components/TabBar";
import { Tabs } from "expo-router";
import React from "react";
const TabsLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}
            tabBar={(props) => <TabBar {...props} />} >
            <Tabs.Screen name='index' options={{ title: "Home" }} />
            <Tabs.Screen name='request' options={{ title: "Request" }} />
            <Tabs.Screen name='profile' options={{ title: "profiele" }} />
        </Tabs>
    );
}

export default TabsLayout;