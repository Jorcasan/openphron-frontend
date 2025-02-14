import axios from "axios"

const baseUrl = process.env.REACT_APP_SERVER_URL;

const apikeyService = {
    getAPIkey: async (address: any) => {
        const response = await axios.get(`${baseUrl}/api/` + address)
        return response.data;
    },
    createAPIkey: async (apiName: string, address: any) => {
        const data = { apiName, address };
        const response = await axios.post(`${baseUrl}/api/create`, data)
        return response.data;
    },
    deleteAPIkey: async (apiName: string, address: any) => {
        const data = { apiName, address };
        const response = await axios.post(`${baseUrl}/api/delete`, data)
        return response.data;
    }
}

export default apikeyService;