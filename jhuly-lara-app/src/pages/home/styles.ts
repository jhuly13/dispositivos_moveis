import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
    backgroundColor: "#f5f5f5"
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10
  },

  subtitulo: {
    fontSize: 16,
    color: "#555",
    marginBottom: 40
  },

  botao: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
    marginBottom: 15
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  botaoSair: {
    padding: 12
  },

  textoSair: {
    color: "#d11a2a",
    fontWeight: "bold"
  }

});

export default styles;