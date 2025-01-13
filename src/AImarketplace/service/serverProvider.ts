import axios from "axios";
import { config } from "../../config";

const serverProvider = {
    serverUrl: config.server,

    getOracleList: async (): Promise<any> => {
        let res = await axios.get(serverProvider.serverUrl + "/oracle");
        return res.data;
    },
    getOracleById: async (id) => {
        let res = await axios.get(serverProvider.serverUrl + `/oracle/${id}`)
    },
    getQuestions: async (): Promise<any> => {
        let res = await axios.get(serverProvider.serverUrl + "/question");
        return res.data;
    },
    getQuestion: async (question_id: String): Promise<any> => {
        let res = await axios.get(serverProvider.serverUrl + "/question/" + question_id);
        return res.data;
    },
    getQuestionForOracle: async (oracle_id: String): Promise<any> => {
        let res = await axios.post(serverProvider.serverUrl + "/question/oracle/" + oracle_id);
        return res.data;
    },
    getSubscriptionForUser: async (userAddress: String): Promise<any> => {
        console.log("frontend", userAddress)
        let res = await axios.get(serverProvider.serverUrl + "/subscription/user/" + userAddress);
        return res.data;
    },
    getSubscriptionForOracle: async (oracleId: String): Promise<any> => {
        let res = await axios.post(serverProvider.serverUrl + "/subscription/oracle/" + oracleId);
        return res.data;
    }
}

export default serverProvider;