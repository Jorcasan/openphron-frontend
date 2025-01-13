import { useAddress } from "@thirdweb-dev/react";
import React, { useEffect, useMemo, useState } from "react";
import useSubscription from "../../hooks/useSubscription";
import Oracle from "../../components/oracle";
import { Preview } from "@mui/icons-material";
import Subscription from "../../components/subscription";
import "./index.scss";
import useOracles from "../../hooks/useOracles";
import Header from "../../../smartcontract-builder/components/header";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";

const styles: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "start",
};

const Subscriptions = () => {
  const { getSubscriptionForUser } = useSubscription();
  const [subscriptions, setSubscriptions] = useState([]);
  const address = useAddress();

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
  }, [address]);
  console.log("subb", subscriptions);

  return (
    <div className="w-full">
      <Header />
      <div className="container mt-10 glassy-background !border-none rounded-lg pb-4">
        <Table>
          <TableCaption
            className={`${subscriptions.length === 0 ? "py-10" : ""}`}
          >
            A list of your subscription.
          </TableCaption>
          <TableHeader className="bg-primary/80">
            <TableRow className="theme-gradient">
              <TableHead className="font-light tracking-wider py-4 uppercase text-white rounded-tl-lg pl-6">
                Number
              </TableHead>
              <TableHead className="font-light tracking-wider py-4 uppercase text-white">
                Oracle Id
              </TableHead>
              <TableHead className="font-light tracking-wider py-4 uppercase text-white">
                Oracle Name
              </TableHead>
              <TableHead className="font-light tracking-wider py-4 uppercase text-white">
                User Address
              </TableHead>
              <TableHead className="font-light tracking-wider py-4 uppercase text-white">
                User Contract Id
              </TableHead>
              <TableHead className="font-light tracking-wider py-4 uppercase text-white rounded-tr-lg pr-6">
                Expire
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions &&
              subscriptions.length > 0 &&
              subscriptions.map((item, index) => (
                <Subscription sub={item} key={index} index={index} />
              ))}
          </TableBody>
        </Table>
      </div>
      {/* <div className="" style={styles}>
        <table className="sub-table">
          <tr className="sub-header">
            <th>Number</th>
            <th>OracleId</th>
            <th>OracleName</th>
            <th>UserAddress</th>
            <th>UserContractId</th>
            <th>Expire</th>
          </tr>
          {subscriptions &&
            subscriptions.length > 0 &&
            subscriptions.map((item, index) => (
              <Subscription sub={item} key={index} index={index} />
            ))}
        </table>
      </div> */}
    </div>
  );
};

const temp = [
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "22",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "23",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "24",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "25",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "26",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "27",
    expire: "true",
  },
  {
    user: "aasdfsdfsdafa",
    userContract: "6+5+58+58+58+58+",
    oracleId: "28",
    expire: "true",
  },
];
export default Subscriptions;
