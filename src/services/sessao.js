import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

async function salvarToken(valor) {
  if (Platform.OS === 'web') {
    window.sessionStorage.setItem('token', valor);
  } else {
    await SecureStore.setItemAsync('token', valor);
  }
}

export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  await salvarToken(token);
  return token;
}

// Caso seu arquivo tenha função para ler o token, deixe assim:
export async function obterToken() {
  if (Platform.OS === 'web') {
    return window.sessionStorage.getItem('token');
  }
  return await SecureStore.getItemAsync('token');
}

// Caso seu arquivo tenha função para sair/apagar o token, deixe assim:
export async function sair() {
  if (Platform.OS === 'web') {
    window.sessionStorage.removeItem('token');
  } else {
    await SecureStore.deleteItemAsync('token');
  }
}