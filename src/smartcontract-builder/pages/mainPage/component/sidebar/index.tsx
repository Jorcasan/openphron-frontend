"use client";

import React, { useState } from "react";
import { Trash2, Plus, MenuIcon } from "lucide-react";
import useContract from "../../../../hooks/contract";
import useContracts from "../../../../hooks/contracts";
import { Button } from "../../../../../components/ui/button";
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
import { ScrollArea } from "../../../../../components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../../../../components/ui/tooltip";
import { SidebarProvider } from "../../../../../components/ui/sidebar";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../../../../../components/ui/sheet";
import { Logo } from "../../../../../components/ui/logo";

const SideBar = () => {
  const { contractId, contracts, changeContract } = useContracts();
  const { deleteContract } = useContract();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Sidebar className="border-r">
        <SidebarHeader className="p-4">
          <h2 className="text-lg font-semibold">Contracts</h2>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Your Contracts</SidebarGroupLabel>
            <SidebarGroupContent>
              <ScrollArea className="h-full overflow-auto">
                <SidebarMenu>
                  {contracts.map((contract, index) => (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton
                        isActive={contractId === index}
                        onClick={() => changeContract(index)}
                        className="w-full justify-between"
                      >
                        {contract.name}
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteContract(index);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Delete Contract</TooltipContent>
                        </Tooltip>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </ScrollArea>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <div className="p-4">
          <Button className="w-full" variant="outline">
            <Link to="/" className="flex gap-2">
              <Plus className="h-4 w-4" />
              <span>Add Contract</span>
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
              <SidebarGroupLabel>Your Contracts</SidebarGroupLabel>
              <SidebarGroupContent>
                <ScrollArea className="h-full overflow-auto">
                  <SidebarMenu>
                    {contracts.map((contract, index) => (
                      <SidebarMenuItem key={index}>
                        <SidebarMenuButton
                          isActive={contractId === index}
                          onClick={() => changeContract(index)}
                          className="w-full justify-between"
                        >
                          {contract.name}
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteContract(index);
                                }}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete Contract</TooltipContent>
                          </Tooltip>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </ScrollArea>
              </SidebarGroupContent>
            </div>
            <div className="p-4">
              <Button className="w-full" variant="outline">
                <Link to="/" className="flex gap-2">
                  <Plus className="h-4 w-4" />
                  <span>Add Contract</span>
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default SideBar;
