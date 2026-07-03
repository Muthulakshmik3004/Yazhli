import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { Image } from "react-native";
import axios from "axios";
import BACKEND_URL from "@/config";

const DARK_GREEN = "#083C2D";
const BG = "#F8F6F1";
const BORDER = "#BDBDBD";

export default function PunchInScreen() {
const [photo, setPhoto] = useState<string | null>(null);  const [name, setName] = useState("");
  const [roll, setRoll] = useState("");
const openCamera = async () => {
  const { status } = await ImagePicker.requestCameraPermissionsAsync();

  if (status !== "granted") {
    Alert.alert("Permission Denied", "Camera permission is required.");
    return;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: false,
    quality: 0.8,
  });

  console.log(result);

  if (!result.canceled) {
    const imageUri = result.assets[0].uri;
    setPhoto(imageUri);
  }
};

 const handlePunch = async () => {

  if (!photo) {
    Alert.alert("Error", "Please capture photo");
    return;
  }

  if (!name.trim()) {
    Alert.alert("Error", "Enter Name");
    return;
  }

  if (!roll.trim()) {
    Alert.alert("Error", "Enter Designation");
    return;
  }

  const formData = new FormData();

  formData.append("name", name);
  formData.append("designation", roll);

  formData.append("photo", {
    uri: photo,
    name: "photo.jpg",
    type: "image/jpeg",
  } as any);

  try {

    const response = await axios.post(
      `${BACKEND_URL}/api/punchin/`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.data.success) {

      Alert.alert("Success", "Punch In Successful");

      setName("");
      setRoll("");
      setPhoto(null);
 router.replace("/Pro/home");
    } else {

      Alert.alert("Error", response.data.message);

    }

  } catch (error) {

    console.log(error);

    Alert.alert("Error", "Server Connection Failed");

  }

};

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}

      <View style={styles.header}>
<TouchableOpacity onPress={() => router.replace("/Pro")}>          
    <Ionicons
            name="chevron-back"
            size={32}
            color={DARK_GREEN}
          />
        </TouchableOpacity>

        <Text style={styles.title}>Punch In</Text>

        <View style={{ width: 32 }} />
      </View>

      {/* Photo */}

      <Text style={styles.label}>Click Your Photo</Text>
<TouchableOpacity
  style={styles.cameraBox}
  onPress={openCamera}
>
 {photo ? (
  <Image
    source={{ uri: photo }}
    resizeMode="contain"
    style={{
      width: "100%",
      height: "100%",
      borderRadius: 20,
    }}
  />
) : (
  <Ionicons
    name="camera"
    size={46}
    color={DARK_GREEN}
  />
)}
</TouchableOpacity>
      {/* Name */}

      <TextInput
        placeholder="Name"
        placeholderTextColor={DARK_GREEN}
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      {/* Roll */}

      <TextInput
        placeholder="Roll"
        placeholderTextColor={DARK_GREEN}
        style={styles.input}
        value={roll}
        onChangeText={setRoll}
      />

      {/* Finger */}

      <View style={styles.fingerContainer}>
        <MaterialCommunityIcons
          name="fingerprint"
          size={70}
          color={DARK_GREEN}
        />
      </View>

      {/* Button */}

      <TouchableOpacity
        style={styles.button}
        onPress={handlePunch}
      >
        <Text style={styles.buttonText}>
          Punch In
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6F1",
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#083C2D",
  },

  label: {
    marginTop: 35,
    fontSize: 18,
    color: "#083C2D",
    fontWeight: "500",
  },

cameraBox: {
  marginTop: 18,
  height: 280,
  borderWidth: 1,
  borderColor: "#BDBDBD",
  borderRadius: 20,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#fff",
  overflow: "hidden",
},

  input: {
    marginTop: 22,
    height: 60,
    borderWidth: 1,
    borderColor: "#BDBDBD",
    borderRadius: 18,
    paddingHorizontal: 18,
    fontSize: 18,
    color: "#083C2D",
    backgroundColor: "#fff",
  },

  fingerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  button: {
    height: 60,
    borderRadius: 18,
    backgroundColor: "#083C2D",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 25,
  },

  buttonText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
previewImage: {
    width: "100%",
    height: "100%",
}
});