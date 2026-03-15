import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import styles from "./styles";

export default function Home({ navigation }: any) {

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>📚 Meus Livros Lidos</Text>

      <Text style={styles.subtitulo}>
        Bem-vindo ao seu diário de leitura!
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("NovoLivro")}
      >
        <Text style={styles.textoBotao}>Adicionar Livro</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSair}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.textoSair}>Sair</Text>
      </TouchableOpacity>

    </View>
  );
}