import React, { useState } from "react";
import styles from "./styles";
import { Image } from "react-native";

import{
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function Login({ navigation }: any){

    const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const fazerLogin = () => {
    console.log("Email:", email);
    console.log("Senha:", senha);
    navigation.navigate("Home");
  };

  return (
    <View style={styles.container}>

    <Image
        source={require("../../assets/pagina-de-login.png")}
        style={styles.logo}/>
      
      <Text style={styles.titulo}>Diário de Leitura</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seu email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.botao} onPress={fazerLogin}>
        <Text style={styles.textoBotao}>Entrar</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("Cadastro") }>
        <Text style={styles.criarConta}>Criar nova conta</Text>
      </TouchableOpacity>

    </View>
);}