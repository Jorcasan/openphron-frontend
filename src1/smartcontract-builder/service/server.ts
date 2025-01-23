import axios from "axios";
import { config } from "../../config";

console.log({config});

const serverProvider = {
    serverUrl: config.server,
    deployUrl: config.deploy,
    createContract: async (data: any) => {
        const response = await axios.post(serverProvider.serverUrl + "/contract", data);
        return response.data;
    },
    getContracts: async (address: String) => {
        const response = await axios.get(serverProvider.serverUrl + "/contract/" + address);
        return response.data;
    },
    sendMessage: async (data: any) => {
        const response = await axios.post(serverProvider.serverUrl + "/contract/message", data);
        return response.data;
    },
    saveResult: async (data: any) => {
        const response = await axios.post(serverProvider.serverUrl + "/contract/save-result", data);
        return response.data;
    },
    getWorkflows: async () => {
        const response = await axios.get(serverProvider.serverUrl + "/workflow");
        return response.data;
    },
    deleteContract: async (_id) => {
        const response = await axios.delete(serverProvider.serverUrl + `/contract/${_id}`);
        return response.data;
    },
    compileContract: async (contractCode) => {
        const response = await axios.post(serverProvider.deployUrl + "/test", {contractCode});
        return response.data;
    }
}

export default serverProvider;