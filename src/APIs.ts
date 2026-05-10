// import axios from "axios";
// import { BASE_URL } from "./constanst";


// export interface searchRequest{
//     domain:string|null;
//     name:string|null;
// }

// export interface searchResponse {
//     name: string;
//   id: number;
//   email: string;
//   mobile: number;
//   domain: string;
//   position: string;
// }

// export const searchEmployee = async (payload : searchRequest): Promise<searchResponse> => {
//     try{
//         const response = await axios.post<searchResponse>(`${BASE_URL}search`, payload);
//         console.log("Search API: ",response)
//         return response.data;
//     }
//     catch(error){
//         console.error("error while getting data",error)
//         throw error;
//     }
// }



