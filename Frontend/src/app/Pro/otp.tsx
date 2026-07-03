import { useState, useEffect } from "react";

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import BACKEND_URL from "@/config";

const DARK_GREEN = "#0B3B2E";
const CREAM_BG = "#F5F0E8";
const INPUT_BORDER = "#D1D5DB";

export default function OTP() {
  const { email } = useLocalSearchParams();
console.log("OTP Page Email:", email);
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(60);
const [canResend, setCanResend] = useState(false);
useEffect(() => {
  if (seconds <= 0) {
    setCanResend(true);
    return;
  }

  const timer = setTimeout(() => {
    setSeconds((prev) => prev - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [seconds]);
  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP");
      return;
    }

    try {
      const response = await fetch(
        `${BACKEND_URL}/api/verify-otp/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            otp: otp,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        Alert.alert("Success", "OTP Verified");

router.push({
  pathname: "/Pro/resetpassword",
  params: {
    email: email,
  },
});  
 } else {
        Alert.alert("Failed", data.message);
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Server not reachable");
    }
  };
const handleResendOTP = async () => {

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

    if (data.success) {

      Alert.alert("Success", "OTP Sent Successfully");

      setSeconds(60);
      setCanResend(false);

    } else {

      Alert.alert("Failed", data.message);

    }

  } catch (error) {

    Alert.alert("Error", "Server not reachable");

  }

};
  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Ionicons
          name="chevron-back"
          size={30}
          color={DARK_GREEN}
        />
      </TouchableOpacity>

      {/* Heading */}

      <Text style={styles.heading}>Verify OTP</Text>

      <Text style={styles.subHeading}>
        Enter the 6-digit OTP sent to
      </Text>

      <Text style={styles.email}>{email}</Text>

      {/* OTP */}

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
      />

      {/* Verify */}

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerifyOTP}
      >
        <Text style={styles.buttonText}>
          Verify OTP
        </Text>
      </TouchableOpacity>

      {/* Resend */}

<View>

  <Text style={styles.timer}>
    {seconds > 0
      ? `00:${seconds.toString().padStart(2, "0")}`
      : "OTP Expired"}
  </Text>

  <TouchableOpacity
    disabled={!canResend}
    onPress={handleResendOTP}
  >
    <Text
      style={[
        styles.resend,
        {
          color: canResend ? DARK_GREEN : "#999",
        },
      ]}
    >
      Resend OTP
    </Text>
  </TouchableOpacity>

</View>

    </SafeAreaView>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: CREAM_BG,
    padding: 25,
  },

  backButton: {
    marginTop: 10,
    width: 40,
  },

  heading: {
    fontSize: 30,
    fontWeight: "700",
    color: DARK_GREEN,
    marginTop: 40,
    textAlign: "center",
  },

  subHeading: {
    marginTop: 20,
    fontSize: 16,
    textAlign: "center",
    color: "#555",
  },

  email: {
    fontSize: 18,
    fontWeight: "600",
    color: DARK_GREEN,
    textAlign: "center",
    marginTop: 8,
  },

  input: {
    marginTop: 45,
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    backgroundColor: "#fff",
    borderRadius: 15,
    height: 60,
    paddingHorizontal: 20,
    fontSize: 20,
    textAlign: "center",
    letterSpacing: 8,
  },

button: {
  marginTop: 35,
  backgroundColor: DARK_GREEN,
  height: 60,
  width: "70%",          // Button width 70%
  borderRadius: 15,
  justifyContent: "center",
  alignItems: "center",
  alignSelf: "center",   // Center-ல் வரும்
},

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
timer: {
  marginTop: 25,
  textAlign: "center",
  fontSize: 18,
  fontWeight: "700",
  color: "#666",
},
  resend: {
    marginTop: 30,
    textAlign: "center",
    color: DARK_GREEN,
    fontSize: 16,
    fontWeight: "600",
  },

});


