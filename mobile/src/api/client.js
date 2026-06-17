import axios from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';

const getBaseUrl = () => {
  // Auto-detect: Expo dev server always runs on the same machine as the backend.
  // Extract the host IP from whichever manifest field is populated in this SDK version.
  const debuggerHost =
    Constants.expoGoConfig?.debuggerHost ||
    Constants.manifest?.debuggerHost ||
    Constants.manifest2?.extra?.expoGo?.debuggerHost;

  if (debuggerHost) {
    const host = debuggerHost.split(':')[0];
    return `http://${host}:3001/api`;
  }

  // Fallback: paste your Mac's Wi-Fi IP here (shown in Metro as "exp://x.x.x.x:8081")
  return 'http://192.168.0.104:3001/api';
};

const client = axios.create({ baseURL: getBaseUrl() });

client.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('auth_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default client;
