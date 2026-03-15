import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Login from './src/pages/login';
import { NavigationContainer } from '@react-navigation/native';
import Cadastro from "./src/pages/cadastro";
import Home from "./src/pages/home";
import NovoLivro from "./src/pages/novoLivro";
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
   <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen 
          name="Login" 
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Cadastro" 
          component={Cadastro}
          options={{ title: "Criar Conta" }}
        />

        <Stack.Screen
          name="Home"
          component={Home}
          options={{ title: "Início" }}
        />

        <Stack.Screen
          name="NovoLivro"
          component={NovoLivro}
          options={{ title: "Novo Livro" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
