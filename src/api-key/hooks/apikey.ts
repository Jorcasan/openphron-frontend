import { useAccount } from "wagmi";
import apikeyService from "../service";
import { useContext } from "react";
import { ApikeyContext } from "../context";

const useAPIkey = () => {
    const { address } = useAccount();
    const { update } = useContext(ApikeyContext);

    const getAPIkey = async () => {
        const apikeys = await apikeyService.getAPIkey(address)
        update({ apikeys })
    }

    const createAPIkey = async (apiName: string) => {
        const result = await apikeyService.createAPIkey(apiName, address)
        console.log('createAPIkey result: ', result)
    }

    const deleteAPIkey = async (apiName: string) => {
        const result = await apikeyService.deleteAPIkey(apiName, address)
        console.log('deleteAPIkey result: ', result);
    }

    return {
        getAPIkey,
        createAPIkey,
        deleteAPIkey
    }
}

export default useAPIkey;