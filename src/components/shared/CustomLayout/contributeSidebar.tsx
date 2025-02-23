import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { KeyOutlined } from "@mui/icons-material";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAccount } from "wagmi";

import { Button } from "../../../components/ui/button";
import phronEyeSrc from "../../../assets/phron-eye.png";
import useOracles from "AImarketplace/hooks/useOracles";
import { styledString } from "AImarketplace/utils";
import useOracle from "AImarketplace/hooks/useOracle";

const ContributeSideBar = () => {
    const { address } = useAccount();
    const navigator = useNavigate();
    const { changeOracleId, oracleId } = useOracle() as UseOracleReturn;
    const { oracles } = useOracles();
    const [flag, setFlag] = useState(0);

    const userOracles = oracles.filter((item) => item.owner === address);

    const changeOracle = (id: string | null) => {
        navigator('/contribute');
        changeOracleId(id);
    };


    useEffect(() => {
        if (userOracles.length > 0 && flag === 0) {
            changeOracleId(userOracles[0].id);
            setFlag(1);
        }
    }, [userOracles, flag, oracleId]);

    return (
        <div id="contribute-sidebar"
            className="p-5 bg-white rounded-2xl lg:flex flex-col justify-center">
            <div>
                <div className="flex items-center gap-2 mb-4">
                    <img
                        src={phronEyeSrc}
                        alt="phron icon"
                        width={14}
                        height={14}
                        className="object-contain invert"
                    />
                    <h2 className="text-lg font-semibold">Contribute</h2>
                </div>

                <div className="overflow-auto max-h-[41vh] space-y-3 scrollbar-hide">

                </div>
            </div>
            <Button className="mt-4" variant="outline" asChild>
                <Link to='/apikey'>
                    <KeyOutlined className="mr-2 w-4 h-4" />
                    Get API key
                </Link>
            </Button>
            <div className="overflow-auto max-h-[41vh] space-y-3 scrollbar-hide">
                {userOracles.length > 0 ? (
                    userOracles.map((oracle, index) => (
                        <div
                            key={index}
                            className={`w-full flex justify-between text-center items-center py-1 px-2 rounded-lg transition-colors duration-200 ${oracleId === userOracles[index].id ? "bg-blue-100" : "hover:bg-gray-100"
                                }`}
                        >
                            <div
                                onClick={() => changeOracle(oracle.id)}
                                className={`overflow-hidden whitespace-nowrap text-ellipsis flex-grow cursor-pointer text-sm ${oracleId === userOracles[index].id ? "font-bold" : ""
                                    }`}
                            >
                                {styledString(oracle.name)}
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-sm mt-3 opacity-70">No Oracles found</p>
                )}
            </div>
            <Button className="mt-auto" variant="outline" onClick={() => changeOracle(null)} asChild>
                <Link to="/contribute">
                    <Plus className="mr-2 w-4 h-4" />
                    Add New Oracle
                </Link>
            </Button>
        </div>
    )
}

export default ContributeSideBar