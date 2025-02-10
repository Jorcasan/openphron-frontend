import axios from "axios";
import { config } from "../../config";

const serverProvider = {
  serverUrl: config.server,
  setAuthentication: () => {
    try {
      const address: string | null = localStorage.getItem("userAddress");
      if (!address) {
        delete axios.defaults.headers.common.authentication;
        throw new Error("User address not found!");
      }
      const signInfo: string | null = localStorage.getItem(address);
      if (!signInfo) {
        delete axios.defaults.headers.common.authentication;
        throw new Error("No signInfo found for address: " + address);
      }
      const { signature, message } = JSON.parse(signInfo);
      
      // Set authentication header
      const authData = JSON.stringify({ signature, message, address });
      axios.defaults.headers.common.authentication = authData;
      
      // Also set for this specific request
      axios.defaults.headers.common['Content-Type'] = 'application/json';
      return true;
    } catch (error: any) {
      console.error("Authentication Error:", error.message);
      return false;
    }
  },
  getOracleList: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/oracle");
    return res.data;
  },
  getOracleById: async (id: string) => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + `/oracle/${id}`);
    return res.data;
  },
  getQuestions: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/question");
    return res.data;
  },
  getQuestion: async (question_id: String): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(
      serverProvider.serverUrl + "/question/" + question_id
    );
    return res.data;
  },
  getQuestionForOracle: async (oracle_id: String): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.post(
      serverProvider.serverUrl + "/question/oracle/" + oracle_id
    );
    return res.data;
  },
  getSubscriptionForUser: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/subscription/user");
    return res.data;
  },
  getSubscriptionForOracle: async (oracleId: String): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.post(
      serverProvider.serverUrl + "/subscription/oracle/" + oracleId
    );
    return res.data;
  },
  getSystemStats: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const res = await axios.get(`${serverProvider.serverUrl}/admin/stats`);
    return res.data;
  },
  getUserUsageData: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const res = await axios.get(`${serverProvider.serverUrl}/admin/usage`);
    return res.data;
  },
  getErrorLogs: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/admin/errors");
    return res.data;
  },
  suspendUser: async (address: string) => {
    serverProvider.setAuthentication();
    let res = await axios.post(serverProvider.serverUrl + "/admin/user/suspend", { address });
    return res.data;
  },
  extendUserSubscription: async (address: string, days: number) => {
    serverProvider.setAuthentication();
    let res = await axios.post(serverProvider.serverUrl + "/admin/user/extend", { address, days });
    return res.data;
  },
  addUserTokens: async (address: string, amount: number) => {
    serverProvider.setAuthentication();
    let res = await axios.post(serverProvider.serverUrl + "/admin/user/tokens/add", { address, amount });
    return res.data;
  },
  getErrorStats: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const res = await axios.get(`${serverProvider.serverUrl}/admin/error-stats`);
    return res.data;
  },
  getCompileErrors: async (timeRange: string): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/admin/compile-errors", {
      params: { timeRange }
    });
    return res.data;
  },
  getTestErrors: async (timeRange: string): Promise<any> => {
    serverProvider.setAuthentication();
    let res = await axios.get(serverProvider.serverUrl + "/admin/test-errors", {
      params: { timeRange }
    });
    return res.data;
  }
};

export default serverProvider;