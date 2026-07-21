import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { Image } from 'expo-image'

const HomeScreen = () => {
    const [chats, setChats] = useState([
        { image: "favicon.png", name: "My status" },
        { image: "favicon.png", name: "Adil" },
        { image: "favicon.png", name: "Marina" },
        { image: "favicon.png", name: "Dean" },
        { image: "favicon.png", name: "Max" },
        { image: "favicon.png", name: "Robert" },
        { image: "favicon.png", name: "Ramon" },
        { image: "favicon.png", name: "Proctor" },
    ])
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <ScrollView>
                {/* CHATS  */}
                <View style={{ backgroundColor: "#000" }}>
                    <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10, padding: 20 }}>
                        <View>
                            <Ionicons name='search-circle-outline' color={"#fff"} size={40} />
                        </View>
                        <Text style={{ color: "#fff", fontWeight: "bold", fontSize: 20 }}>Home</Text>
                        <Image source="../../assets/images/icon.png" style={{ width: 20, height: 20, borderColor: "#fff", borderWidth: 1, borderRadius: 50 }} />
                    </View>
                    <ScrollView horizontal contentContainerStyle={{ marginTop: 30, gap: 10 }}>
                        {chats.map((chat, index) => (
                            /* Changed { } to ( ) here for an implicit, automatic return */
                            <View key={index} style={{ flexDirection: "column", gap: 5, alignItems: "center" }}>
                                <Image
                                    /* Correct syntax if your data provides a web image link or base64 */
                                    source={{ uri: chat.image }}
                                    style={{ width: 50, height: 50, borderRadius: 25, borderWidth: 1, borderColor: "#fff" }}
                                />
                                <Text style={{ color: "#fff" }}>{chat.name}</Text>
                            </View>
                        ))}
                    </ScrollView>

                </View>
            </ScrollView>
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})