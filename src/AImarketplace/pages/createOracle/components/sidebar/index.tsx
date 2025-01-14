import { useEffect, useState } from "react";
import { styledString } from "../../../../utils";
import useOracles from "../../../../hooks/useOracles";
import {
  SidebarGroupContent,
  SidebarGroupLabel,
} from "../../../../../components/ui/sidebar";
import "./index.scss";
// import { useAddress } from "@thirdweb-dev/react";
import { Button } from "../../../../../components/ui/button";
import { ScrollArea } from "../../../../../components/ui/scroll-area";
import { MenuIcon, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../../../../../components/ui/sheet";
import { Logo } from "../../../../../components/ui/logo";
import phronEyeSrc from "../../../../../assets/phron-eye.png";
import { useAccount } from "wagmi";

const CSidebar = ({ setOracleId }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { address } = useAccount();
  const { oracles } = useOracles();
  const [flag, setFlag] = useState(0);

  const userOracles = oracles.filter((item) => item.owner === address);

  useEffect(() => {
    if (userOracles.length > 0 && flag === 0) {
      setOracleId(userOracles[0].id);
      setFlag(1);
    }
  }, [userOracles, flag, setOracleId]);

  return (
    <div className="relative">
      {/* Desktop Sidebar */}
      <div className="hidden p-5 bg-white rounded-2xl md:flex flex-col justify-center w-full max-w-[320px] h-[calc(100vh-110px)]">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <img
              src={phronEyeSrc}
              alt="phron icon"
              width={14}
              height={14}
              className="object-contain invert"
            />
            <h2 className="text-lg font-semibold">Oracles</h2>
          </div>

          {userOracles.length > 0 ? (
            userOracles.map((oracle, index) => (
              <div
                key={index}
                className="item cursor-pointer"
                onClick={() => setOracleId(oracle.id)}
              >
                {styledString(oracle.name)}
              </div>
            ))
          ) : (
            <p className="text-sm mt-3 opacity-70">No Oracles found</p>
          )}
        </div>

        <Button className="mt-auto" variant="outline" asChild>
          <Link to="/create-oracle">
            <Plus className="mr-2 w-4 h-4" />
            Add New Oracle
          </Link>
        </Button>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              onClick={() => setIsOpen(true)}
              variant="outline"
              className="inline-block absolute left-0 top-0 lg:hidden rounded-full"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-[300px] sm:w-[400px] border-black"
          >
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <div className="flex flex-col gap-4 mt-8">
              <SidebarGroupLabel>Your Oracles</SidebarGroupLabel>
              <SidebarGroupContent>
                <ScrollArea className="h-full overflow-auto">
                  {userOracles.map((oracle, index) => (
                    <div
                      key={index}
                      className="item cursor-pointer"
                      onClick={() => setOracleId(oracle.id)}
                    >
                      {styledString(oracle.name)}
                    </div>
                  ))}
                </ScrollArea>
              </SidebarGroupContent>

              <div className="p-4">
                <Button className="w-full" variant="outline">
                  <Link to="/create-oracle" className="flex gap-2">
                    <Plus className="h-4 w-4" />
                    <span>Add New Oracle</span>
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};

export default CSidebar;
