import { Menu, MenuItem, IconButton } from "@mui/material";
import { Edit, Delete, Share } from "@mui/icons-material";
import { MoreVertical, Plus } from "lucide-react";
import { useState, useRef, useEffect, useContext } from "react";
import { Link } from "react-router-dom";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "components/ui/tooltip";
import DeleteModal from "smartcontract-builder/pages/mainPage/component/sidebar/components/deleteModal/deleteModal";
import ShareModal from "smartcontract-builder/pages/mainPage/component/sidebar/components/shareModal";
import useContracts from "smartcontract-builder/hooks/contracts";
import useContract from "smartcontract-builder/hooks/contract";
import { formatText } from "smartcontract-builder/utils";
import phronEyeSrc from "assets/phron-eye.png";
import { Button } from "components/ui/button";
import { ContractContext } from "smartcontract-builder/context";

function ContractSidebar() {
  const { contracts, contractId, changeContract } = useContracts();
  const { update } = useContext(ContractContext) as ContractContextValue;
  const { renameContract } = useContract();

  const [isDeleteModalVisible, setDeleteModalVisible] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");
  const [isShareModalVisible, setIsShareModalVisible] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    update({
      contractId: 0,
      // @ts-ignore
      chatMode: contracts[0]?.workflowId,
      isUserSelectedChatMode: true,
    });
  }, []);

  const handleMenuClick = (
    index: number,
    event: React.MouseEvent<HTMLElement>
  ) => {
    changeContract(index);
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDeleteContract = () => {
    setDeleteModalVisible(true);
    handleMenuClose();
  };

  const handleShareContract = () => {
    setIsShareModalVisible(true);
    handleMenuClose();
  }

  const handleRenameContract = (index: number) => {
    setEditingIndex(index);
    setEditingName(contracts[index].name);
    handleMenuClose();
    // Focus the input after render
    setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
      }
    }, 0);
  };

  const handleRenameSubmit = async (index: number) => {
    if (editingName.trim() && editingName !== contracts[index].name) {
      await renameContract(editingName, contracts[index]._id);
    }
    setEditingIndex(null);
  };

  // const sortedContracts = useMemo(() => {
  //   return contracts.sort((a, b) => {
  //     // @ts-ignore
  //     return new Date(b.createdAt) - new Date(a.createdAt);
  //   });
  // }, [contracts]);

  const onChangeContract = (contract: any, index: number) => {
    console.log("contract", contract);
    changeContract(index);
    update({
      contractId: index,
      chatMode: contract?.workflowId,
      isUserSelectedChatMode: true,
    });
  };

  return (
    <div
      id="agent-sidebar"
      className="p-5 bg-white rounded-2xl lg:flex flex-col justify-center"
    >
      <DeleteModal isOpen={isDeleteModalVisible} onClose={() => setDeleteModalVisible(false)} />
      <ShareModal isOpen={isShareModalVisible} onClose={() => setIsShareModalVisible(false)} />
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
            <div
              key={index}
              // variant={contractId === index ? "default" : "outline"}
              // onClick={() => onChangeContract(contract, index)}
              className={`w-full flex justify-between text-center items-center py-0 px-1 rounded-lg transition-colors duration-200 ${contractId === index ? "bg-blue-100" : "hover:bg-gray-100"
                }`}
            >
              {editingIndex === index ? (
                <input
                  ref={inputRef}
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  onBlur={() => handleRenameSubmit(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleRenameSubmit(index);
                    } else if (e.key === 'Escape') {
                      setEditingIndex(null);
                    }
                  }}
                  className="flex-grow bg-transparent border-none focus:outline-none focus:ring-1 focus:ring-blue-500 rounded"
                  onClick={(e) => e.stopPropagation()}
                />
              ) : (
                <span
                  onClick={() => changeContract(index)}
                  onDoubleClick={() => handleRenameContract(index)}
                  className={`overflow-hidden whitespace-nowrap text-ellipsis flex-grow cursor-pointer text-sm ${contractId === index ? "font-bold" : ""
                    }`}
                  dangerouslySetInnerHTML={{
                    __html: formatText(contract.name),
                  }}
                />
              )}
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <IconButton
                      onClick={(e) => handleMenuClick(index, e)}
                      aria-label="More options"
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </IconButton>
                  </TooltipTrigger>
                  <TooltipContent>More Options</TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                sx={{
                  '& .MuiPaper-root': {
                    backgroundColor: '#f0f0f0',
                    boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)',
                    borderRadius: '8px',
                  },
                  '& .MuiMenuItem-root': {
                    '&:hover': {
                      backgroundColor: '#e0e0e0',
                    },
                  },
                }}
              >
                <MenuItem onClick={handleShareContract}>
                  <Share fontSize="small" sx={{ mr: 1 }} />
                  Share
                </MenuItem>
                <MenuItem onClick={() => handleRenameContract(contractId)}>
                  <Edit fontSize="small" sx={{ mr: 1 }} />
                  Rename
                </MenuItem>
                <MenuItem onClick={handleDeleteContract}>
                  <Delete fontSize="small" sx={{ mr: 1, color: '#e53e3e' }} />
                  Delete
                </MenuItem>
              </Menu>
            </div>
          ))}
        </div>
        {contracts.length === 0 ? (
          <p className="text-sm mt-3 opacity-70">No Contracts found</p>
        ) : null}
      </div>
      <Button className="mt-4" variant="outline" asChild>
        <Link to="/dashboard">
          <Plus className="mr-1 w-4 h-4" />
          Add New Contract
        </Link>
      </Button>
      {/* <div className="mode-selection flex items-center mt-4">
        <Checkbox id="mode-checkbox"
          sx={{
            color: purple[800],
            '&.Mui-checked': {
              color: purple[600],
            },
          }}
          defaultChecked className="mode-selection-checkbox"
          onChange={handleChatModeChange}
        />
        <label htmlFor="mode-checkbox" className="mode-selection-text cursor-pointer" >Common Mode</label>
      </div> */}
    </div>
  );
}

export default ContractSidebar;