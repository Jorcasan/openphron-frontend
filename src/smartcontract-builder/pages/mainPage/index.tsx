import useWorkflow from "smartcontract-builder/hooks/workflow";
import AdvancedPage from "./component/advancedPage";
import BasicPage from "./component/basicPage";

const MainPage = () => {
    const { workflowId } = useWorkflow()

    return (
        <div className="w-full">
            {workflowId == 2 ? <BasicPage /> : <AdvancedPage />}
        </div>
    )
}

export default MainPage;