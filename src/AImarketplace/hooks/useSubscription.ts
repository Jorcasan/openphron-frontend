import { useAccount } from "wagmi";
import serverProvider from "../service/serverProvider";

const useSubscription = () => {
    const { address } = useAccount();

    const getSubscriptionForOracle = async (oracle_id: String): Promise<SubScription[] | any> => {
        try{
            const subscriptions = await serverProvider.getSubscriptionForOracle(oracle_id);
            if(subscriptions.verifyError)  throw new  Error(subscriptions.verifyError);
            return subscriptions;
        }catch(error: any){
            console.log("getSubscriptionForOracleError: ", error.message);
        }
    }

    const getSubscriptionForUser = async (): Promise<any> => {
        try {

            let userAddress: any = address;
            if (!userAddress) return;
            const subscriptions = await serverProvider.getSubscriptionForUser(userAddress);
            if(subscriptions.verifyError)  throw new  Error(subscriptions.verifyError);
            return subscriptions;
        } catch (error: any) {
            console.log("getSubscriptionForUserError: ", error.message);
        }
    }

    return {
        getSubscriptionForOracle,
        getSubscriptionForUser
    }
}

export default useSubscription;