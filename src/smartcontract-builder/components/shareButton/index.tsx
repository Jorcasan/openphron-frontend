import "./index.scss";
import { useContext, useState } from "react";
import { ContractContext } from "../../context";
import useContract from "../../hooks/contract";

const ShareButton = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div>
            <div className="share-button" onClick={() => setIsModalOpen(true)}>Share</div>
            {isModalOpen && <ShareModal />}
        </div>
    );
}

const ShareModal = () => {
    const { state } = useContext(ContractContext) as ContractContextValue;
    const { shareContract } = useContract();
    const [shareLink, setShareLink] = useState("");
    const [isShared, setIsShared] = useState(false);
    const [isCopied, setIsCopied] = useState(false);

    const handleShare = async () => {
        const response = await shareContract(state.contractId.toString());
        console.log(response);
    }

    const handleCopy = () => {
        navigator.clipboard.writeText(shareLink);
        setIsCopied(true);
    }

    return (
        <div className="share-modal">
            <div className="share-modal-content">
                <input type="text" value={shareLink} onChange={(e) => setShareLink(e.target.value)} />
                {
                    isShared ? (
                        <button className="share-modal-content-button" onClick={handleCopy}>Copy</button>
                    ) : (
                        <button className="share-modal-content-button" onClick={handleShare}>Share</button>
                    )
                }
            </div>
        </div>
    );
}

export default ShareButton;