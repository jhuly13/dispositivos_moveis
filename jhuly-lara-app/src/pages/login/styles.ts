import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 30,
    backgroundColor: "#f5f5f5"
  },

    logo: {
  width: 120,
  height: 120,
  alignSelf: "center",
  marginBottom: 20
},

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 40
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
  },

  botao: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },

  textoBotao: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  },

  criarConta: {
    textAlign: "center",
    marginTop: 20,
    color: "#4CAF50"
  }


});

export default styles;