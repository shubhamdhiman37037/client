import axios from "axios";

export const TokenGet = () => {
    const token = JSON.parse(localStorage.getItem("token"));
      if (token) {
          return token;
      } else {
          console.log("Token not found in local storage");
          return null;
      }
  }

  const getAxiosInstance = () => {   
      const token = TokenGet();
      const instance = axios.create({
        baseURL: import.meta.env.VITE_BASE_API_PATH ? import.meta.env.VITE_BASE_API_PATH : 'http://localhost:1234',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
   
      return instance;
  };
  
  export default getAxiosInstance;
