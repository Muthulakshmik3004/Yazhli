import { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import BACKEND_URL from "@/config";

const DARK_GREEN = "#0B3B2E";
const CREAM_BG = "#F5F0E8";
const INPUT_BORDER = "#D1D5DB";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
const validateEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
const handleSendOTP = async () => {

  if (email.trim() === "") {
    Alert.alert("Error", "Please enter your email.");
    return;
  }

  if (!validateEmail(email)) {
    Alert.alert("Invalid Email", "Please enter a valid email address.");
    return;
  }

  try {

    const response = await fetch(
      `${BACKEND_URL}/api/check-email/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
        }),
      }
    );

    const data = await response.json();

    console.log(data);

   if (data.success) {

  router.push({
    pathname: "/Pro/otp",
    params: {
      email: email,
    },
  });

} else {

  Alert.alert("Error", data.message);

}

  } catch (error) {
    console.log(error);
    Alert.alert("Error", "Server not reachable");
  }
};

  return (
    <SafeAreaView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={30}
            color={DARK_GREEN}
          />
        </TouchableOpacity>

        <Text style={styles.title}>Forgot Password</Text>

        <View style={{ width: 30 }} />
      </View>

      {/* Description */}
      <Text style={styles.description}>
        Enter your registered email address to receive an OTP.
      </Text>

      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email Address"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      {/* Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSendOTP}
      >
        <Text style={styles.buttonText}>Send OTP</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM_BG,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: DARK_GREEN,
  },

  description: {
    marginTop: 40,
    fontSize: 16,
    color: "#555",
    lineHeight: 24,
  },

  input: {
    marginTop: 35,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    borderRadius: 15,
    backgroundColor: "#fff",
    height: 60,
    paddingHorizontal: 20,
    fontSize: 16,
  },

button: {
  marginTop: 40,
  width: "70%",       // Button width
  maxWidth: 350,      // Maximum width
  alignSelf: "center",// Center align
  height: 60,
  backgroundColor: DARK_GREEN,
  borderRadius: 15,
  justifyContent: "center",
  alignItems: "center",
},

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});