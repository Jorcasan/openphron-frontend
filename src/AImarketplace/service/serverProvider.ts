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
    let response = await axios.get(serverProvider.serverUrl + "/oracle");
    console.log('getOracleList service ', response);
    
    return response.data;
  },
  getOracleById: async (id: string) => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + `/oracle/${id}`);
    return response.data;
  },
  getQuestions: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + "/question");
    return response.data;
  },
  getQuestion: async (question_id: String): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(
      serverProvider.serverUrl + "/question/" + question_id
    );
    return response.data;
  },
  getQuestionForOracle: async (oracle_id: String): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.post(
      serverProvider.serverUrl + "/question/oracle/" + oracle_id
    );
    return response.data;
  },
  getSubscriptionForUser: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + "/subscription/user");
    return response.data;
  },
  getSubscriptionForOracle: async (oracleId: String): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.post(
      serverProvider.serverUrl + "/subscription/oracle/" + oracleId
    );
    return response.data;
  },
  getSystemStats: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const response = await axios.get(`${serverProvider.serverUrl}/admin/stats`);
    return response.data;
  },
  getUserUsageData: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const response = await axios.get(`${serverProvider.serverUrl}/admin/usage`);
    return response.data;
  },
  getErrorLogs: async (): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + "/admin/errors");
    return response.data;
  },
  suspendUser: async (address: string) => {
    serverProvider.setAuthentication();
    let response = await axios.post(serverProvider.serverUrl + "/admin/user/suspend", { address });
    return response.data;
  },
  extendUserSubscription: async (address: string, days: number) => {
    serverProvider.setAuthentication();
    let response = await axios.post(serverProvider.serverUrl + "/admin/user/extend", { address, days });
    return response.data;
  },
  addUserTokens: async (address: string, amount: number) => {
    serverProvider.setAuthentication();
    let response = await axios.post(serverProvider.serverUrl + "/admin/user/tokens/add", { address, amount });
    return response.data;
  },
  getErrorStats: async (): Promise<any> => {
    if (!serverProvider.setAuthentication()) {
      throw new Error("Authentication failed");
    }
    const response = await axios.get(`${serverProvider.serverUrl}/admin/error-stats`);
    return response.data;
  },
  getCompileErrors: async (timeRange: string): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + "/admin/compile-errors", {
      params: { timeRange }
    });
    return response.data;
  },
  getTestErrors: async (timeRange: string): Promise<any> => {
    serverProvider.setAuthentication();
    let response = await axios.get(serverProvider.serverUrl + "/admin/test-errors", {
      params: { timeRange }
    });
    return response.data;
  }
};

export default serverProvider;