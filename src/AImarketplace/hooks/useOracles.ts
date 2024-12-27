import { useSigner } from "@thirdweb-dev/react";
import { useGlobalContext } from "../context";
import { marketplaceContract } from "../blockchain";
import serverProvider from "../service/serverProvider";
import { ethers } from "ethers";



const useOracles = () => {
    const { state, update } = useGlobalContext() as OracleContextValue;
    const signer = useSigner();

    const updateOracle = async (): Promise<void> => {
        try {
            const oracles = await serverProvider.getOracleList();
            console.log('Fetched oracles:', oracles);
            update({ oracles });
            return oracles;
        } catch (error) {
            console.error("Error fetching oracles:", error);
            update({ oracles: [] });
        }
    };

    const updateSomeOracle = async () => {
        try {
            const len = 10;
            const oracles = await serverProvider.getOracleList();
            if (oracles.length <= len) {
                update({ someOracles: oracles });
                return;
            }
            let someOracles = oracles.slice(len * (-1));
            update({ someOracles });
            return;
        } catch (error) {
            console.log("Update some oracle error", error)
        }
    }

    const createOracle = async ({ name, description, price }: { name: string; description: string; price: string }): Promise<void> => {
        if (!signer) {
            console.error("Signer is not available");
            return;
        }

        try {
            const tx = await marketplaceContract.connect(signer).createOracle(
                name,
                description,
                ethers.utils.parseUnits(price)
            );
            await tx.wait();
            await updateOracle();
            console.log("Oracle created successfully.");
        } catch (error) {
            console.error("Error creating oracle:", error);
        }
    };

    const getOracleById = async (oracleId: string) => {
        const oracle = await serverProvider.getOracleById(oracleId);
        return oracle;
    }

    return {
        oracles: state.oracles,
        someOracles: state.someOracles,
        updateOracle,
        createOracle,
        getOracleById,
        updateSomeOracle
    };
};

export default useOracles;
