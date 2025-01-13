import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./index.scss";
import { Link } from "react-router-dom";
import { ConnectWallet, useAddress } from "@thirdweb-dev/react";
import useWorkflow from "../../hooks/workflow";
import useContracts from "../../hooks/contracts";
import useOracles from "../../../AImarketplace/hooks/useOracles";
import useQuestions from "../../../AImarketplace/hooks/useQuestions";
import useTimer from "../../../utils/useTimer";
import { ArrowRight, Menu, MenuIcon } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../../../components/ui/sheet";
import { Logo } from "../../../components/ui/logo";
import { Button } from "../../../components/ui/button";

const Header: React.FC = () => {
  const { pathname } = useLocation();

  const [isOpen, setIsOpen] = useState(false);

  const address = useAddress();
  const { updateContracts } = useContracts();
  const { updateOracle, updateSomeOracle } = useOracles();
  const { updateQuestions } = useQuestions();
  const { updateWorkflow } = useWorkflow();

  const { timer } = useTimer(10);

  useEffect(() => {
    if (address) {
      updateContracts(address);
    }
  }, [address]);

  useEffect(() => {
    updateOracle();
    updateQuestions();
    updateWorkflow();
    updateSomeOracle();
    if (address) {
      updateContracts(address);
    }
  }, [timer]);

  return (
    <header className={`mt-5 rounded-full px-4 xl:px-0 z-10  sticky top-0`}>
      <div className="bg-white rounded-full max-w-[1390px] py-2 px-6 mx-auto flex justify-between items-center">
        {/* <Link to="/" className="logo">
          <img
            className="logo-img"
            src="/images/logo.svg"
            alt="OpenPhron Logo"
          />
          <span className="logo-text">OpenPhron</span>
        </Link> */}
        <Logo />

        <nav className="hidden lg:flex gap-6">
          {address ? (
            <>
              <Link
                to="/oracle"
                className={pathname === "/" ? "font-semibold" : ""}
              >
                AI Library
              </Link>
              <Link
                to="/create-oracle"
                className={pathname === "/create-oracle" ? "font-semibold" : ""}
              >
                Contribute
              </Link>
              <Link
                to="/agent"
                className={pathname === "/agent" ? "font-semibold" : ""}
              >
                My Contracts
              </Link>
              <Link
                to="/subscriptions"
                className={pathname === "/subscriptions" ? "font-semibold" : ""}
              >
                My Subscriptions
              </Link>
            </>
          ) : (
            <>
              <Link to="">AI Library</Link>
              <Link to="">My Contract</Link>
            </>
          )}
        </nav>

        <div className="flex items-center space-x-2">
          <div className="sm:block hidden">
            <ConnectWallet
              switchToActiveChain={true}
              className="!rounded-full !px-6 !h-10"
            />
          </div>
          {/* Mobile Navigation */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  onClick={() => {
                    setIsOpen(true);
                  }}
                  className="inline-block lg:hidden rounded-full"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[300px] sm:w-[400px] border-black "
              >
                <SheetTitle>
                  <Logo />
                </SheetTitle>
                <div className="flex flex-col gap-4 mt-8">
                  {address ? (
                    <>
                      <Link to="/oracle">AI Library</Link>
                      <Link to="/create-oracle">Contribute</Link>
                      <Link to="/agent">My Contracts</Link>
                      <Link to="/subscriptions">My Subscriptions</Link>
                    </>
                  ) : (
                    <>
                      <Link to="">AI Library</Link>
                      <Link to="">My Contract</Link>
                    </>
                  )}
                </div>
                <div className="block w-full sm:hidden mt-6">
                  <ConnectWallet
                    switchToActiveChain={true}
                    className="!rounded-full !w-full !px-6"
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
