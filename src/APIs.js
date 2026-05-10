import axios from "axios";
import { BASE_URL } from "./constanst";

export const searchEmployee = async (payload) => {
  
  try {
    const response = await axios.post(`${BASE_URL}/search`, payload);
    console.log("Search API: ", response.data);
    return response.data;
  } catch (error) {
    console.error("error while getting data", error);
    throw error;
  }
};

export const getEmployeeDetails = async () => {
  try {
    const response = await axios.get(`${BASE_URL}`);
    console.log("Employee Details API: ", response.data);
    return response.data;
  } catch (error) {
    console.error("error while getting data", error);
    throw error;
  }
};

export const addEmployeeDetails = async (payload) => {
  try{
    const response = await axios.post(`${BASE_URL}/createEmployee`,payload)
    return response.data;
  }
  catch (error) {
    console.error("error while getting data", error);
    throw error;
  }
}

export const updateEmployeeDetails = async(id, payload) =>{
  try{
    console.log(`Sending PUT request to: ${BASE_URL}/${id} with payload:`, payload);
    const response = await axios.put(`${BASE_URL}/${id}`,payload);
    console.log("UPDATE API Response:", response);
    return response.data;
  }
  catch(error){
    console.error("UPDATE API Error:", error.response?.data || error.message);
    throw error;
  }
}

export const deleteEmployeeDetails = async(id) => {
  try{
    const response = await axios.delete(`${BASE_URL}/${id}`);
    return response.data;
  }
  catch(error){
    console.error("error while getting data", error);
    throw error;
  }
}

