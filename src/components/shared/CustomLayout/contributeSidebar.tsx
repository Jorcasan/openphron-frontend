import { Link } from "react-router-dom";

import { KeyOutlined } from "@mui/icons-material";

import { Button } from "../../../components/ui/button";
import phronEyeSrc from "../../../assets/phron-eye.png";

const ContributeSideBar = () => {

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
        </div>
    )
}

export default ContributeSideBar