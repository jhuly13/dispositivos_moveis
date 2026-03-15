import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function NovoLivro({ navigation }: any) {

  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [nota, setNota] = useState("");

  const salvarLivro = () => {
    console.log("Título:", titulo);
    console.log("Autor:", autor);
    console.log("Nota:", nota);

    navigation.goBack();
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>📚 Novo Livro</Text>

      <TextInput
        style={styles.input}
        placeholder="Título do livro"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        style={styles.input}
        placeholder="Autor do livro"
        value={autor}
        onChangeText={setAutor}
      />

      <TextInput
        style={styles.input}
        placeholder="Nota (1 a 5)"
        value={nota}
        onChangeText={setNota}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botao} onPress={salvarLivro}>
        <Text style={styles.textoBotao}>Salvar Livro</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.voltar}>Cancelar</Text>
      </TouchableOpacity>

    </View>
  );
}