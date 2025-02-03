import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Layers,
  Users,
  BarChart2,
  Settings,
  HelpCircle,
  Moon,
  Sun,
  Menu,
  Plus,
  Trash2,
} from "lucide-react";
import { navItems } from "../../../constants/navItems";
import { useLocation, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { MenuIcon } from "lucide-react";
import { useAccount } from "wagmi";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "../../../components/ui/sheet";
import { Logo } from "../../../components/ui/logo";
import { Button } from "../../../components/ui/button";
import useWorkflow from "../../../smartcontract-builder/hooks/workflow";
import useContracts from "../../../smartcontract-builder/hooks/contracts";
import useContract from "../../../smartcontract-builder/hooks/contract";
import useOracles from "../../../AImarketplace/hooks/useOracles";
import useQuestions from "../../../AImarketplace/hooks/useQuestions";
import useTimer from "../../../utils/useTimer";
import useCost from "../../../smartcontract-builder/hooks/cost";
import { saveAddress } from "../../../utils/useSigner";
import useAuth from "smartcontract-builder/hooks/auth";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../../components/ui/tooltip";
import phronEyeSrc from "../../../assets/phron-eye.png";
import { formatText } from "../../../smartcontract-builder/utils";
import { createNotification } from "utils";

const titles = {
  "/dashboard": "Dashboard",
  "/oracle": "AI Libraries",
  "/create-oracle": "Contribute",
  "/agent": "My Contracts",
  "/subscriptions": "Subscriptions",
};

export default function DashboardLayout({
  children,
  title = "Dashboard",
}: {
  title?: string;
  children: React.ReactNode;
}) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeLink, setActiveLink] = useState("Overview");

  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { address } = useAccount();
  const [isOpen, setIsOpen] = useState(false);
  const { updateContracts } = useContracts();
  const { updateOracles, updateSomeOracle } = useOracles();
  const { updateQuestions } = useQuestions();
  const { updateWorkflow } = useWorkflow();
  const { getToken } = useCost();
  const { getSignature } = useAuth();
  const { timer } = useTimer(10);
  const { pathname } = useLocation();

  const mainRef = useRef<HTMLDivElement>(null);

  const { contractId, contracts, changeContract } = useContracts();
  const { deleteContract } = useContract();
  const { isAuth } = useAuth();
  const navigator = useNavigate();

  useEffect(() => {
    getSignature();

    if (address) {
      getToken();
    }
    if (!isAuth) {
      navigator("/");
    }

  }, [isAuth, address]);

  useEffect(() => {
    saveAddress(address);
    console.log("isAuth", isAuth);
    if (!isAuth) return;
    updateContracts();
    updateOracles();
    updateSomeOracle();
    updateQuestions();
    updateWorkflow();
    console.log("All data updated!");
  }, [isAuth, timer, address]);

  // const toggleSidebar = () => {
  //   const chatInputContainer = document.getElementById("chat-input-container");
  //   if (!isMobile) {
  //     setIsExpanded(!isExpanded);

  //     if (chatInputContainer) {
  //       chatInputContainer.style.left = isExpanded ? "80px" : "240px";
  //     }
  //   } else {
  //     setIsMobileMenuOpen(!isMobileMenuOpen);

  //     if (chatInputContainer) {
  //       chatInputContainer.style.left = "0px";
  //     }
  //   }
  // };

  // useEffect(() => {
  //   const chatInputContainer = document.getElementById("chat-input-container");
  //   const checkIsMobile = () => {
  //     setIsMobile(window.innerWidth < 768);

  //     if (window.innerWidth < 768) {
  //       setIsExpanded(false);
  //       if (chatInputContainer) {
  //         chatInputContainer.style.left = isExpanded ? "80px" : "240px";
  //       }
  //     }
  //   };

  //   if (chatInputContainer) {
  //     chatInputContainer.style.left = isExpanded ? "80px" : "240px";
  //   }

  //   checkIsMobile();
  //   window.addEventListener("resize", checkIsMobile);
  //   return () => window.removeEventListener("resize", checkIsMobile);
  // }, []);

  // Listen for window size changes -> sets isMobile
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  // Whenever isMobile / isMobileMenuOpen / isExpanded changes, fix the chat input 'left' style
  useEffect(() => {
    const chatInputContainer = document.getElementById("chat-input-container");

    // console.log("chatInputContainer", chatInputContainer);

    if (chatInputContainer) {
      if (isMobile) {
        chatInputContainer.style.left = isMobileMenuOpen ? "0px" : "0px";
      } else {
        chatInputContainer.style.left = isExpanded ? "240px" : "80px";
      }
    }
  }, [isMobile, isMobileMenuOpen, isExpanded]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const chatInputContainer = document.getElementById(
        "chat-input-container"
      );

      // console.log("chatInputContainer", chatInputContainer);

      if (chatInputContainer) {
        if (isMobile) {
          chatInputContainer.style.left = isMobileMenuOpen ? "0px" : "0px";
        } else {
          chatInputContainer.style.left = isExpanded ? "240px" : "80px";
        }

        observer.disconnect(); // Stop observing once found
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect(); // Cleanup observer on unmount
  }, [isMobile, isMobileMenuOpen, isExpanded]);

  // Toggle button
  const toggleSidebar = () => {
    if (!isMobile) {
      // Desktop -> toggle isExpanded
      setIsExpanded((prev) => !prev);
    } else {
      // Mobile -> toggle isMobileMenuOpen
      setIsMobileMenuOpen((prev) => !prev);
    }
  };

  const renderedItems = useMemo(() => {
    return navItems.map((item) => (
      <Link key={item.id} to={item.href}>
        <motion.div
          className={`flex items-center space-x-3 mx-3 my-1 px-3 py-2 rounded-md text-sm transition-colors duration-200 ${
            isExpanded || isMobile ? "" : "justify-center"
          } ${
            pathname === item.href
              ? "bg-[#e5e5ff] text-primary"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
          onClick={() => {
            setActiveLink(item.label);
            if (isMobile) setIsMobileMenuOpen(false);
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="flex-shrink-0">
            <item.icon
              size={18}
              className={activeLink === item.label ? "text-primary" : ""}
            />
          </span>
          {(isExpanded || isMobile) && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="whitespace-nowrap"
            >
              {item.label}
            </motion.span>
          )}
        </motion.div>
      </Link>
    ));
  }, [pathname, isExpanded, isMobile]);

  // const mainRef = useRef<HTMLDivElement>(null);

  // const scrollMainToBottom = () => {
  //   if (!mainRef.current) return;
  //   mainRef.current.scrollTo({
  //     top: mainRef.current.scrollHeight,
  //     behavior: "smooth",
  //   });
  // };

  // useEffect(() => {
  //   scrollMainToBottom();
  // }, []);  

  const sidebarContent = (
    <>
      <div
        className={`flex items-center justify-between p-4 ${isExpanded ? "flex-row" : "flex-col"
          } `}
      >
        {/* <motion.h1
          className="text-xl font-bold text-orange-500 whitespace-nowrap overflow-hidden"
          // animate={{
          //   opacity: isExpanded ? 1 : 0,
          //   width: isExpanded ? "auto" : 0,
          // }}
          transition={{ duration: 0.2 }}
        >
        </motion.h1> */}

        {isExpanded ? (
          <div className="max-w-[150px]">
            <Logo />
          </div>
        ) : isMobile ? (
          <div className="max-w-[180px]">
            <Logo />
          </div>
        ) : (
          <div className="max-w-[50px]">
            <Logo showOnlyHead />
          </div>
        )}

        {!isMobile && (
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex-shrink-0 transition-colors duration-200"
          >
            {isExpanded ? (
              <ChevronLeft size={20} />
            ) : (
              <ChevronRight size={20} />
            )}
          </button>
        )}
      </div>
      <nav id="sidebar" className="flex-1 py-4">
        {renderedItems}

        {isExpanded === true && pathname === "/agent" ? (
          <>
            <hr />
            <div
              id="agent-sidebar"
              className="p-5 bg-white rounded-2xl lg:flex flex-col justify-center"
            >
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

                <div className="overflow-auto max-h-[41vh] space-y-3 scrollbar-hide">
                  {contracts.map((contract, index) => (
                    <div key={index}>
                      {/* <Button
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
                   </Button> */}
                      <Button
                        variant={contractId === index ? "default" : "outline"}
                        onClick={() => changeContract(index)}
                        className="w-full justify-between"
                      >
                        <span
                          dangerouslySetInnerHTML={{
                            __html: formatText(contract.name),
                          }}
                        />
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div
                                role="button"
                                tabIndex={0}
                                className="h-6 w-2 text-muted-foreground hover:text-destructive flex items-center justify-center"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteContract(index);
                                }}
                                aria-label="Delete Contract"
                              >
                                <Trash2 className="h-4 w-4 text-red-600" />
                              </div>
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
              <Button className="mt-4" variant="outline" asChild>
                <Link to="/dashboard">
                  <Plus className="mr-2 w-4 h-4" />
                  Add New Contract
                </Link>
              </Button>
            </div>
          </>
        ) : null}
      </nav>
      {/* <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <motion.div
          className={`flex items-center ${
            isExpanded || isMobile ? "space-x-3" : "justify-center"
          }`}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {(isExpanded || isMobile) && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <p className="font-semibold text-sm whitespace-nowrap">
                {currentUser?.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap">
                {currentUser?.email}
              </p>
            </motion.div>
          )}
        </motion.div>
      </div> */}
    </>
  );

  const titleKey = useMemo(() => {
    return Object.keys(titles).find((key) => {
      if (pathname === "/") {
        return "/";
      }

      return key.length > 2 && pathname.includes(key);
    });
  }, [pathname]);

  return (
    <div className={`flex h-screen ${isDarkMode ? "dark" : ""}`}>
      {!isMobile && (
        <motion.nav
          className="white fixed h-screen bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-r border-gray-200 dark:border-gray-700 flex flex-col"
          initial={{ width: isExpanded ? 240 : 80 }}
          animate={{ width: isExpanded ? 240 : 80 }}
          transition={{ duration: 0.3 }}
        >
          {sidebarContent}
        </motion.nav>
      )}
      <main
        ref={mainRef}
        className={`${
          isMobile ? "ml-0" : isExpanded ? "ml-[240px]" : "ml-[80px]"
        } flex-1 bg-[#E5E5FF] dark:bg-gray-900`}
      >
        <div
          className="sticky top-0 z-10 bg-[#E5E5FF] dark:bg-gray-900 p-4 md:py-4 md:px-8 flex flex-col sm:flex-row justify-between sm:items-center"
          style={{
            borderBottom: "1px solid rgb(67 32 141 / 14%)",
          }}
        >
          <div className="flex gap-6 items-center">
            {isMobile && (
              <button
                onClick={toggleSidebar}
                className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                <Menu size={24} className="text-gray-600 dark:text-gray-400" />
              </button>
            )}
            <h2 className="text-base text-primary font-light uppercase tracking-[10px] dark:text-white">
              {/* @ts-ignore */}
              {titles[titleKey]}
            </h2>
          </div>
          <div className="flex items-center justify-end space-x-4">
            <ConnectButton />
            {/* <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              {isDarkMode ? (
                <Sun size={20} className="text-yellow-400" />
              ) : (
                <Moon size={20} className="text-gray-600" />
              )}
            </button>
            <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200">
              <HelpCircle
                size={20}
                className="text-gray-600 dark:text-gray-400"
              />
            </button> */}
            {/* <Avatar /> */}
          </div>
        </div>
        <div
          className={`${pathname === "/dashboard"
            ? "h-[80vh] flex items-center justify-center"
            : ""
            } px-4 pb-4 md:px-8`}
        >
          {/* <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-gray-800 dark:text-white">
            <p className="text-xl">Your main content goes here.</p>
          </div> */}
          {children}
        </div>
      </main>
      <AnimatePresence>
        {isMobile && isMobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 left-0 w-64 bg-white dark:bg-gray-800 text-gray-800 dark:text-white border-r border-gray-200 dark:border-gray-700 flex flex-col z-20"
          >
            {sidebarContent}
          </motion.div>
        )}
      </AnimatePresence>
      {isMobile && isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
}
