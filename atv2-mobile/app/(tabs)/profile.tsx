import { View, Text, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const [profile, setProfile] = useState<any>({});
  const router = useRouter();

  useEffect(() => {
    const loadProfile = async () => {
      const data = await AsyncStorage.getItem("userProfile");
      if (data) setProfile(JSON.parse(data));
    };
    loadProfile();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      {profile.nome ? (
        <>
          <Text style={styles.text}>Nome: {profile.nome}</Text>
          <Text style={styles.text}>Sobrenome: {profile.sobrenome}</Text>
          <Text style={styles.text}>Idade: {profile.idade}</Text>
          <Text style={styles.text}>Instituição: {profile.instituicao}</Text>
          <Text style={styles.text}>Curso: {profile.curso}</Text>
        </>
      ) : (
        <Text style={styles.text}>Nenhum dado cadastrado.</Text>
      )}
      <Button title="Editar Perfil" onPress={() => router.push("/modals/edit-profile")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#ECF0F1" },
  title: { fontSize: 28, fontWeight: "bold", color: "#2C3E50", marginBottom: 20 },
  text: { fontSize: 18, color: "#34495E", marginBottom: 5 },
});
