import { useAddress } from "@thirdweb-dev/react";
import React, { useEffect, useMemo, useState } from 'react';
import useSubscription from "../../hooks/useSubscription";
import Oracle from "../../components/oracle";
import { Preview } from "@mui/icons-material";
import Subscription from "../../components/subscription";
import './index.scss'
import useOracles from "../../hooks/useOracles";

const styles: React.CSSProperties = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "start",
}

const Subscriptions = () => {
    const { getSubscriptionForUser } = useSubscription();
    const [subscriptions, setSubscriptions] = useState([]);
    const address = useAddress()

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
    console.log("subb", subscriptions)


    return (
        <div className="sub-list" style={styles}>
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
        </div>
    )
}


const temp = [
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "22",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "23",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "24",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "25",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "26",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "27",
        expire: "true"
    },
    {
        user: "aasdfsdfsdafa",
        userContract: "6+5+58+58+58+58+",
        oracleId: "28",
        expire: "true"
    },
]
export default Subscriptions