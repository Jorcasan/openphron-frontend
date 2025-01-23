import { useContext } from "react";
import { Loader } from "lucide-react";
import { ContractContext } from "../../context";
import { Button } from "../../../components/ui/button";

const LoadingButton = (props) => {
  const { state } = useContext(ContractContext) as ContractContextValue;
  const { onClick, className = "", children } = props;

  return (
    <Button disabled={state.isLoading} onClick={onClick} className={className}>
      {state.isLoading ? <Loader className="w-4 h-4 animate-spin" /> : null}
      {children}
    </Button>
  );
};

export default LoadingButton;
