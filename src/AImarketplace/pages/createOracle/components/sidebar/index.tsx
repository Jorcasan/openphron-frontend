import React, { useEffect, useState } from "react";
import { styledString } from "../../../../utils";
import useOracles from "../../../../hooks/useOracles";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "../../../../../components/ui/sidebar";
import "./index.scss";
import { useAddress } from "@thirdweb-dev/react";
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

const CSidebar = ({ setOracleId }) => {
  const [isOpen, setIsOpen] = useState(false);

  const address = useAddress();
  const { oracles } = useOracles();
  let userOracles = oracles.filter((item) => item.owner == address);

  useEffect(() => {
    if (userOracles.length > 0) setOracleId(userOracles[0].id);
  }, []);

  return (
    <>
      <Sidebar className="border-r">
        <SidebarHeader className="p-4">
          <h2 className="text-lg font-semibold">Oracles</h2>
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Your Oracles</SidebarGroupLabel>
            <SidebarGroupContent>
              <ScrollArea className="h-full overflow-auto">
                {userOracles.map((oracle, index) => (
                  <div
                    key={index}
                    className="item"
                    onClick={() => setOracleId(oracle.id)}
                  >
                    {styledString(oracle.name)}
                  </div>
                ))}
              </ScrollArea>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <div className="p-4">
          <Button className="w-full" variant="outline">
            <Link to="/" className="flex gap-2">
              <Plus className="h-4 w-4" />
              <span>Add New Oracle</span>
            </Link>
          </Button>
        </div>
      </Sidebar>
      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              onClick={() => {
                setIsOpen(true);
              }}
              className="inline-block absolute left-5 top-16 lg:hidden rounded-full"
            >
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-[300px] sm:w-[400px] border-black "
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
                      className="item"
                      onClick={() => setOracleId(oracle.id)}
                    >
                      {styledString(oracle.name)}
                    </div>
                  ))}
                </ScrollArea>
              </SidebarGroupContent>

              <div className="p-4">
                <Button className="w-full" variant="outline">
                  <Link to="/" className="flex gap-2">
                    <Plus className="h-4 w-4" />
                    <span>Add New Oracle</span>
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
    // <div className="oracle-sidebar">
    //   <div className="color-button" onClick={() => setOracleId(null)}>
    //     {"+Add New Oracle"}
    //   </div>
    //   <div className="sidebar-list">
    //     {userOracles.map((oracle, index) => (
    //       <div
    //         key={index}
    //         className="item"
    //         onClick={() => setOracleId(oracle.id)}
    //       >
    //         {styledString(oracle.name)}
    //       </div>
    //     ))}
    //   </div>
    // </div>
  );
};

export default CSidebar;
