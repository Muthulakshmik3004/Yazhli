import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Good Morning 👋</Text>

      <Text style={styles.name}>Welcome</Text>

      <Text style={styles.subTitle}>
        Punch In Successful
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F6F1",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#083C2D",
  },

  name: {
    fontSize: 24,
    marginTop: 20,
    color: "#083C2D",
  },

  subTitle: {
    fontSize: 18,
    marginTop: 10,
    color: "green",
  },
});