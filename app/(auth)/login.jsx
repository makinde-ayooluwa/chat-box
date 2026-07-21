import { Dimensions, Keyboard, Platform, Pressable, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { AntDesign, FontAwesome5, FontAwesome6, Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { TextInput } from 'react-native'
import { KeyboardAvoidingView } from 'react-native'

const LoginScreen = () => {
    const {width, height} = Dimensions.get("screen")
    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS == 'ios' ? "padding" : "height"}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} style={{ flex: 1 }}>
                <SafeAreaView style={{ flex: 1 }}>
                    <View style={{ padding: 10 }}>
                        <Pressable onPress={router.back}>
                            <Ionicons name='arrow-back' size={20} />
                        </Pressable>
                        <View style={{ marginTop: 40 }}>
                            <Text style={{ textAlign: "center", fontSize: 20, fontWeight: "bold" }}>
                                <Text style={{ textDecorationLine: "underline", textDecorationColor: "#052260ff", textDecorationStyle: "solid" }}>
                                    Log in
                                </Text> to Chatbox
                            </Text>
                            <Text
                                style={
                                    {
                                        textAlign: "center",
                                        marginTop: 20,
                                        fontWeight: "light",
                                        color: "#696969ff",
                                    }
                                }
                            >
                                Welcome back! Sign in using your social account or email to continue
                            </Text>
                            <View style={{ flexDirection: "row", gap: 10, alignItems: "center", justifyContent: "center", marginTop: 50 }}>
                                <FontAwesome5 style={styles.social} name="facebook" color={"#000"} size={20} />
                                <AntDesign style={styles.social} name="google" color={"#000"} size={20} />
                                <FontAwesome6 style={styles.social} name="apple" color={"#000"} size={20} />
                            </View>
                            <View style={styles.dividerContainer}>
                                <View style={styles.line} />
                                <Text style={styles.dividerText}>OR</Text>
                                <View style={styles.line} />
                            </View>
                            <View>
                                <View style={{ flexDirection: "column" }}>
                                    <Text style={{ color: "#052260ff", fontWeight: "bold" }}>Your email</Text>
                                    <TextInput style={{ width: "100%", borderBottomColor: "#052260ff", borderBottomWidth: 1, alignSelf: "center" }} />
                                </View>
                                <View style={{ flexDirection: "column", marginTop: 20 }}>
                                    <Text style={{ color: "#052260ff", fontWeight: "bold" }}>Password</Text>
                                    <TextInput secureTextEntry style={{ width: "100%", borderBottomColor: "#052260ff", borderBottomWidth: 1, alignSelf: "center" }} />
                                </View>
                            </View>
                            <View style={{ position: "absolute", bottom: -250 }}>
                                <Pressable style={{backgroundColor:"#d9edefbe", width: 380, alignSelf:"center", padding: 20, borderRadius: 20 }}>
                                    <Text style={{textAlign:"center", color:"#000", fontWeight:"bold"}}>Log in</Text>
                                </Pressable>
                                <Text style={{marginTop: 20, textAlign:"center"}}>Forgot password?</Text>
                            </View>
                        </View>
                    </View>
                </SafeAreaView>
            </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    social: {
        borderColor: "#000",
        padding: 10,
        borderWidth: 1,
        borderRadius: 50,
        width: 45,
        textAlign: "center"
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#718096', // Light gray divider line
    },
    dividerText: {
        marginHorizontal: 16,
        color: '#000',
        fontWeight: '600',
        fontSize: 14,
    },
})