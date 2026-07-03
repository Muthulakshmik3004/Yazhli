import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { Spacing } from "@/constants/theme";
import { router } from "expo-router";
import BACKEND_URL from "@/config";

const DARK_GREEN = "#0B3B2E";
const CREAM_BG = "#F5F0E8";
const INPUT_BORDER = "#D1D5DB";
const PLACEHOLDER_COLOR = "#6B7280";

export default function HomeScreen() {
  const [selectedRole, setSelectedRole] = useState<
    "HR" | "Manager" | "PRO"
  >("PRO");

  const [employeeId, setEmployeeId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/api/login/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: employeeId,
            password: password,
          }),
        }
      );

      const data = await response.json();

if (data.success) {
  console.log(data.role);

  router.replace("/Pro/punching");
} else {
  Alert.alert("Failed", data.message);
}
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Server not reachable");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image
          source={require("@/assets/YAZHLI.ICON.svg")}
          style={styles.logo}
          contentFit="contain"
        />

        <Text style={styles.heading}>Login</Text>

        <View style={styles.roleSelector}>
          {(["HR", "Manager", "PRO"] as const).map((role) => {
            const isSelected = selectedRole === role;

            return (
              <TouchableOpacity
                key={role}
                onPress={() => setSelectedRole(role)}
                style={[
                  styles.roleTab,
                  isSelected
                    ? styles.roleTabActive
                    : styles.roleTabInactive,
                ]}
              >
                <Text
                  style={[
                    styles.roleTabText,
                    isSelected
                      ? styles.roleTabTextActive
                      : styles.roleTabTextInactive,
                  ]}
                >
                  {role}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Employee ID */}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Employee ID"
            placeholderTextColor={PLACEHOLDER_COLOR}
            value={employeeId}
            onChangeText={setEmployeeId}
          />
        </View>

        {/* Password */}

        <View style={styles.passwordContainer}>
          <View style={styles.passwordInputWrapper}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Password"
              placeholderTextColor={PLACEHOLDER_COLOR}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              <Ionicons
                name={showPassword ? "eye-off" : "eye"}
                size={22}
                color="#666"
              />
            </TouchableOpacity>
          </View>
        </View>
{/* Forgot Password */}

<TouchableOpacity
  onPress={() => router.push("/Pro/forgotpassword")}
>
  <Text style={styles.forgotPasswordText}>
    Forgot Password?
  </Text>
</TouchableOpacity>

{/* Login Button */}

<TouchableOpacity
  style={styles.loginButton}
  onPress={handleLogin}
>
  <Text style={styles.loginButtonText}>Login</Text>
</TouchableOpacity>
        {/* Login Button */}

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
        >
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: CREAM_BG,
  },

  container: {
    flex: 1,
    backgroundColor: CREAM_BG,
    alignItems: "center",
    paddingHorizontal: Spacing.four,
    paddingTop: Platform.select({
      ios: 60,
      android: 50,
      default: 60,
    }),
    gap: Spacing.three,
  },

  logo: {
    width: 220,
    height: 80,
    marginBottom: Spacing.five,
  },

  heading: {
    fontSize: 26,
    fontWeight: "700",
    color: DARK_GREEN,
    letterSpacing: 1,
    marginBottom: Spacing.six,
  },
forgotPasswordButton: {
  width: "100%",
  maxWidth: 360,
  alignItems: "flex-end",
  marginTop: 12,
},

forgotPasswordText: {
  color: DARK_GREEN,
  fontSize: 15,
  fontWeight: "600",
},
  roleSelector: {
    flexDirection: "row",
    backgroundColor: DARK_GREEN,
    borderRadius: 30,
    padding: 4,
    width: "100%",
    maxWidth: 360,
    height: 60,
    marginTop: Spacing.four,
  },

  roleTab: {
    flex: 1,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
  },

  roleTabActive: {
    backgroundColor: "#fff",
  },

  roleTabInactive: {
    backgroundColor: "transparent",
  },

  roleTabText: {
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 1,
  },

  roleTabTextActive: {
    color: DARK_GREEN,
  },

  roleTabTextInactive: {
    color: "#fff",
  },

  inputContainer: {
    width: "100%",
    maxWidth: 360,
    marginTop: Spacing.six,
  },

  input: {
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    borderRadius: 16,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    fontSize: 16,
    color: DARK_GREEN,
    height: 60,
  },

  passwordContainer: {
    width: "100%",
    maxWidth: 360,
    marginTop: Spacing.four,
  },

  passwordInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: INPUT_BORDER,
    borderRadius: 16,
    backgroundColor: "#fff",
    height: 60,
  },

  passwordInput: {
    flex: 1,
    paddingHorizontal: 20,
    fontSize: 16,
    color: DARK_GREEN,
  },

  eyeButton: {
    paddingHorizontal: 18,
  },

  loginButton: {
    width: "100%",
    maxWidth: 360,
    height: 60,
    marginTop: Spacing.six,
    backgroundColor: DARK_GREEN,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  loginButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});