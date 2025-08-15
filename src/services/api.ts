import axios from 'axios';
import Config from 'react-native-config';

export const Api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    'Content-Type': 'application/json',
    'Cache-Control':
      false ,
  },
  params: {
    api_key: "c306424761db07e640ac8251d0125bb1",
    language: 'en-US',
  },
});
