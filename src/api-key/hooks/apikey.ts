import { useContext } from "react";

import { ApikeyContext } from "../context";
import apikeyService from "../service";

const useAPIkey = () => {
    const { state, update } = useContext(ApikeyContext) as any;

    const getAPIkeys = async () => {
        const result = await apikeyService.getAPIkeys();
        console.log("result", result)
        if (!result.status) return;
        update({ apiKeys: result.data })
    }


    const createAPIkey = async (apiName: string) => {
        const result = await apikeyService.createAPIkey(apiName);
        if (!result.status) return;
        _addApiKey(result.data)
        console.log("state", state)
    }

    const deleteAPIkey = async (apiKey: string) => {
        const result = await apikeyService.deleteAPIkey(apiKey)
        if (!result.status) return;
        _removeApiKey(apiKey);
    }

    const _addApiKey = (apiKey: string) => {
        update({ apiKeys: [...state.apiKeys, apiKey] })
    }

    const _removeApiKey = (apiKey: string) => {
        update({ apiKeys: state.apiKeys.filter((item: any) => item.apiKey !== apiKey) })
    }

    return {
        apiKeys: state.apiKeys,
        getAPIkeys,
        createAPIkey,
        deleteAPIkey
    }
}

export default useAPIkey;