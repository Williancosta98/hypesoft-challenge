import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:5284/api', // Verifique se é 5284 ou se o terminal mostrou outra porta
});