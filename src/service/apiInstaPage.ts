const API_URL = import.meta.env.VITE_API_URL;

import axios from "axios";

export const getInstaPages = async () => {
  try {
    const response = await axios.get(`${API_URL}/insta-page`);
    if (response.status !== 200) {
      throw new Error("Failed to fetch Instagram pages");
    }

    console.log("Fetched Instagram pages successfully", response);
    return response.data;
  } catch (error) {
    console.error("Error fetching Instagram pages:", error);
    throw error;
  }
};

export const createInstaPage = async (instaPageData: {
  name: string;
  category: string;
  page_link: string;
  price: number;
}) => {
  try {
    const response = await axios.post(`${API_URL}/insta-page`, instaPageData);
    if (response.status !== 201) {
      throw new Error("Failed to create Instagram page");
    }
    console.log("Created Instagram page successfully", response);
    return response.data;
  } catch (error) {
    console.error("Error creating Instagram page:", error);
    throw error;
  }
};

export const updateInstaPage = async (
  id: string,
  instaPageData: {
    name: string;
    category: string;
    page_link: string;
    price: number;
  }
) => {
  try {
    const response = await axios.put(
      `${API_URL}/insta-page/${id}`,
      instaPageData
    );
    if (response.status !== 200) {
      throw new Error("Failed to update Instagram page");
    }
    console.log("Updated Instagram page successfully", response);
    return response.data;
  } catch (error) {
    console.error("Error updating Instagram page:", error);
    throw error;
  }
};

export const deleteInstaPage = async (id: string) => {
  try {
    const response = await axios.delete(`${API_URL}/insta-page/${id}`);
    if (response.status !== 200) {
      throw new Error("Failed to delete Instagram page");
    }
    console.log("Deleted Instagram page successfully", response);
    return response.data;
  } catch (error) {
    console.error("Error deleting Instagram page:", error);
    throw error;
  }
};
