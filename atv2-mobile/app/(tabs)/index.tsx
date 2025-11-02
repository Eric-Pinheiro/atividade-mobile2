import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Bem-vindo à Home!</Text>
      <Text style={styles.text}>Use as abas abaixo para navegar.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#F4F6F8" },
  title: { fontSize: 24, fontWeight: "700", color: "#2C3E50", marginBottom: 10 },
  text: { fontSize: 16, color: "#555" },
});
