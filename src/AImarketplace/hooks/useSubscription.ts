import { useAddress } from "@thirdweb-dev/react";
import serverProvider from "../service/serverProvider";

const useSubscription = () => {
    const address = useAddress();

    const getSubscriptionForOracle = async (oracle_id: String): Promise<SubScription[]> => {
        const subscriptions = await serverProvider.getSubscriptionForOracle(oracle_id);
        return subscriptions;
    }

    const getSubscriptionForUser = async (): Promise<any> => {
        let userAddress: any = address;
        if (!userAddress) return;
        const subscriptions = await serverProvider.getSubscriptionForUser(userAddress);
        console.log(subscriptions, "get")
        return subscriptions;
    }

    return {
        getSubscriptionForOracle,
        getSubscriptionForUser
    }
}

export default useSubscription;