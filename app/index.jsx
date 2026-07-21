import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient"
import { Image } from "expo-image"
import LogoFile from '../assets/img/logo-2.png';
import { SafeAreaView } from "react-native-safe-area-context";
import { AntDesign, FontAwesome5, FontAwesome6 } from "@expo/vector-icons"
import { Link, router } from "expo-router";
export default function Index() {
  const backgroundColors = [
    "#320275ff",
    "#000"
  ]
  return (
    <LinearGradient
      colors={backgroundColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0.5 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ padding: 10 }}>
        <Image
          source={LogoFile} // Directly pass imported file or network URI string
          style={styles.logo}
          contentFit="contain" // Replaces 'resizeMode'
          transition={300}    // Smooth 300ms fade-in on load
        />
        <Text style={{ color: "#fff", fontSize: 70 }}>
          Connect friends <Text style={{ fontWeight: "bold" }}>easily & quickly</Text>
        </Text>
        <Text style={{ color: "#fff", marginTop: 10, fontWeight: "700", fontSize: 15 }}>
          Our chat app is the perfect way to stay conected with friends and family
        </Text>
        <View style={{ flexDirection: "row", gap: 10, alignItems: "center", justifyContent: "center", marginTop: 50 }}>
          <FontAwesome5 style={styles.social} name="facebook" color={"white"} size={20} />
          <AntDesign style={styles.social} name="google" color={"white"} size={20} />
          <FontAwesome6 style={styles.social} name="apple" color={"white"} size={20} />
        </View>
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.line} />
        </View>
        <View style={{ width: "100%" }}>
          <Pressable onPress={()=>router.push("/sign-up")} style={{ width: "90%", alignSelf: "center", backgroundColor:"#fff", marginTop: 20, padding: 15,borderRadius: 15 }}>
            <Text style={{textAlign:"center", fontWeight:"bold"}}>Sign up with email</Text>
          </Pressable>
        </View>
        <View style={{marginTop: 30}}>
          <Text style={{color:"#fff", textAlign:"center"}}>Existing account? <Link style={{fontWeight:"bold"}} href={"/login"}>Log in</Link></Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: "center"
  },
  social: {
    borderColor: "#fff",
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
    color: '#E2E8F0',
    fontWeight: '600',
    fontSize: 14,
  },
});