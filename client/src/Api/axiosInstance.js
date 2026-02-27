import axios from 'axios';

// Create a custom instance of axios
const axiosInstance = axios.create({
  baseURL: 'http://localhost:3002', // This is your "home address"
  timeout: 5000, // Stop trying after 5 seconds
});

export default axiosInstance;
