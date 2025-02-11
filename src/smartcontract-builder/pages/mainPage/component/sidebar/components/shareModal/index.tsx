import { useState, useRef, useEffect } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Slide } from '@mui/material';
import { TransitionProps } from "@mui/material/transitions";

import useContract from "../../../../../../hooks/contract";
import './index.scss'
import React from "react";

const ShareModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
    const { currentContractId, shareContract } = useContract();
    const [shareLink, setShareLink] = useState("");
    const [isShared, setIsShared] = useState(false);
    const [isCopied, setIsCopied] = useState(false);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };
        
        setShareLink("");
        setIsShared(false);
        document.addEventListener('mousedown', handleClickOutside);
        setIsShared(false)
        // return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [onClose]);

    const handleShare = async () => {
        const accessToken = await shareContract(currentContractId);
        setShareLink(window.location.origin + "/contract/share/" + accessToken);
        setIsShared(true);
    }

    const handleCopy = () => {
        try {
            navigator.clipboard.writeText(shareLink);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        } catch (error: any) {
            console.log('copy error: ', error.message)
        }
    }

    return (
        <Dialog
            open={isOpen}
            TransitionComponent={Transition}
            keepMounted
            onClose={onClose}
            aria-labelledby="delete-dialog-title"
            aria-describedby="delete-dialog-description"
            className="delete-modal-dialog"
        >
            <DialogTitle id="delete-dialog-title" className="delete-modal-title">
                Share Contract
            </DialogTitle>
            <DialogContent>
                <DialogContentText id="delete-dialog-description" className="delete-modal-description">
                    Are you sure you want to share this contract?
                </DialogContentText>
            </DialogContent>
            <DialogActions className="delete-modal-actions">
                {isShared ? (
                    <>
                        <div className="input-group">
                            <input
                                type="text"
                                value={shareLink}
                                readOnly
                                className="share-input"
                            />
                            <button
                                className={`share-button ${isCopied ? 'copied' : ''}`}
                                onClick={handleCopy}
                            >
                                {isCopied ? 'Copied!' : 'Copy Link'}
                            </button>
                        </div>
                    </>
                ) : (
                    <button className="share-button" onClick={handleShare}>
                        Generate Share Link
                    </button>
                )}
                <Button
                    onClick={onClose}
                    color="secondary"
                    variant="outlined"
                    className="cancel-button"
                >
                    Cancel
                </Button>
            </DialogActions>
        </Dialog>
    );
}

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & { children: React.ReactElement<any, any> },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export default ShareModal