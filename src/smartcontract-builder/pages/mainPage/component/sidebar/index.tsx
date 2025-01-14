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
  TooltipProvider,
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
import phronEyeSrc from "../../../../../assets/phron-eye.png";

const SideBar = () => {
  const { contractId, contracts, changeContract } = useContracts();
  const { deleteContract } = useContract();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="relative">
        <div className="hidden h-[calc(100vh-105px)] p-5 bg-white rounded-2xl md:flex flex-col justify-center w-full max-w-[320px]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src={phronEyeSrc}
                alt="phron icon"
                width={14}
                height={14}
                className="object-contain invert"
              />
              <h2 className="text-lg font-semibold">Contracts</h2>
            </div>

            <div className="space-y-3">
              {contracts.map((contract, index) => (
                <div key={index}>
                  <Button
                    variant={contractId === index ? "default" : "outline"}
                    onClick={() => changeContract(index)}
                    className="w-full justify-between"
                  >
                    {contract.name}
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            className="h-6 w-2 text-muted-foreground hover:text-destructive"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteContract(index);
                            }}
                            variant="ghost"
                          >
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Delete Contract</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </Button>
                </div>
              ))}
            </div>

            {contracts.length === 0 ? (
              <p className="text-sm mt-3 opacity-70">No Contracts found</p>
            ) : null}
          </div>
          <Button className="mt-auto" variant="outline" asChild>
            <Link to="/">
              <Plus className="mr-2 w-4 h-4" />
              Add New Contract
            </Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                onClick={() => {
                  setIsOpen(true);
                }}
                className="inline-block absolute left-0 top-o lg:hidden rounded-full"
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
                            <TooltipProvider>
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
                            </TooltipProvider>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </ScrollArea>
                </SidebarGroupContent>
              </div>
              <div className="pt-4">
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
      </div>

      {/* <Sidebar className="border-r">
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
      </Sidebar> */}
      {/* Mobile Navigation */}
      {/* <div className="lg:hidden">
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
      </div> */}
    </>
  );
};

export default SideBar;
