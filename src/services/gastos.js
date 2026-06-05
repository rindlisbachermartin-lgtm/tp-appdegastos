import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getGastos = async () => {
  const response = await api.get('/expenses');
  return response.data;
};

export const createGasto = async (gasto) => {
  const response = await api.post('/expenses', gasto);
  return response.data;
};

export const updateGasto = async (id, gasto) => {
  const response = await api.put(`/expenses/${id}`, gasto);
  return response.data;
};

export const deleteGasto = async (id) => {
  await api.delete(`/expenses/${id}`);
};

export const getCategorias = async () => {
  const response = await api.get('/categories');
  return response.data;
};
