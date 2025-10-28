const API_URL = import.meta.env.VITE_API_URL;

import axios from "axios";

export const createBudget = async (budgetData: {
  name: string;
  song: { name: string; singer?: string; link?: string };
  pageIds: string[];
}) => {
  const response = await axios.post(`${API_URL}/budget`, budgetData);
  return response.data;
};

export const getBudgets = async () => {
  const response = await axios.get(`${API_URL}/budget`);
  return response.data;
};

export const getBudgetById = async (id: string) => {
  const response = await axios.get(`${API_URL}/budget/${id}`);
  return response.data;
};
