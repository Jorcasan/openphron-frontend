import { useEffect, useState } from 'react';
import useSubscription from "../../hooks/useSubscription";
import Subscription from "../../components/subscription";
import './index.scss'
import { useAccount } from 'wagmi';

const Subscriptions = () => {
    const { getSubscriptionForUser } = useSubscription();
    const [subscriptions, setSubscriptions] = useState([]);
    const { address } = useAccount()

    useEffect(() => {
        const fetchSubscriptions = async () => {
            try {
                const subs = await getSubscriptionForUser();
                setSubscriptions(subs);
            } catch (error) {
                console.error("Error fetching subscriptions:", error);
            }
        };

        fetchSubscriptions();
    }, [address])

    return (
        <div className="sub-list">
            {
                subscriptions && subscriptions.length > 0
                    ? <Subs subscriptions={subscriptions} />
                    : <h1 className='no-data' >No subscriptions found.</h1>
            }
        </div>
    )
}

export const Subs = ({ subscriptions }) => {
    return (
        <table className="sub-table">
            <tr className="sub-header">
                <th>Number</th>
                <th>OracleId</th>
                <th>OracleName</th>
                <th>UserAddress</th>
                <th>UserContractId</th>
                <th>Expire</th>
            </tr>
            {subscriptions && subscriptions.length > 0 && subscriptions.map((item, index) => (
                <Subscription sub={item} key={index} index={index} />
            ))}
        </table>
    )
}

export default Subscriptions