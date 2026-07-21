import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'

const TabsLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name='home'
                options={
                    {
                        title: "Message",
                        tabBarIcon: (
                            { focused }
                        ) =>
                        (
                            <Ionicons name={focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline'} color={focused ? "#001a8eff" : "#000"} size={20} style={{ backgroundColor: "#fff" }}
                            />
                        )
                    }
                }
            />
            <Tabs.Screen
                name='calls'
                options={
                    {
                        title: "Calls",
                        tabBarIcon: (
                            { focused }
                        ) =>
                        (
                            <Ionicons
                                name={
                                    focused ? 'call' : "call-outline"
                                }
                                color={
                                    focused ? "#001a8eff" : "#000"
                                }
                                size={20}
                                style={{}}
                            />
                        )
                    }
                }
            />
            <Tabs.Screen
                name='contacts'
                options={
                    {
                        title: "Contacts",
                        tabBarIcon: (
                            { focused }
                        ) =>
                        (
                            <Ionicons
                                name={
                                    focused ? 'person-circle-sharp' : "person-circle-outline"
                                }
                                color={
                                    focused ? "#001a8eff" : "#000"
                                }
                                size={20}
                                style={{}}
                            />
                        )
                    }
                }
            />
            <Tabs.Screen
                name='settings'
                options={
                    {
                        title: "Settings",
                        tabBarIcon: (
                            { focused }
                        ) =>
                        (
                            <Ionicons
                                name={
                                    focused ? 'settings' : "settings-outline"
                                }
                                color={
                                    focused ? "#001a8eff" : "#000"
                                }
                                size={20}
                                style={{}}
                            />
                        )
                    }
                }
            />
        </Tabs>
    )
}

export default TabsLayout

const styles = StyleSheet.create({})