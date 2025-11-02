import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";

export default function EditProfile() {
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [idade, setIdade] = useState("");
  const [instituicao, setInstituicao] = useState("");
  const [curso, setCurso] = useState("");
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      const data = await AsyncStorage.getItem("userProfile");
      if (data) {
        const parsed = JSON.parse(data);
        setNome(parsed.nome || "");
        setSobrenome(parsed.sobrenome || "");
        setIdade(parsed.idade || "");
        setInstituicao(parsed.instituicao || "");
        setCurso(parsed.curso || "");
      }
    };
    loadData();
  }, []);

  const handleSave = async () => {
    const profile = { nome, sobrenome, idade, instituicao, curso };
    await AsyncStorage.setItem("userProfile", JSON.stringify(profile));
    router.back(); // volta para a tela anterior
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Editar Perfil</Text>

      <TextInput placeholder="Nome" value={nome} onChangeText={setNome} style={styles.input} />
      <TextInput placeholder="Sobrenome" value={sobrenome} onChangeText={setSobrenome} style={styles.input} />
      <TextInput placeholder="Idade" value={idade} onChangeText={setIdade} keyboardType="numeric" style={styles.input} />
      <TextInput placeholder="Instituição" value={instituicao} onChangeText={setInstituicao} style={styles.input} />
      <TextInput placeholder="Curso" value={curso} onChangeText={setCurso} style={styles.input} />

      <View style={styles.buttons}>
        <Button title="Salvar" onPress={handleSave} />
        <Button title="Cancelar" color="#e74c3c" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#F9FAFB" },
  title: { fontSize: 26, fontWeight: "bold", color: "#2C3E50", marginBottom: 20, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#BDC3C7",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  buttons: { marginTop: 10 },
});
