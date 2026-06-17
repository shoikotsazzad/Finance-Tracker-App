import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

// Automatically figure out which IP the backend is on.
// Expo dev server runs on the same machine as the backend,
// so we extract the host from the Expo manifest at runtime.
const getBaseUrl = () => {
  const debuggerHost =
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost ||
    Constants.manifest?.debuggerHost;

  if (debuggerHost) {
    const host = debuggerHost.split(':')[0];
    return `http://${host}:3001/api`;
  }
  // Fallback for iOS simulator
  return 'http://localhost:3001/api';
};

const client = axios.create({ baseURL: getBaseUrl() });

client.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default client;
