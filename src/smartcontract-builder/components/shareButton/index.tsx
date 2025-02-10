import "./index.scss";
import { useState, useRef, useEffect } from "react";
import useContract from "../../hooks/contract";

const ShareButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div>
            <button className="share-button" onClick={() => setIsModalOpen(true)}>
                <i className="fas fa-share-alt"></i> Share
            </button>
            {isModalOpen && <ShareModal onClose={() => setIsModalOpen(false)} />}
        </div>
    );
}

const ShareModal = ({ onClose }: { onClose: () => void }) => {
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

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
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
        <div className="modal-overlay">
            <div className="share-modal" ref={modalRef}>
                <div className="share-modal-header">
                    <h3>Share Contract</h3>
                    <button className="close-button" onClick={onClose}>&times;</button>
                </div>
                <div className="share-modal-content">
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
                                    className={`share-modal-button ${isCopied ? 'copied' : ''}`}
                                    onClick={handleCopy}
                                >
                                    {isCopied ? 'Copied!' : 'Copy Link'}
                                </button>
                            </div>
                        </>
                    ) : (
                        <button className="share-modal-button" onClick={handleShare}>
                            Generate Share Link
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ShareButton;