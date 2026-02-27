// client/src/Api/fetchData.js
import axiosInstance from './axiosInstance';

const fetchData = async (url, params = {}) => {
  try {
    // Because of baseURL, 'url' can now just be '/product'
    const response = await axiosInstance.get(url, { params });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Something went wrong');
  }
};

export default fetchData;
